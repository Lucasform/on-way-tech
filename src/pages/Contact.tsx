import { useState, type FormEvent } from 'react'
import { PageHero } from '../components/layout/PageHero'
import { Container, Section, Card } from '../components/ui/primitives'
import { Button } from '../components/ui/Button'
import { IconCheck, IconMail, IconWhatsapp, IconHeadset } from '../components/ui/icons'
import { CONTACT } from '../data/content'
import { products } from '../data/products'
import { cn } from '../lib/cn'
import { Seo } from '../components/Seo'

const interests = [
  ...products.map((p) => p.name),
  'Desenvolvimento sob medida',
  'Solução de IA',
  'Outro',
]

export function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', interest: interests[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Informe o seu nome.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Informe um e-mail válido.'
    if (form.message.trim().length < 10) e.message = 'Conte um pouco mais (mín. 10 caracteres).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function mailtoFallback() {
    const subject = encodeURIComponent(`[On Way Tech] Contato: ${form.interest}`)
    const body = encodeURIComponent(
      `Nome: ${form.name}\nE-mail: ${form.email}\nEmpresa: ${form.company || '-'}\nInteresse: ${form.interest}\n\n${form.message}`,
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault()
    if (!validate()) return
    setSending(true)
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (r.ok) {
        setSent(true)
        return
      }
      // API indisponível ou sem chave: cai no e-mail pré-preenchido.
      mailtoFallback()
      setSent(true)
    } catch {
      mailtoFallback()
      setSent(true)
    } finally {
      setSending(false)
    }
  }

  const field = 'w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-colors'

  return (
    <>
      <Seo
        title="Contato"
        description="Conte o seu desafio ou escolha um produto para começar. Sem compromisso, a gente responde rápido."
        path="/contato"
      />
      <PageHero
        eyebrow="Contato"
        title={<>Bora conversar?</>}
        description="Conte o que você precisa ou escolha um produto para começar. Sem compromisso e sem enrolação, a gente responde rápido."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <Card>
                {sent ? (
                  <div className="flex flex-col items-center py-12 text-center">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <IconCheck className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-slate-50">Quase lá!</h2>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                      Abrimos o seu cliente de e-mail com a mensagem pronta. Se preferir, fale
                      direto pelo WhatsApp ou e-mail abaixo.
                    </p>
                    <Button variant="secondary" className="mt-6" onClick={() => setSent(false)}>
                      Enviar outra mensagem
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-300">Nome *</label>
                        <input
                          className={cn(field, errors.name && 'border-red-500/60')}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Seu nome"
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-300">E-mail *</label>
                        <input
                          className={cn(field, errors.email && 'border-red-500/60')}
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="voce@empresa.com"
                          type="email"
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-300">Empresa</label>
                        <input
                          className={field}
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Opcional"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-300">Interesse</label>
                        <select
                          className={field}
                          value={form.interest}
                          onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        >
                          {interests.map((i) => (
                            <option key={i} value={i} className="bg-slate-900">{i}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-300">Mensagem *</label>
                      <textarea
                        className={cn(field, 'min-h-32 resize-y', errors.message && 'border-red-500/60')}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Conte sobre o seu projeto, desafio ou produto de interesse."
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                    </div>

                    <Button type="submit" variant="gradient" size="lg" fullWidth disabled={sending}>
                      {sending ? 'Enviando...' : 'Enviar mensagem'}
                    </Button>
                    <p className="text-center text-xs text-slate-500">
                      Ao enviar, você concorda em ser contatado pela On Way Tech.
                    </p>
                  </form>
                )}
              </Card>
            </div>

            {/* Canais */}
            <div className="space-y-5 lg:col-span-2">
              <Card>
                <h3 className="text-base font-bold text-slate-50">Canais diretos</h3>
                <div className="mt-4 space-y-3">
                  <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-lg border border-slate-800 p-3.5 transition-colors hover:border-brand-700/60">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300">
                      <IconMail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-100">E-mail</p>
                      <p className="text-sm text-slate-400">{CONTACT.email}</p>
                    </div>
                  </a>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border border-slate-800 p-3.5 transition-colors hover:border-brand-700/60">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-300">
                      <IconWhatsapp className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-100">WhatsApp</p>
                      <p className="text-sm text-slate-400">Resposta rápida</p>
                    </div>
                  </a>
                </div>
              </Card>

              <Card>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-300">
                    <IconHeadset className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-50">Atendimento próximo</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      Você fala com quem entende de tecnologia, não com um robô de triagem.
                      Acompanhamento 1:1 do primeiro contato ao go-live.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
