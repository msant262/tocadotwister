import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/Container/Container'
import { alimentos, statusLabels, type StatusAlimento, type CategoriaAlimento } from '../../data/alimentos'
import '../../styles/shared.css'
import './Alimentos.css'

type StatusFiltro = 'todos' | StatusAlimento
type CategoriaFiltro = 'todas' | CategoriaAlimento

const statusFiltros: { id: StatusFiltro; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'seguro', label: 'Seguros' },
  { id: 'moderacao', label: 'Com moderação' },
  { id: 'toxico', label: 'Tóxicos' },
]

const categoriaFiltros: CategoriaFiltro[] = ['todas', 'Frutas', 'Vegetais', 'Proteínas', 'Grãos e carboidratos', 'Outros']

const badgeClass: Record<StatusAlimento, string> = {
  seguro: 'good',
  moderacao: 'warn',
  toxico: 'danger',
}

const Alimentos = () => {
  const [busca, setBusca] = useState('')
  const [status, setStatus] = useState<StatusFiltro>('todos')
  const [categoria, setCategoria] = useState<CategoriaFiltro>('todas')

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase()
    return alimentos.filter((a) => {
      if (status !== 'todos' && a.status !== status) return false
      if (categoria !== 'todas' && a.categoria !== categoria) return false
      if (q && !`${a.nome} ${a.observacao}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [busca, status, categoria])

  const totais = useMemo(() => ({
    seguro: alimentos.filter((a) => a.status === 'seguro').length,
    moderacao: alimentos.filter((a) => a.status === 'moderacao').length,
    toxico: alimentos.filter((a) => a.status === 'toxico').length,
  }), [])

  return (
    <Container className="page-alimentos">
      <header className="g-hero">
        <p className="g-kicker">Ferramenta · Base de alimentos</p>
        <h1>O que ratos Twister podem comer?</h1>
        <p className="g-lede">
          Busque um alimento e descubra na hora se é seguro, se deve ser oferecido
          com moderação ou se é proibido. Baseado no nosso guia de alimentação.
        </p>
        <div className="g-meta">
          <span>{totais.seguro} seguros</span>
          <span>{totais.moderacao} com moderação</span>
          <span>{totais.toxico} proibidos</span>
        </div>
      </header>

      <section className="g-section">
        <div className="alimentos-busca">
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar alimento (ex.: banana, chocolate, brócolis…)"
            aria-label="Buscar alimento"
          />
        </div>

        <div className="g-chips alimentos-filtros">
          {statusFiltros.map((f) => (
            <button
              key={f.id}
              className={`g-chip${status === f.id ? ' active' : ''}`}
              onClick={() => setStatus(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="g-chips alimentos-filtros">
          {categoriaFiltros.map((c) => (
            <button
              key={c}
              className={`g-chip${categoria === c ? ' active' : ''}`}
              onClick={() => setCategoria(c)}
            >
              {c === 'todas' ? 'Todas as categorias' : c}
            </button>
          ))}
        </div>

        <p className="alimentos-count">
          {filtrados.length} {filtrados.length === 1 ? 'alimento encontrado' : 'alimentos encontrados'}
        </p>

        <div className="g-table-wrap">
          <table className="g-table">
            <thead>
              <tr>
                <th>Alimento</th>
                <th>Categoria</th>
                <th>Status</th>
                <th>Observações</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((a) => (
                <tr key={a.nome} className={a.status === 'toxico' ? 'is-bad' : a.status === 'seguro' ? 'is-good' : 'is-warn'}>
                  <td>{a.nome}</td>
                  <td>{a.categoria}</td>
                  <td><span className={`g-badge ${badgeClass[a.status]}`}>{statusLabels[a.status]}</span></td>
                  <td>{a.observacao}</td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr>
                  <td colSpan={4}>
                    Nenhum alimento encontrado com esses filtros. Tente outra busca ou
                    limpe os filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="g-note info">
          <span className="g-note-label">Regra de ouro da alimentação</span>
          <p>
            A base é sempre <strong>ração extrusada de qualidade</strong>. Vegetais e proteínas
            complementam; frutas são petisco ocasional (2–3x por semana). Na dúvida sobre um
            alimento que não está na lista, não ofereça antes de pesquisar.
          </p>
        </div>

        <div className="g-rows">
          <div className="g-row">
            <h4>Guia completo de nutrição</h4>
            <p>Ração, nutrientes, rotina e hidratação em detalhes.</p>
            <Link to="/alimentacao">Guia de alimentação →</Link>
          </div>
          <div className="g-row">
            <h4>Alimentos proibidos em profundidade</h4>
            <p>Por que cada alimento é perigoso, com mecanismos e exceções.</p>
            <Link to="/artigos/alimentos-toxicos">Artigo de tóxicos →</Link>
          </div>
          <div className="g-row">
            <h4>Frutas seguras, uma a uma</h4>
            <p>Tabela completa de frutas permitidas e como oferecer.</p>
            <Link to="/artigos/frutas-seguras">Guia de frutas →</Link>
          </div>
        </div>
      </section>
    </Container>
  )
}

export default Alimentos