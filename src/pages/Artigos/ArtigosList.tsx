import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import { artigosConfig, getCategories, type ArtigoConfig } from './artigos.config'
import '../../styles/shared.css'
import './ArtigosList.css'

type SortOption = 'featured' | 'recentes' | 'category' | 'readTime'

const formatDate = (iso?: string) => {
  if (!iso) return ''
  return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const ArtigosList = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const heroRef = useRef<HTMLDivElement>(null)
  const rowsRef = useRef<HTMLDivElement>(null)
  const categories = ['Todos', ...getCategories()]

  const artigos = useMemo(() => {
    let filtered = [...artigosConfig]
    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter((a) => a.category === selectedCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q),
      )
    }
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          return Number(b.featured ?? false) - Number(a.featured ?? false)
        case 'recentes':
          return (b.publishedDate ?? '').localeCompare(a.publishedDate ?? '')
        case 'category':
          return a.category.localeCompare(b.category)
        case 'readTime':
          return parseInt(a.readTime) - parseInt(b.readTime)
        default:
          return 0
      }
    })
  }, [selectedCategory, searchQuery, sortBy])

  const destaque: ArtigoConfig | undefined =
    sortBy === 'featured' && selectedCategory === 'Todos' && !searchQuery
      ? artigos.find((a) => a.featured) ?? artigos[0]
      : undefined
  const rows = destaque ? artigos.filter((a) => a.slug !== destaque.slug) : artigos

  useEffect(() => {
    if (heroRef.current) {
      anime({
        targets: heroRef.current,
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 700,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  useEffect(() => {
    if (rowsRef.current) {
      anime({
        targets: rowsRef.current.querySelectorAll('.artigo-row, .artigo-destaque'),
        opacity: [0, 1],
        translateY: [16, 0],
        delay: (_el, i) => i * 60,
        duration: 500,
        easing: 'easeOutExpo',
      })
    }
  }, [artigos])

  return (
    <div className="page-artigos-list">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Biblioteca</p>
          <h1>Artigos</h1>
          <p className="g-lede">
            Respostas baseadas em evidências para as perguntas mais comuns sobre
            criação de Ratos Twister no Brasil — com resumo rápido e FAQ em cada artigo.
          </p>
          <div className="g-meta">
            <span>{artigosConfig.length} artigos</span>
            <span>{getCategories().length} categorias</span>
            <span>Baseado em evidências</span>
          </div>
        </header>

        <div className="artigos-controls">
          <input
            type="search"
            className="artigos-search"
            placeholder="Buscar por título, tema ou categoria…"
            aria-label="Buscar artigos"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="artigos-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Ordenar artigos"
          >
            <option value="featured">Destaques primeiro</option>
            <option value="recentes">Mais recentes</option>
            <option value="category">Categoria</option>
            <option value="readTime">Tempo de leitura</option>
          </select>
        </div>

        <div className="g-chips artigos-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`g-chip${selectedCategory === category ? ' active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="artigos-count">
          {artigos.length} {artigos.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}
          {selectedCategory !== 'Todos' && ` em ${selectedCategory}`}
          {searchQuery && ` para “${searchQuery}”`}
        </p>

        <div ref={rowsRef}>
          {destaque && (
            <Link to={`/artigos/${destaque.slug}`} className="artigo-destaque">
              <span className="g-badge good">Destaque da biblioteca</span>
              <h2>{destaque.title}</h2>
              <p>{destaque.excerpt}</p>
              <span className="destaque-meta">
                {destaque.category} · {destaque.readTime} de leitura · {formatDate(destaque.publishedDate)}
              </span>
              <span className="destaque-cta">Ler o artigo completo →</span>
            </Link>
          )}

          <div className="g-rows">
            {rows.map((artigo) => (
              <Link to={`/artigos/${artigo.slug}`} className="artigo-row" key={artigo.slug}>
                <div className="artigo-row-main">
                  <h3>{artigo.title}</h3>
                  <p>{artigo.excerpt}</p>
                </div>
                <div className="artigo-row-meta">
                  <span className="meta-cat">{artigo.category}</span>
                  <span className="meta-time">{artigo.readTime}</span>
                  <span className="meta-date">{formatDate(artigo.publishedDate)}</span>
                  <span className="meta-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>

          {artigos.length === 0 && (
            <div className="artigos-empty">
              <h3>Nenhum artigo encontrado</h3>
              <p>
                {searchQuery
                  ? `Não encontramos artigos para “${searchQuery}”. Tente outro termo ou limpe os filtros.`
                  : 'Nenhum artigo encontrado nesta categoria.'}
              </p>
              <button
                className="artigos-reset"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('Todos')
                  setSortBy('featured')
                }}
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}

export default ArtigosList