import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Basico.css'

const toc = [
  { id: 'oque-e', label: 'O que é um Twister?' },
  { id: 'regra-de-ouro', label: 'Regra de ouro' },
  { id: 'fisica', label: 'Características físicas' },
  { id: 'comportamento', label: 'Comportamento' },
  { id: 'onde-conseguir', label: 'Onde conseguir' },
  { id: 'custos', label: 'Custos' },
  { id: 'expectativa', label: 'Expectativa de vida' },
]

const Basico = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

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
    if (contentRef.current) {
      const sections = contentRef.current.querySelectorAll('.g-section')
      anime({
        targets: sections,
        opacity: [0, 1],
        translateY: [20, 0],
        delay: (_el, i) => i * 90,
        duration: 600,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  return (
    <div className="page-basico">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Guia 01 · Fundamentos</p>
          <h1>O Básico para iniciantes</h1>
          <p className="g-lede">
            Tudo que você precisa saber antes de ter seu primeiro Rato Twister:
            o que ele é, como vive, quanto custa e por que companhia não é opcional.
          </p>
          <div className="g-meta">
            <span>2–3 anos de vida</span>
            <span>Grupo mínimo: 2 ratos</span>
            <span>0,5 m³ por rato</span>
          </div>
        </header>

        <div className="g-layout">
          <nav className="g-toc" aria-label="Neste guia">
            <p className="g-toc-title">Neste guia</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div ref={contentRef}>
            <section className="g-section" id="oque-e">
              <span className="g-label">01 — Fundamentos</span>
              <h2>O que é um Twister?</h2>
              <p className="g-intro">
                O Rato Twister (Rattus norvegicus domesticus) é uma variedade doméstica do rato
                marrom, criada especificamente para companhia. Diferente dos ratos de rua, os
                Twisters são animais dóceis, inteligentes e sociáveis.
              </p>

              <h3>Diferenças para ratos de rua</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Aspecto</th>
                      <th>Rato Twister</th>
                      <th>Rato de rua</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Comportamento</td>
                      <td>Criado para ser dócil e confiar em humanos</td>
                      <td>Selvagem e desconfiado</td>
                    </tr>
                    <tr>
                      <td>Saúde</td>
                      <td>Criado em ambiente controlado, com acompanhamento veterinário desde o nascimento</td>
                      <td>Pode ser portador de doenças e parasitas</td>
                    </tr>
                    <tr>
                      <td>Socialização</td>
                      <td>Acostumado ao contato humano desde filhote, formando vínculos duradouros</td>
                      <td>Não socializado para convivência doméstica</td>
                    </tr>
                    <tr>
                      <td>Genética</td>
                      <td>Seleção para temperamento dócil e saúde</td>
                      <td>Sem seleção para vida doméstica</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Inteligência</span>
                <p>
                  Ratos Twister são extremamente inteligentes: podem aprender truques, reconhecer
                  seus tutores, resolver problemas e até usar ferramentas. Sua inteligência é
                  comparável à de cães e gatos.
                </p>
              </div>
              <div className="g-note good">
                <span className="g-note-label">Sociabilidade</span>
                <p>
                  Ratos são animais de colônia por natureza. Eles precisam de companhia da própria
                  espécie para serem felizes e saudáveis — um rato solitário pode desenvolver
                  depressão, ansiedade e comportamentos destrutivos.
                </p>
              </div>
            </section>

            <section className="g-section" id="regra-de-ouro">
              <span className="g-label">02 — Sociabilidade</span>
              <h2>Regra de ouro: nunca ter apenas um</h2>
              <p className="g-intro">
                Ratos Twister são animais de colônia e <strong>nunca</strong> devem ser mantidos
                sozinhos. Não é recomendação de estilo: é requisito de bem-estar.
              </p>

              <h3>Por quê?</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Bem-estar mental</h4>
                  <p>Ratos solitários desenvolvem depressão e ansiedade.</p>
                </div>
                <div className="g-row">
                  <h4>Comportamento</h4>
                  <p>Ratos sozinhos podem se tornar agressivos, destrutivos ou apáticos.</p>
                </div>
                <div className="g-row">
                  <h4>Saúde física</h4>
                  <p>O estresse da solidão pode enfraquecer o sistema imunológico.</p>
                </div>
                <div className="g-row">
                  <h4>Expectativa de vida</h4>
                  <p>Ratos solitários tendem a viver menos que ratos em grupos.</p>
                </div>
              </div>

              <h3>Quantos ratos ter?</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Mínimo absoluto</h4>
                    <p>Funciona, mas não é o ideal para uma vida social rica.</p>
                  </div>
                  <span className="meta">2 ratos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Ideal</h4>
                    <p>Interação social rica sem sobrecarregar o espaço nem o tutor.</p>
                  </div>
                  <span className="meta">3–4 ratos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Grupo grande</h4>
                    <p>Funciona bem, mas exige gaiola grande e mais cuidados diários.</p>
                  </div>
                  <span className="meta">5+ ratos</span>
                </div>
              </div>
              <p className="g-intro" style={{ marginTop: '1rem' }}>
                Aprofunde o tema no artigo <Link to="/artigos/nao-ter-apenas-um">por que não posso ter apenas um rato Twister?</Link>
              </p>
            </section>

            <section className="g-section" id="fisica">
              <span className="g-label">03 — Anatomia</span>
              <h2>Características físicas</h2>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Tamanho e peso</h4>
                  <p>
                    <strong>Comprimento:</strong> 20–25 cm de corpo + 15–20 cm de cauda.{' '}
                    <strong>Peso:</strong> machos 300–500 g, fêmeas 250–400 g.{' '}
                    <strong>Corpo:</strong> compacto e musculoso, adaptado para escalar e cavar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Sentidos</h4>
                  <p>
                    <strong>Visão:</strong> enxergam mal, com visão limitada de cores.{' '}
                    <strong>Olfato:</strong> extremamente desenvolvido — é o principal sentido.{' '}
                    <strong>Audição:</strong> muito sensível, captam frequências que humanos não ouvem.{' '}
                    <strong>Tato:</strong> os bigodes (vibrissas) são essenciais para navegação.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Dentição</h4>
                  <p>
                    <strong>Incisivos:</strong> crescem continuamente (2–3 mm por semana), por isso
                    precisam roer para desgastar. <strong>Cor:</strong> amarelo-laranja é normal e
                    saudável. <strong>Atenção:</strong> dentes muito longos indicam problema de saúde.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="comportamento">
              <span className="g-label">04 — Comportamento</span>
              <h2>Comportamento e personalidade</h2>
              <p className="g-intro">
                Cada rato tem sua personalidade: alguns são tímidos, outros aventureiros; alguns
                adoram carinho, outros preferem explorar. Respeitar a individualidade de cada um
                faz parte da criação responsável.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Atividade crepuscular</h4>
                  <p>Mais ativos ao amanhecer e entardecer. Podem se adaptar parcialmente ao ritmo humano, mas sempre terão picos de atividade.</p>
                </div>
                <div className="g-row">
                  <h4>Energia e brincadeiras</h4>
                  <p>Extremamente ativos: adoram correr, escalar, explorar e brincar. Precisam de espaço e enriquecimento para gastar energia.</p>
                </div>
                <div className="g-row">
                  <h4>Higiene</h4>
                  <p>Ratos são muito limpos e passam horas se limpando. Cheiro forte geralmente indica problema de saúde ou gaiola suja.</p>
                </div>
                <div className="g-row">
                  <h4>Sono</h4>
                  <p>Dormem em ciclos curtos (15–30 min) várias vezes ao dia. Precisam de tocas escuras e confortáveis para descansar.</p>
                </div>
                <div className="g-row">
                  <h4>Comunicação</h4>
                  <p>Usam sons ultrassônicos entre si, além de linguagem corporal e cheiros para se comunicar.</p>
                </div>
                <div className="g-row">
                  <h4>Afeição</h4>
                  <p>Podem ser muito carinhosos: adoram receber carinho, fazer cócegas e até "beijar" seus tutores (lamber as mãos).</p>
                </div>
              </div>
            </section>

            <section className="g-section" id="onde-conseguir">
              <span className="g-label">05 — Origem</span>
              <h2>Onde conseguir Ratos Twister</h2>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Criadores responsáveis</h4>
                  <ul className="g-pros">
                    <li>Ratos socializados desde filhotes</li>
                    <li>Histórico de saúde conhecido e genética controlada</li>
                    <li>Suporte pós-compra — melhor opção para iniciantes</li>
                  </ul>
                  <p>
                    <strong>Dica:</strong> procure criadores que permitam visitas e forneçam
                    informações sobre os pais dos filhotes.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Cuidado</span>
                  <h4>Pet shops</h4>
                  <ul className="g-cons">
                    <li>Histórico de saúde e socialização variáveis</li>
                    <li>Possíveis problemas genéticos</li>
                  </ul>
                  <ul className="g-pros">
                    <li>Mais fácil de encontrar e geralmente mais barato</li>
                  </ul>
                  <p>
                    <strong>Dica:</strong> se comprar em pet shop, observe bem o comportamento e a
                    saúde do rato antes de levar.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Ratos de rua</h4>
                  <ul className="g-cons">
                    <li>Selvagens, imprevisíveis e não socializados</li>
                    <li>Podem transmitir doenças</li>
                    <li>Não são Twisters</li>
                  </ul>
                  <p>
                    <strong>Importante:</strong> ratos de rua não são animais de estimação.
                    Não tente domesticá-los.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="custos">
              <span className="g-label">06 — Planejamento financeiro</span>
              <h2>Custos iniciais e mensais</h2>
              <p className="g-intro">
                Ter ratos Twister envolve custos iniciais e mensais. Esteja preparado
                financeiramente antes de adotar.
              </p>

              <h3>Investimento inicial</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Item</th><th>Faixa de custo</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Gaiola adequada</td><td className="num">R$ 300 – 1.500</td></tr>
                    <tr><td>Acessórios (bebedouros, potes, brinquedos)</td><td className="num">R$ 150 – 400</td></tr>
                    <tr><td>Substrato inicial</td><td className="num">R$ 50 – 100</td></tr>
                    <tr><td>Ratos (2–4)</td><td className="num">R$ 100 – 500</td></tr>
                    <tr><td>Consulta veterinária inicial</td><td className="num">R$ 100 – 300</td></tr>
                    <tr className="total"><td>Total inicial</td><td className="num">R$ 700 – 2.800</td></tr>
                  </tbody>
                </table>
              </div>

              <h3>Custos mensais</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Item</th><th>Faixa de custo</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Ração</td><td className="num">R$ 50 – 150</td></tr>
                    <tr><td>Substrato</td><td className="num">R$ 40 – 120</td></tr>
                    <tr><td>Alimentos frescos</td><td className="num">R$ 30 – 80</td></tr>
                    <tr><td>Brinquedos e enriquecimento</td><td className="num">R$ 20 – 50</td></tr>
                    <tr className="total"><td>Total mensal</td><td className="num">R$ 140 – 400</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Reserva de emergência</span>
                <p>
                  Sempre tenha uma reserva para emergências veterinárias. Ratos podem desenvolver
                  problemas de saúde que requerem tratamento imediato — e ele pode ser caro.
                </p>
              </div>
              <p className="g-intro">
                Detalhamento completo no artigo <Link to="/artigos/custo-brasil">quanto custa ter um rato Twister no Brasil?</Link>
              </p>
            </section>

            <section className="g-section" id="expectativa">
              <span className="g-label">07 — Longevidade</span>
              <h2>Expectativa de vida e ciclo de vida</h2>
              <p className="g-intro">
                Ratos Twister vivem em média <strong>2 a 3 anos</strong>, embora alguns possam
                viver até 4 anos com cuidados excelentes. Machos geralmente vivem um pouco menos
                que fêmeas.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Bebê (0–3 semanas)</h4>
                    <p>Nascidos cegos e surdos, dependem completamente da mãe. Abrem os olhos por volta de 2 semanas.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Jovem (3–8 semanas)</h4>
                    <p>Período de desmame e socialização. Extremamente ativos e curiosos — ideal para começar a interagir com humanos.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Adulto jovem (2–12 meses)</h4>
                    <p>Período de maior atividade e energia. Atingem maturidade sexual por volta de 5–6 semanas.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Adulto (1–2 anos)</h4>
                    <p>Período de estabilidade. Mantêm boa saúde e energia com cuidados adequados.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Idoso (2+ anos)</h4>
                    <p>Podem desenvolver problemas de saúde como tumores, problemas respiratórios ou artrite. Requerem cuidados especiais e visitas veterinárias regulares.</p>
                  </div>
                </li>
              </ol>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Basico