import { Tag } from '../../components'
import './QuickAccess.css'

const items = [
  {
    tone: 'orange',
    icon: '📄',
    title: 'Solicitação online',
    desc: 'Solicite exames online, sem guia SP/SADT. Autorizações imediatas para procedimentos sem auditoria.',
    tag: 'Portal externo',
  },
  {
    tone: 'dark',
    icon: '✅',
    title: 'Portal de Honorários',
    desc: 'Acompanhe seus honorários com clareza. Consulte produção, pagamentos e histórico.',
    tag: 'Portal externo',
  },
  {
    tone: 'outline',
    icon: '💠',
    title: 'Nome do portal/funcionalidade',
    desc: 'Descrição do portal/funcionalidade',
    tag: 'tag da funcionalidade',
  },
]

export function QuickAccess() {
  return (
    <section className="ch-quick">
      <div className="ch-quick__head">
        <h2 className="ch-quick__title">Acesso Rápido</h2>
        <button type="button" className="ch-quick__seeall">Ver todos</button>
      </div>
      <div className="ch-quick__grid">
        {items.map((it) => (
          <div key={it.title} className={`ch-qcard ch-qcard--${it.tone}`}>
            <div className="ch-qcard__top">
              <span className="ch-qcard__icon" aria-hidden="true">{it.icon}</span>
              <Tag variant="outline" tone={it.tone === 'dark' ? 'brand' : 'accent3'}>{it.tag}</Tag>
            </div>
            <div>
              <h3 className="ch-qcard__title">{it.title}</h3>
              <p className="ch-qcard__desc">{it.desc}</p>
            </div>
          </div>
        ))}
        <div className="ch-qcard ch-qcard--add">
          <span className="ch-qcard__icon" aria-hidden="true">⊕</span>
          <p className="ch-qcard__desc">Adicionar ou Alterar Acesso Rápido</p>
        </div>
      </div>
    </section>
  )
}
