import './Footer.css'

const columns = [
  {
    title: 'Minha área profissional',
    groups: [
      {
        heading: 'Financeiro',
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

export function Footer() {
  return (
    <footer className="ch-footer">
      <div className="ch-footer__grid">
        {columns.map((col) => (
          <div key={col.title} className="ch-footer__col">
            <h3 className="ch-footer__col-title">{col.title}</h3>
            {col.groups.map((g) => (
              <div key={g.heading}>
                <ul className="ch-footer__list">
                  <li><strong>{g.heading}</strong></li>
                  {g.links.map((l) => (
                    <li key={l}><a href="#">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}

        <div className="ch-footer__app">
          <h3 className="ch-footer__app-title">Baixe o aplicativo Gestão da Internação</h3>
          <div className="ch-footer__qr" aria-hidden="true">QR Code</div>
        </div>
      </div>
      <div className="ch-footer__bottom">
        Unimed Porto Alegre — Cooperado Online
      </div>
    </footer>
  )
}
