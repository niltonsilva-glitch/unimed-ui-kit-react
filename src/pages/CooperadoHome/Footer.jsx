import './Footer.css'

const columns = [
  {
    title: 'Minha área profissional',
    groups: [
      {
        heading: 'Financeiro',
        openByDefault: true,
        links: [
          'Extrato Médico Unificado', 'Simulador de valores honorários', 'Calendário de Entrega de Faturas',
          'Demonstrativo Imposto de Renda', 'Declaração INSS', 'Extrato do INSS', 'Revisão de pagamento',
          'Extrato de quotas',
        ],
      },
      { heading: 'Biblioteca médica', links: [] },
      { heading: 'Exames e Procedimentos', links: [] },
      { heading: 'Comunicação com auditoria', links: [] },
      { heading: 'Sistemas', links: [] },
    ],
  },
  {
    title: 'Minha cooperativa',
    groups: [
      {
        heading: 'Institucional',
        links: [
          'Sobre a Cooperativa', 'Estatuto Social e Regimentos Internos', 'Responsabilidade Social',
          'Instituto Unimed Porto Alegre', 'Calendário de reuniões Conselhos, Assembléias e Comissões de Ética',
          'Unideias', 'Jeito de cuidar Unimed', 'Código e Canal de Conduta', 'Portal da Transparência',
        ],
      },
      { heading: 'Serviços Próprios', links: [] },
      { heading: 'Programa Valorização do Cooperado', links: [] },
      { heading: 'Viver Bem', links: [] },
      { heading: 'Desenvolvimento humano', links: [] },
      { heading: 'Produtos', links: [] },
    ],
  },
  {
    title: 'Meus benefícios',
    groups: [
      {
        heading: 'Benefícios do cooperado',
        links: [
          'Seguros', 'Proteção Jurídica', 'Jubilado', 'Banco de Interesse', 'Demissão e perdas', 'Sorteios',
          'Aproveitar - Clube de Vantagens', 'Campanha de Vacinas', 'Previdência Privada',
        ],
      },
      { heading: 'Plano de saúde', links: [] },
    ],
  },
]

const socials = [
  { label: 'Facebook', icon: 'facebook-f', style: 'brands' },
  { label: 'Twitter/X', icon: 'x-twitter', style: 'brands' },
  { label: 'LinkedIn', icon: 'linkedin-in', style: 'brands' },
  { label: 'YouTube', icon: 'youtube', style: 'brands' },
  { label: 'Instagram', icon: 'instagram', style: 'brands' },
]

function FooterColumn({ col, colIndex }) {
  // Desktop: plain title + always-visible groups.
  // Mobile: whole column is a <details> accordion; first column opens by default.
  return (
    <details className="ch-footer__col" open={colIndex === 0}>
      <summary className="ch-footer__col-title">{col.title}</summary>
      <div className="ch-footer__col-body">
        {col.groups.map((g) => (
          g.links.length ? (
            <details key={g.heading} className="ch-footer__group" open={g.openByDefault}>
              <summary className="ch-footer__group-heading">{g.heading}</summary>
              <ul className="ch-footer__list">
                {g.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </details>
          ) : (
            <div key={g.heading} className="ch-footer__group ch-footer__group--leaf">
              <span className="ch-footer__group-heading ch-footer__group-heading--leaf">{g.heading}</span>
            </div>
          )
        ))}
      </div>
    </details>
  )
}

export function Footer() {
  return (
    <footer className="ch-footer">
      <div className="ch-footer__grid">
        {columns.map((col, i) => (
          <FooterColumn key={col.title} col={col} colIndex={i} />
        ))}

        <div className="ch-footer__app">
          <h3 className="ch-footer__app-title">Baixe o aplicativo Gestão da Internação</h3>
          <div className="ch-footer__qr" aria-hidden="true"><i className="fa-solid fa-qrcode" aria-hidden="true" /></div>
          <a className="ch-footer__store-btn" href="#"><i className="fa-brands fa-apple" aria-hidden="true" /> Baixar na App Store</a>
          <a className="ch-footer__store-btn" href="#"><i className="fa-brands fa-google-play" aria-hidden="true" /> Baixar no Google Play</a>
        </div>

        <div className="ch-footer__social">
          <h3 className="ch-footer__app-title">Siga nossas redes sociais</h3>
          <div className="ch-footer__social-row">
            {socials.map((s) => (
              <a key={s.label} className="ch-footer__social-icon" href="#" aria-label={s.label}>
                <i className={`fa-${s.style} fa-${s.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="ch-footer__bottom">
        © 2026 Unimed Porto Alegre – Todos os direitos reservados
      </div>
    </footer>
  )
}
