import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import '../../styles/shared.css'
import './Calculadora.css'

const VOLUME_POR_RATO = 0.5

const presets = [
  { label: 'Hamster 60×40×40', altura: 40, largura: 60, profundidade: 40 },
  { label: 'Compacta 80×50×60', altura: 60, largura: 80, profundidade: 50 },
  { label: 'Padrão 100×50×80', altura: 80, largura: 100, profundidade: 50 },
  { label: 'Grande 120×60×100', altura: 100, largura: 120, profundidade: 60 },
  { label: 'Extra 150×60×120', altura: 120, largura: 150, profundidade: 60 },
]

interface Resultado {
  volume: number
  capacidade: number
  volumeNecessario: number
  grupo: number
}

const Calculadora = () => {
  const [altura, setAltura] = useState('')
  const [largura, setLargura] = useState('')
  const [profundidade, setProfundidade] = useState('')
  const [grupo, setGrupo] = useState('3')
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const [presetAtivo, setPresetAtivo] = useState<number | null>(null)

  const aplicarPreset = (index: number) => {
    const p = presets[index]
    setAltura(String(p.altura))
    setLargura(String(p.largura))
    setProfundidade(String(p.profundidade))
    setPresetAtivo(index)
    setErro('')
  }

  const calcular = () => {
    const alt = parseFloat(altura)
    const larg = parseFloat(largura)
    const prof = parseFloat(profundidade)
    const n = parseInt(grupo, 10)

    if ([alt, larg, prof].some((v) => isNaN(v) || v <= 0)) {
      setErro('Preencha altura, largura e profundidade com valores maiores que zero.')
      setResultado(null)
      return
    }
    if (isNaN(n) || n < 1 || n > 30) {
      setErro('Informe um tamanho de grupo entre 1 e 30 ratos.')
      setResultado(null)
      return
    }

    setErro('')
    const volume = (alt / 100) * (larg / 100) * (prof / 100)
    setResultado({
      volume,
      capacidade: Math.floor(volume / VOLUME_POR_RATO),
      volumeNecessario: n * VOLUME_POR_RATO,
      grupo: n,
    })
  }

  const limpar = () => {
    setAltura('')
    setLargura('')
    setProfundidade('')
    setGrupo('3')
    setResultado(null)
    setErro('')
    setPresetAtivo(null)
  }

  return (
    <Container className="page-calculadora">
      <header className="g-hero">
        <p className="g-kicker">Ferramenta · Calculadora</p>
        <h1>Quantos ratos cabem na sua gaiola?</h1>
        <p className="g-lede">
          A regra é simples: <strong>0,5 m³ por rato</strong> e <strong>grupo mínimo de 2</strong>.
          Meça a gaiola em centímetros e descubra se ela comporta o grupo que você quer ter.
        </p>
        <div className="g-meta">
          <span>0,5 m³ por rato</span>
          <span>Grupo mínimo: 2</span>
          <span>Ideal: 3–4</span>
        </div>
      </header>

      <div className="g-layout">
        <nav className="g-toc" aria-label="Nesta ferramenta">
          <p className="g-toc-title">Passo a passo</p>
          <ul>
            <li><a href="#dimensoes">1. Dimensões</a></li>
            <li><a href="#resultado">2. Resultado</a></li>
            <li><a href="#proximos-passos">3. Próximos passos</a></li>
          </ul>
        </nav>

        <div>
          <section className="g-section" id="dimensoes">
            <span className="g-label">01 — Medidas</span>
            <h2>Dimensões da gaiola</h2>
            <p className="g-intro">Escolha um tamanho comum ou digite as medidas em centímetros.</p>

            <div className="g-chips preset-chips">
              {presets.map((preset, index) => (
                <button
                  key={preset.label}
                  type="button"
                  className={`g-chip${presetAtivo === index ? ' active' : ''}`}
                  onClick={() => aplicarPreset(index)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="calc-form">
              <div className="input-group">
                <label htmlFor="altura">Altura (cm)</label>
                <input
                  type="number" id="altura" value={altura} min="1"
                  onChange={(e) => { setAltura(e.target.value); setPresetAtivo(null) }}
                  placeholder="Ex: 80"
                />
              </div>
              <div className="input-group">
                <label htmlFor="largura">Largura (cm)</label>
                <input
                  type="number" id="largura" value={largura} min="1"
                  onChange={(e) => { setLargura(e.target.value); setPresetAtivo(null) }}
                  placeholder="Ex: 100"
                />
              </div>
              <div className="input-group">
                <label htmlFor="profundidade">Profundidade (cm)</label>
                <input
                  type="number" id="profundidade" value={profundidade} min="1"
                  onChange={(e) => { setProfundidade(e.target.value); setPresetAtivo(null) }}
                  placeholder="Ex: 50"
                />
              </div>
              <div className="input-group">
                <label htmlFor="grupo">Grupo desejado (ratos)</label>
                <input
                  type="number" id="grupo" value={grupo} min="1" max="30"
                  onChange={(e) => setGrupo(e.target.value)}
                  placeholder="Ex: 3"
                />
              </div>
            </div>

            {erro && <p className="calc-erro" role="alert">{erro}</p>}

            <div className="button-group">
              <Button onClick={calcular} size="lg">Calcular</Button>
              <Button onClick={limpar} variant="outline" size="lg">Limpar</Button>
            </div>
          </section>

          <section className="g-section" id="resultado">
            <span className="g-label">02 — Resultado</span>
            <h2>Sua gaiola em números</h2>

            {!resultado && (
              <p className="g-intro">
                Preencha as dimensões e clique em <strong>Calcular</strong> para ver o volume,
                a capacidade máxima e se a gaiola comporta o grupo desejado.
              </p>
            )}

            {resultado && (
              <>
                <div className="g-table-wrap">
                  <table className="g-table">
                    <thead>
                      <tr><th>Métrica</th><th>Valor</th></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Volume da gaiola</td>
                        <td className="num">{resultado.volume.toFixed(2)} m³</td>
                      </tr>
                      <tr>
                        <td>Capacidade máxima (regra dos 0,5 m³)</td>
                        <td className="num">{resultado.capacidade} {resultado.capacidade === 1 ? 'rato' : 'ratos'}</td>
                      </tr>
                      <tr>
                        <td>Volume necessário para o grupo de {resultado.grupo}</td>
                        <td className="num">{resultado.volumeNecessario.toFixed(1)} m³</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {resultado.capacidade >= resultado.grupo ? (
                  <div className="g-note good">
                    <span className="g-note-label">Gaiola adequada</span>
                    <p>
                      Esta gaiola comporta o grupo de <strong>{resultado.grupo} ratos</strong> que você
                      quer ter (capacidade máxima de {resultado.capacidade}).
                      {resultado.capacidade >= 2 && resultado.capacidade <= 4
                        ? ' E está dentro da faixa ideal para um grupo saudável (2–4 ratos).'
                        : ' Lembre-se de que o grupo mínimo é 2 ratos.'}
                    </p>
                  </div>
                ) : (
                  <div className={`g-note ${resultado.capacidade < 2 ? 'danger' : 'warn'}`}>
                    <span className="g-note-label">
                      {resultado.capacidade < 2 ? 'Gaiola insuficiente para o grupo mínimo' : 'Grupo maior que a capacidade'}
                    </span>
                    <p>
                      {resultado.capacidade < 2
                        ? `Com ${resultado.volume.toFixed(2)} m³, esta gaiola não comporta nem o grupo mínimo de 2 ratos. Para ${resultado.grupo} ratos você precisa de pelo menos ${resultado.volumeNecessario.toFixed(1)} m³.`
                        : `Esta gaiola comporta até ${resultado.capacidade} ratos, mas você quer ${resultado.grupo}. Para esse grupo, procure uma gaiola com pelo menos ${resultado.volumeNecessario.toFixed(1)} m³.`}
                    </p>
                  </div>
                )}

                <div className="g-note info">
                  <span className="g-note-label">Altura e níveis</span>
                  <p>
                    Ratos são escaladores: altura e níveis utilizáveis contam muito. Plataformas,
                    redes e cordas multiplicam o espaço útil da gaiola — desde que não causem quedas
                    perigosas. O volume continua sendo a referência mínima de espaço.
                  </p>
                </div>
              </>
            )}
          </section>

          <section className="g-section" id="proximos-passos">
            <span className="g-label">03 — Próximos passos</span>
            <h2>Depois de medir</h2>
            <div className="g-rows">
              <div className="g-row">
                <h4>Escolher a gaiola e os substratos</h4>
                <p>Compare tipos de gaiola, malhas, materiais e faixas de preço.</p>
                <Link to="/habitacao">Guia de habitação →</Link>
              </div>
              <div className="g-row">
                <h4>Montar o ambiente</h4>
                <p>Níveis, tocas, cordas, brinquedos e foraging para gastar energia.</p>
                <Link to="/enriquecimento">Guia de enriquecimento →</Link>
              </div>
              <div className="g-row">
                <h4>Planejar o orçamento</h4>
                <p>Investimento inicial e custos mensais reais no Brasil.</p>
                <Link to="/artigos/custo-brasil">Tabela de custos →</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Container>
  )
}

export default Calculadora