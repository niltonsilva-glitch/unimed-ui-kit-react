import { Button, Badge, Alert, Card, Input } from './components'

export default function App() {
  return (
    <div style={{ maxWidth: 880, margin: '0 auto', padding: 'var(--space-48) var(--space-24)' }}>
      <h1 className="display-sm-bold" style={{ marginBottom: 'var(--space-8)' }}>Unimed UI Kit — React</h1>
      <p className="body-lg-regular text-body-subtle" style={{ marginBottom: 'var(--space-48)' }}>
        Port inicial em React do Unimed Design System (UnimedDesignSystem2026).
      </p>

      <section style={{ marginBottom: 'var(--space-48)' }}>
        <h2 className="heading-sm-semiBold" style={{ marginBottom: 'var(--space-16)' }}>Botões</h2>
        <div style={{ display: 'flex', gap: 'var(--space-12)', flexWrap: 'wrap' }}>
          <Button variant="primary">Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Perigo</Button>
          <Button variant="primary" disabled>Desabilitado</Button>
        </div>
      </section>

      <section style={{ marginBottom: 'var(--space-48)' }}>
        <h2 className="heading-sm-semiBold" style={{ marginBottom: 'var(--space-16)' }}>Badges</h2>
        <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
          <Badge variant="brand">Marca</Badge>
          <Badge variant="success">Sucesso</Badge>
          <Badge variant="warning">Aviso</Badge>
          <Badge variant="danger">Erro</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="neutral">Neutro</Badge>
        </div>
      </section>

      <section style={{ marginBottom: 'var(--space-48)' }}>
        <h2 className="heading-sm-semiBold" style={{ marginBottom: 'var(--space-16)' }}>Alertas</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
          <Alert variant="info" title="Informação">Este é um alerta informativo.</Alert>
          <Alert variant="success" title="Sucesso">Operação concluída com sucesso.</Alert>
          <Alert variant="warning" title="Atenção">Verifique os dados antes de continuar.</Alert>
          <Alert variant="danger" title="Erro">Não foi possível completar a ação.</Alert>
        </div>
      </section>

      <section style={{ marginBottom: 'var(--space-48)' }}>
        <h2 className="heading-sm-semiBold" style={{ marginBottom: 'var(--space-16)' }}>Card</h2>
        <Card title="Título do card">
          Conteúdo de exemplo usando os tokens de superfície, borda e sombra do design system.
        </Card>
      </section>

      <section>
        <h2 className="heading-sm-semiBold" style={{ marginBottom: 'var(--space-16)' }}>Campo de formulário</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)', maxWidth: 320 }}>
          <Input label="Nome completo" placeholder="Digite seu nome" hint="Como aparece na carteirinha" />
          <Input label="E-mail" type="email" placeholder="voce@exemplo.com" error="E-mail inválido" />
        </div>
      </section>
    </div>
  )
}
