import { useState } from 'react'
import { Container, Section, SectionHeading } from '../ui/primitives'
import { IconPlus } from '../ui/icons'
import { cn } from '../../lib/cn'
import { faq } from '../../data/content'

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section className="relative">
      <Container>
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-800 rounded-card border border-slate-800 bg-slate-900/40">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-slate-100">{item.q}</span>
                  <IconPlus
                    className={cn(
                      'h-5 w-5 shrink-0 text-brand-400 transition-transform duration-300',
                      isOpen && 'rotate-45',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid overflow-hidden transition-all duration-300',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-400">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
