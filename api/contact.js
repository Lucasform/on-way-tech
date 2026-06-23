// Função serverless da Vercel: recebe o formulário de contato e envia por e-mail
// via Resend. A chave fica em variável de ambiente do servidor (RESEND_API_KEY),
// nunca exposta no cliente. Destino configurável por CONTACT_TO.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' })
    return
  }

  let body = req.body
  if (!body || typeof body === 'string') {
    try {
      body = JSON.parse(body || '{}')
    } catch {
      body = {}
    }
  }

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const company = String(body.company || '').trim()
  const interest = String(body.interest || '').trim()
  const message = String(body.message || '').trim()

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    res.status(400).json({ error: 'invalid_fields' })
    return
  }

  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO || 'lucascarvalhogonzaga@gmail.com'
  if (!key) {
    res.status(500).json({ error: 'missing_resend_key' })
    return
  }

  const text =
    `Novo contato pelo site On Way Tech\n\n` +
    `Nome: ${name}\n` +
    `E-mail: ${email}\n` +
    `Empresa: ${company || '-'}\n` +
    `Interesse: ${interest || '-'}\n\n` +
    `Mensagem:\n${message}`

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: 'On Way Tech <nao-responda@onwaytech.com.br>',
        to: [to],
        reply_to: email,
        subject: `[Site] Contato: ${interest || 'Geral'} — ${name}`,
        text,
      }),
    })
    if (!r.ok) {
      const detail = await r.text().catch(() => '')
      res.status(502).json({ error: 'send_failed', detail: detail.slice(0, 300) })
      return
    }
    res.status(200).json({ ok: true })
  } catch (err) {
    res.status(500).json({ error: 'server_error' })
  }
}
