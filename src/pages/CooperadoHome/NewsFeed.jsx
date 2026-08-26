import { useMemo, useState } from 'react'
import { SearchInput, Tag, Pagination } from '../../components'
import './NewsFeed.css'

const categories = [
  'Todas', 'Boletim dos Cooperados', 'Assembleia e Eleições', 'Interligando urgente',
  'Interligando dia a dia', 'Grupo de trabalho médico', 'Galeria de imagens',
  'Atualização de rede credenciada', 'Notícias',
]

const newsItems = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  category: 'Boletim dos Cooperados',
  date: '15/01/2023',
  title: 'Boletim dos Cooperados 2023 - 1.ª edição',
  desc: 'Participe dos sorteios e concorra a prêmios exclusivos',
}))

export function NewsFeed() {
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [page, setPage] = useState(1)
  const visible = useMemo(() => newsItems, [activeCategory])

  return (
    <section className="ch-news">
      <h2 className="ch-news__title">Fique por dentro</h2>
      <p className="ch-news__intro">Fique por dentro de todas as novidades, campanhas e comunicados da Unimed Porto Alegre.</p>

      <div className="ch-news__search">
        <SearchInput label="Buscar" placeholder="Buscar informativo..." />
      </div>

      <div className="ch-news__filters">
        <span className="ch-news__filters-label">Filtrar por categoria:</span>
        <div className="ch-news__tags">
          {categories.map((cat) => (
            <Tag
              key={cat}
              variant={cat === 'Todas' ? 'filled' : 'outline'}
              tone="accent3"
              selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Tag>
          ))}
        </div>
      </div>

      <div className="ch-news__grid">
        {visible.map((item) => (
          <article key={item.id} className="ch-newscard">
            <Tag variant="outline" tone="brand">{item.category}</Tag>
            <span className="ch-newscard__date"><i className="fa-solid fa-calendar" aria-hidden="true" /> {item.date}</span>
            <h3 className="ch-newscard__title">{item.title}</h3>
            <p className="ch-newscard__desc">{item.desc}</p>
            <span className="ch-newscard__more">Ler mais <i className="fa-solid fa-arrow-right" aria-hidden="true" /></span>
          </article>
        ))}
      </div>

      <Pagination from={1} to={16} total={200} unit="informativos" page={page} pageCount={10} onPageChange={setPage} />
    </section>
  )
}
