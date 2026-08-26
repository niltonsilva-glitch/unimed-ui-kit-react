import { Tag } from '../../components'
import './QuickAccess.css'

const items = [
  {
    tone: 'orange',
    icon: 'file-medical',
    title: 'Solicitação online',
    desc: 'Solicite exames online, sem guia SP/SADT. Autorizações imediatas para procedimentos sem auditoria.',
    tag: 'Portal externo',
    tagTone: 'accent1',
  },
  {
    tone: 'dark',
    icon: 'file-circle-check',
    title: 'Portal de Honorários',
    desc: 'Acompanhe seus honorários com clareza. Consulte produção, pagamentos e histórico.',
    tag: 'Portal externo',
    tagTone: 'action-inverse',
  },
  {
    tone: 'outline',
    icon: 'gem',
    title: 'Nome do portal/funcionalidade',
    desc: 'Descrição do portal/funcionalidade',
    tag: 'tag da funcionalidade',
    tagTone: 'accent3',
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
              <i className={`ch-qcard__icon fa-solid fa-${it.icon}`} aria-hidden="true" />
              <Tag variant="outline" tone={it.tagTone}>
                {it.tag} <i className="fa-solid fa-circle-xmark" aria-hidden="true" />
              </Tag>
            </div>
            <div>
              <h3 className="ch-qcard__title">{it.title}</h3>
              <p className="ch-qcard__desc">{it.desc}</p>
            </div>
          </div>
        ))}
        <div className="ch-qcard ch-qcard--add">
          <i className="ch-qcard__icon fa-solid fa-circle-plus" aria-hidden="true" />
          <p className="ch-qcard__desc">Adicionar ou Alterar Acesso Rápido</p>
        </div>
      </div>
    </section>
  )
}
