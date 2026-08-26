import './FeaturedCards.css'

const cards = [
  { icon: 'dollar', title: 'Prévia de produção médica', value: 'R$ 5.200,75', period: 'Período: 08/10 – 08/10', cta: 'Ir para Prévia de produção médica', showEye: true },
  { icon: 'file-invoice', title: 'Extrato médico unificado', value: 'R$ 45.200,75', period: 'Período: 01/01 – 15/01', cta: 'Ir para Extrato médico unificado', showEye: true },
  { icon: 'award', title: 'PVC', value: 'Você já atingiu 5,5%', period: 'Período: 01/01 – 15/01', cta: 'Ir para PVC', showEye: false },
  { icon: 'flask', title: 'Resultado de exames do pacientes', value: 'R$ 00.000,00', period: 'Período: MM/AA – MM/AA', cta: 'Ir para Resultado de Exame', showEye: true },
]

export function FeaturedCards() {
  return (
    <section className="ch-featured">
      {cards.map((c) => (
        <div key={c.title} className="ch-fcard">
          <div className="ch-fcard__title-row">
            <p className="ch-fcard__title">{c.title}</p>
            <i className={`ch-fcard__icon fa-solid fa-${c.icon}`} aria-hidden="true" />
          </div>
          <div className="ch-fcard__value-row">
            <span className="ch-fcard__value">{c.value}</span>
            {c.showEye && <i className="ch-fcard__eye fa-solid fa-eye" aria-hidden="true" />}
          </div>
          <span className="ch-fcard__period">{c.period}</span>
          <button type="button" className="ch-fcard__btn">{c.cta}</button>
        </div>
      ))}
    </section>
  )
}
