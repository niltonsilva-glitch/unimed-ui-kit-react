import { Header } from './Header.jsx'
import { Banner } from './Banner.jsx'
import { QuickAccess } from './QuickAccess.jsx'
import { FeaturedCards } from './FeaturedCards.jsx'
import { NewsFeed } from './NewsFeed.jsx'
import { Footer } from './Footer.jsx'

/**
 * Página "Home - Desktop - DS" (Novo Site Cooperado, Figma node 4829:1714769),
 * remontada com os componentes do Unimed UI Kit React.
 */
export function CooperadoHome() {
  return (
    <div>
      <Header />
      <Banner />
      <QuickAccess />
      <FeaturedCards />
      <NewsFeed />
      <Footer />
    </div>
  )
}
