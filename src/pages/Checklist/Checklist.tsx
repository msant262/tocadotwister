import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import '../../styles/shared.css'
import './Checklist.css'

interface ChecklistGroup {
  id: string
  title: string
  items: { id: string; text: string; link?: { to: string; label: string } }[]
}

const groups: ChecklistGroup[] = [
  {
    id: 'gaiola',
    title: 'Gaiola e ambiente',
    items: [
      { id: 'gaiola-tamanho', text: 'Gaiola com pelo menos 0,5 m³ por rato, medida com a calculadora', link: { to: '/calculadora', label: 'Medir agora' } },
      { id: 'gaiola-malha', text: 'Malha de até 0,6–0,8 cm, sem risco de fuga ou cabeça presa' },
      { id: 'gaiola-substrato', text: 'Substrato seguro (celulose ou hemp), nunca pinho ou cedro', link: { to: '/habitacao', label: 'Tabela de substratos' } },
      { id: 'gaiola-tocas', text: 'Pelo menos uma toca ou esconderijo por rato' },
      { id: 'gaiola-bebedouro', text: 'Bebedouro de bilha instalado e comedouro' },
      { id: 'gaiola-enriquecimento', text: 'Brinquedos de roer e itens de enriquecimento (cordas, plataformas, foraging)', link: { to: '/enriquecimento', label: 'Ideias de enriquecimento' } },
    ],
  },
  {
    id: 'alimentacao',
    title: 'Alimentação',
    items: [
      { id: 'racao', text: 'Ração extrusada de qualidade como base da dieta', link: { to: '/alimentacao', label: 'Extrusada vs. mix' } },
      { id: 'transicao', text: 'Plano de transição gradual da dieta anterior (7–10 dias)' },
      { id: 'frescos', text: 'Vegetais e proteínas complementares definidos, frutas só como petisco' },
      { id: 'toxicos', text: 'Lista de alimentos proibidos revisada (chocolate, cítricos para machos etc.)', link: { to: '/artigos/alimentos-toxicos', label: 'Ver proibidos' } },
    ],
  },
  {
    id: 'grupo',
    title: 'Grupo e socialização',
    items: [
      { id: 'grupo-minimo', text: 'Pelo menos 2 ratos, nunca apenas um', link: { to: '/artigos/nao-ter-apenas-um', label: 'Regra de ouro' } },
      { id: 'grupo-sexo', text: 'Grupo do mesmo sexo para evitar reprodução descontrolada', link: { to: '/artigos/macho-ou-femea', label: 'Macho ou fêmea?' } },
      { id: 'grupo-origem', text: 'Origem responsável (criador com histórico de saúde)', link: { to: '/basico', label: 'Onde conseguir' } },
      { id: 'grupo-quarentena', text: 'Quarentena de 2 semanas se houver ratos em casa', link: { to: '/artigos/apresentar-rato', label: 'Como apresentar' } },
    ],
  },
  {
    id: 'saude',
    title: 'Saúde e rotina',
    items: [
      { id: 'vet', text: 'Veterinário de animais exóticos localizado e contato salvo', link: { to: '/artigos/doencas-comuns', label: 'Sinais de alerta' } },
      { id: 'reserva', text: 'Reserva financeira para emergências veterinárias', link: { to: '/artigos/custo-brasil', label: 'Planejar custos' } },
      { id: 'rotina', text: 'Rotina de limpeza diária e semanal definida', link: { to: '/artigos/limpar-gaiola', label: 'Rotina de limpeza' } },
      { id: 'primeiros-dias', text: 'Primeiro dia planejado: chegada tranquila, sem manuseio imediato', link: { to: '/artigos/primeiros-dias', label: 'Guia dos primeiros dias' } },
    ],
  },
]

const STORAGE_KEY = 'toca-checklist-v1'
const allIds = groups.flatMap((g) => g.items.map((i) => i.id))

const loadChecked = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

const Checklist = () => {
  const [checked, setChecked] = useState<string[]>(loadChecked)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // armazenamento indisponível — checklist continua funcionando em memória
    }
  }, [checked])

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const total = allIds.length
  const done = allIds.filter((id) => checked.includes(id)).length
  const percent = Math.round((done / total) * 100)

  return (
    <Container className="page-checklist">
      <header className="g-hero">
        <p className="g-kicker">Ferramenta · Checklist</p>
        <h1>Tudo pronto para a chegada dos seus ratos?</h1>
        <p className="g-lede">
          Marque cada item conforme avança. Seu progresso fica salvo neste navegador,
          então você pode voltar quando quiser antes da adoção.
        </p>
        <div className="g-meta">
          <span>{done}/{total} itens</span>
          <span>{percent}% completo</span>
          <span>Salvo neste navegador</span>
        </div>
      </header>

      <div className="checklist-progress" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>

      {done === total && (
        <div className="g-note good">
          <span className="g-note-label">Tudo pronto</span>
          <p>
            Checklist completo. Seus ratos vão chegar a uma casa preparada — agora é só
            dar tempo ao tempo na adaptação. Releia o{' '}
            <Link to="/artigos/primeiros-dias">guia dos primeiros dias</Link> na véspera da chegada.
          </p>
        </div>
      )}

      {groups.map((group, groupIndex) => {
        const groupDone = group.items.filter((i) => checked.includes(i.id)).length
        return (
          <section className="g-section" key={group.id} id={group.id}>
            <span className="g-label">
              {String(groupIndex + 1).padStart(2, '0')} — {group.title} · {groupDone}/{group.items.length}
            </span>
            <h2>{group.title}</h2>
            <div className="g-rows">
              {group.items.map((item) => {
                const isChecked = checked.includes(item.id)
                return (
                  <div className={`checklist-row${isChecked ? ' done' : ''}`} key={item.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item.id)}
                      />
                      <span className="checklist-text">{item.text}</span>
                    </label>
                    {item.link && <Link to={item.link.to}>{item.link.label} →</Link>}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}

      <div className="checklist-actions">
        <Button variant="outline" onClick={() => setChecked([])}>Limpar checklist</Button>
        <Button as={Link} to="/artigos/primeiros-dias" variant="outline">Ler o guia dos primeiros dias</Button>
      </div>
    </Container>
  )
}

export default Checklist