import './Pagination.css'

export function Pagination({ from = 1, to = 16, total = 200, unit = 'informativos', page = 1, pageCount = 10, onPageChange }) {
  const go = (p) => onPageChange && onPageChange(p)
  return (
    <div className="u-pagination">
      <span className="u-pagination__summary">{from} a {to} de {total} {unit}</span>
      <div className="u-pagination__pages">
        <button
          type="button"
          className={`u-pagination__item${page <= 1 ? ' u-pagination__item--disabled' : ''}`}
          disabled={page <= 1}
          onClick={() => go(page - 1)}
          aria-label="Página anterior"
        ><i className="fa-solid fa-chevron-left" aria-hidden="true" /></button>
        {[1, 2, 3, 4].map((p) => (
          <button
            key={p}
            type="button"
            className={`u-pagination__item${p === page ? ' u-pagination__item--active' : ''}`}
            onClick={() => go(p)}
          >{p}</button>
        ))}
        <span className="u-pagination__ellipsis">…</span>
        <button
          type="button"
          className={`u-pagination__item${page === pageCount ? ' u-pagination__item--active' : ''}`}
          onClick={() => go(pageCount)}
        >{pageCount}</button>
        <button
          type="button"
          className="u-pagination__item"
          onClick={() => go(page + 1)}
          aria-label="Próxima página"
        ><i className="fa-solid fa-chevron-right" aria-hidden="true" /></button>
      </div>
    </div>
  )
}
