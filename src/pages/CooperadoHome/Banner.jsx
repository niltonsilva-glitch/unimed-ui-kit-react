import { Button } from '../../components'
import './Banner.css'

export function Banner() {
  return (
    <section className="ch-banner" aria-label="Banner principal">
      <button type="button" className="ch-banner__arrow ch-banner__arrow--prev" aria-label="Anterior">
        <i className="fa-solid fa-chevron-left" aria-hidden="true" />
      </button>
      <div className="ch-banner__content">
        <div className="ch-banner__bubble" aria-hidden="true"><i className="fa-solid fa-circle-exclamation" /></div>
        <div className="ch-banner__text">
          <h2 className="ch-banner__title">Parece Unimed, mas não é.</h2>
          <p className="ch-banner__subtitle">Juntos por um sistema de saúde sem golpes e fraudes</p>
          <Button className="ch-banner__cta" size="sm">Saiba mais</Button>
        </div>
      </div>
      <button type="button" className="ch-banner__arrow ch-banner__arrow--next" aria-label="Próximo">
        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
      </button>
      <div className="ch-banner__dots" aria-hidden="true">
        <span className="ch-banner__dot ch-banner__dot--active" />
        <span className="ch-banner__dot" />
        <span className="ch-banner__dot" />
        <span className="ch-banner__dot" />
        <span className="ch-banner__dot" />
      </div>
    </section>
  )
}
