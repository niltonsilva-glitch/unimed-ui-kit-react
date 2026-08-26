import { Header } from './Header.jsx'
import { Banner } from './Banner.jsx'
import { QuickAccess } from './QuickAccess.jsx'
import { FeaturedCards } from './FeaturedCards.jsx'
import { NewsFeed } from './NewsFeed.jsx'
import { Footer } from './Footer.jsx'
import { BottomNav } from './BottomNav.jsx'
import './index.css'

/**
 * Página "Home - Desktop - DS" / "Home - Mobile" (Novo Site Cooperado,
 * nodes 4829:1714769 e 40:20314), remontada com os componentes do Unimed
 * UI Kit React. Responsiva: abaixo de 900px assume o layout mobile do
 * Figma (header compacto, cards em carrossel horizontal, footer em
 * acordeão e barra de navegação inferior fixa).
 */
export function CooperadoHome() {
  return (
    <div className="ch-page">
      <Header />
      <Banner />
      <QuickAccess />
      <FeaturedCards />
      <NewsFeed />
      <Footer />
      <BottomNav />
    </div>
  )
}
