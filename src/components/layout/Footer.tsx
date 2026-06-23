import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { products } from '../../data/products'
import { CONTACT } from '../../data/content'
import { IconGithub, IconLinkedin, IconMail, IconWhatsapp } from '../ui/icons'

export function Footer() {
  const year = 2026
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="ow-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Produtos digitais prontos para a sua marca, inteligência artificial e software sob medida. Tecnologia simples, do seu lado.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a href={`mailto:${CONTACT.email}`} aria-label="E-mail" className="footer-social">
                <IconMail className="h-5 w-5" />
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="footer-social">
                <IconWhatsapp className="h-5 w-5" />
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer-social">
                <IconLinkedin className="h-5 w-5" />
              </a>
              <a href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="footer-social">
                <IconGithub className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200">Produtos</h3>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link to={`/produtos/${p.slug}`} className="footer-link">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/produtos" className="footer-link">
                  Ver todos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200">Empresa</h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link to="/servicos" className="footer-link">Serviços</Link></li>
              <li><Link to="/sobre" className="footer-link">Sobre nós</Link></li>
              <li><Link to="/contato" className="footer-link">Contato</Link></li>
              <li><Link to="/produtos" className="footer-link">Produtos</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200">Contato</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="footer-link">{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="footer-link">
                  WhatsApp
                </a>
              </li>
              <li className="pt-1 text-slate-500">Atendimento de seg. a sex.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>© {year} On Way Tech. Todos os direitos reservados.</p>
          <p>Feito com cuidado, design e tecnologia.</p>
        </div>
      </div>

      <style>{`
        .footer-link { color: rgb(148 163 184); font-size: 0.875rem; transition: color .15s; }
        .footer-link:hover { color: rgb(var(--s-100)); }
        .footer-social {
          display: inline-flex; height: 2.25rem; width: 2.25rem; align-items: center;
          justify-content: center; border-radius: .5rem; border: 1px solid rgb(var(--s-700));
          color: rgb(148 163 184); transition: all .15s;
        }
        .footer-social:hover { color: rgb(var(--s-50)); border-color: rgb(99 102 241); }
      `}</style>
    </footer>
  )
}
