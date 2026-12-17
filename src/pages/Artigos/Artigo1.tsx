import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'causas-odor', label: 'Por que ratos podem cheirar mal?' },
  { id: 'substrato', label: 'Escolha do substrato' },
  { id: 'limpeza', label: 'Rotina de limpeza' },
  { id: 'ventilacao-higiene', label: 'Ventilação e higiene' },
  { id: 'espaco', label: 'Espaço e número de ratos' },
  { id: 'produtos', label: 'Produtos: usar e evitar' },
  { id: 'sinais-problemas', label: 'Quando o cheiro indica problemas' },
  { id: 'checklist', label: 'Checklist de prevenção' },
  { id: 'conclusao', label: 'Conclusão' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo1 = () => {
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
    <div className="page-artigo">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Artigo · Cuidados Básicos</p>
          <h1>Rato Twister cheira mal? Como evitar odores na gaiola</h1>
          <p className="g-lede">
            Com os cuidados adequados, a gaiola pode ficar praticamente sem odores desagradáveis.
            Entenda as causas do cheiro e como preveni-lo com substrato, limpeza e ventilação adequados.
          </p>
          <div className="g-meta">
            <span>Publicado em: 20/12/2025</span>
            <span>Leitura: 8 min</span>
          </div>
        </header>

        <div className="g-layout">
          <nav className="g-toc" aria-label="Neste artigo">
            <p className="g-toc-title">Neste artigo</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div ref={contentRef}>
            <section className="g-section" id="causas-odor">
              <span className="g-label">01 — Origem dos odores</span>
              <h2>Por que ratos podem cheirar mal?</h2>
              <p className="g-intro">
                Entender a origem dos odores é o primeiro passo para combatê-los. Em geral,
                o cheiro vem de uma combinação de urina, substrato, ventilação e microorganismos.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Urina acumulada</h3>
                  <p>
                    A urina contém amônia, que produz um cheiro forte quando se acumula. Ratos urinam
                    com frequência para marcar território, especialmente os machos; em gaiolas pequenas
                    ou com muitos ratos, o acúmulo acontece rapidamente.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Substrato saturado</h3>
                  <p>
                    Substratos de baixa qualidade ou saturados de urina começam a cheirar rapidamente.
                    Quando não conseguem mais absorver, a urina fica exposta. Substrato escurecido,
                    úmido ao toque ou com manchas amareladas indica saturação.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Ventilação inadequada</h3>
                  <p>
                    Gaiolas mal ventiladas retêm odores e amônia no ar, especialmente aquários e
                    gaiolas com poucas aberturas. Além do odor, a amônia pode causar problemas
                    respiratórios nos ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Bactérias e fungos</h3>
                  <p>
                    Ambientes úmidos e sujos favorecem bactérias e fungos, que produzem odores e podem
                    prejudicar a saúde. Limpeza regular e substrato seco previnem o crescimento desses
                    microorganismos.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="substrato">
              <span className="g-label">02 — Prevenção</span>
              <h2>Escolha o substrato certo</h2>
              <p className="g-intro">
                O substrato é a base do controle de odores. Opções absorventes, seguras e de baixa
                poeira fazem toda a diferença.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Recomendado para o Brasil</span>
                  <h3>Celulose</h3>
                  <ul className="g-pros">
                    <li>Muito absorvente: até 3 vezes seu peso</li>
                    <li>Excelente controle de odor</li>
                    <li>Sem poeira e segura para ratos</li>
                    <li>Disponível no Brasil</li>
                  </ul>
                  <p><strong>Onde encontrar:</strong> pet shops e lojas online, por R$ 30–80.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Boa opção</span>
                  <h3>Hemp (cânhamo)</h3>
                  <ul className="g-pros">
                    <li>Excelente controle de odor e muito absorvente</li>
                    <li>Sustentável e com baixa poeira</li>
                  </ul>
                  <p><strong>Disponibilidade:</strong> importado e difícil de encontrar no Brasil.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Atenção à madeira</span>
                  <h3>Granulado de madeira</h3>
                  <ul className="g-pros">
                    <li>Absorvente e com bom controle de odor</li>
                    <li>Econômico em grandes quantidades</li>
                  </ul>
                  <p>
                    Use apenas madeiras seguras. Evite pinus, eucalipto e outras madeiras tóxicas.
                  </p>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Dica de economia</span>
                <p>
                  Evite substratos baratos ou de baixa qualidade. Eles exigem trocas mais frequentes
                  e podem acabar custando mais; invista em qualidade.
                </p>
              </div>
            </section>

            <section className="g-section" id="limpeza">
              <span className="g-label">03 — Manutenção</span>
              <h2>Limpeza regular e sistemática</h2>
              <p className="g-intro">
                A frequência depende do tamanho da gaiola, do número de ratos e do substrato.
                Crie uma rotina que funcione para você e para o grupo.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h3>Limpeza parcial diária</h3>
                    <ul className="g-pros">
                      <li>Remova áreas molhadas ou sujas e substitua apenas o substrato molhado</li>
                      <li>Limpe potes de comida e água</li>
                      <li>Verifique os bebedouros</li>
                    </ul>
                  </div>
                  <span className="meta">5–10 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h3>Limpeza completa, 1–2 vezes por semana</h3>
                    <ul className="g-pros">
                      <li>Remova todo o substrato antigo e adicione substrato novo</li>
                      <li>Limpe casinhas, brinquedos, grades e portas</li>
                      <li>Reorganize os acessórios</li>
                    </ul>
                  </div>
                  <span className="meta">20–30 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h3>Limpeza profunda, a cada 2–4 semanas</h3>
                    <ul className="g-pros">
                      <li>Desmonte a gaiola completamente</li>
                      <li>Lave todas as partes com água e vinagre</li>
                      <li>Deixe secar completamente</li>
                      <li>Substitua substrato e acessórios e monte tudo novamente</li>
                    </ul>
                  </div>
                  <span className="meta">1–2 h</span>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Para facilitar a limpeza</span>
                <ul className="g-pros">
                  <li>Mantenha um estoque extra de substrato para não ficar sem</li>
                  <li>Use luvas para proteger as mãos</li>
                  <li>Limpe em local arejado, ao ar livre ou com janelas abertas</li>
                  <li>Escolha dias fixos para criar uma rotina</li>
                  <li>Divida as tarefas com a família para não sobrecarregar ninguém</li>
                </ul>
              </div>
            </section>

            <section className="g-section" id="ventilacao-higiene">
              <span className="g-label">04 — Ar e utensílios</span>
              <h2>Ventilação adequada e potes limpos</h2>
              <p className="g-intro">
                A circulação de ar previne o acúmulo de amônia, enquanto bebedouros e potes limpos
                evitam bactérias e odores.
              </p>

              <div className="g-note danger">
                <span className="g-note-label">Nunca use aquários ou recipientes fechados</span>
                <p>
                  Eles não permitem circulação de ar adequada. O acúmulo de amônia é prejudicial
                  à saúde dos ratos e produz odores fortes.
                </p>
              </div>

              <h3>Características de uma gaiola bem ventilada</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Malha em todos os lados</h4>
                  <p>Permite circulação de ar em 360°.</p>
                </div>
                <div className="g-row">
                  <h4>Espaçamento adequado</h4>
                  <p>Malha de 0,5–0,8 cm é ideal.</p>
                </div>
                <div className="g-row">
                  <h4>Múltiplas aberturas</h4>
                  <p>Portas e aberturas facilitam a ventilação.</p>
                </div>
                <div className="g-row">
                  <h4>Localização arejada</h4>
                  <p>Evite cantos fechados ao posicionar a gaiola.</p>
                </div>
              </div>

              <h3>Bebedouros e potes</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Bebedouros de bilha</h4>
                  <ul className="g-pros">
                    <li>Limpe semanalmente com água quente e escova</li>
                    <li>Troque a água diariamente</li>
                    <li>Verifique acúmulo de algas ou sujeira</li>
                    <li>Use vinagre na limpeza profunda e enxágue bem</li>
                  </ul>
                </div>
                <div className="g-row">
                  <h4>Potes de água</h4>
                  <ul className="g-pros">
                    <li>Lave diariamente e verifique se há substrato dentro</li>
                    <li>Substitua se estiver rachado ou sujo</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="g-section" id="espaco">
              <span className="g-label">05 — Dimensionamento</span>
              <h2>Número adequado de ratos e espaço</h2>
              <p className="g-intro">
                Uma gaiola superlotada produz mais urina e fezes, aumentando significativamente
                os odores. O espaço adequado é essencial.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h3>Volume mínimo por rato</h3>
                    <p>Calcule o volume total multiplicando altura × largura × profundidade.</p>
                  </div>
                  <span className="meta">0,5 m³ · 500 L</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h3>Mínimo para uma dupla</h3>
                    <p>Nunca tenha apenas um rato: o mínimo são dois.</p>
                  </div>
                  <span className="meta">1 m³</span>
                </div>
              </div>
              <p>
                Use nossa <Link to="/calculadora">Calculadora de Gaiola</Link> para descobrir
                quantos ratos cabem na sua gaiola.
              </p>
            </section>

            <section className="g-section" id="produtos">
              <span className="g-label">06 — Limpeza segura</span>
              <h2>Produtos que ajudam — e os que não ajudam</h2>
              <p className="g-intro">
                Alguns produtos removem a causa do odor com segurança; outros apenas mascaram
                o problema ou podem ser perigosos.
              </p>

              <h3>Produtos úteis e seguros</h3>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Usar</span>
                  <h4>Vinagre branco</h4>
                  <p>
                    Para limpeza profunda de gaiolas e acessórios, dilua 1:1 com água, aplique,
                    deixe agir por 10–15 minutos e enxágue bem. É natural, barato, elimina odores
                    e desinfeta. Encontrado em supermercados por R$ 3–5.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Usar</span>
                  <h4>Bicarbonato de sódio</h4>
                  <p>
                    Para neutralizar odores no substrato, polvilhe uma camada fina antes de adicionar
                    mais substrato. Absorve odores, é seguro e barato. Encontrado em farmácias e
                    supermercados por R$ 2–4.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Usar</span>
                  <h4>Produtos enzimáticos</h4>
                  <p>
                    Quebram as moléculas de urina na fonte. Aplique nas áreas problemáticas e deixe
                    agir conforme as instruções. Eliminam o odor na origem, sem apenas mascará-lo.
                    Encontrados em pet shops e lojas online por R$ 20–50.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Usar</span>
                  <h4>Sabão neutro</h4>
                  <p>
                    Para limpeza geral, dilua em água, lave os acessórios e enxágue bem. Remove gordura
                    e sujeira e é seguro quando bem enxaguado. Encontrado em supermercados por R$ 5–10.
                  </p>
                </div>
              </div>

              <h3>Produtos a evitar</h3>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Desinfetantes com fenol</h4>
                  <p>
                    São extremamente tóxicos para ratos e podem causar problemas respiratórios graves
                    e até morte. Exemplos: Lysol e alguns desinfetantes genéricos.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Perfumes ou desodorantes</h4>
                  <p>
                    Podem irritar o sistema respiratório sensível dos ratos e causar problemas de saúde.
                    Além disso, apenas mascaram o odor sem resolver a causa.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Produtos com amônia</h4>
                  <p>
                    A urina já contém amônia; adicionar mais piora o problema e pode aumentar o odor
                    em vez de reduzi-lo.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Bleach (água sanitária)</h4>
                  <p>
                    É muito forte e pode deixar resíduos tóxicos mesmo após o enxágue. Prefira vinagre
                    branco, uma alternativa mais segura.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="sinais-problemas">
              <span className="g-label">07 — Diagnóstico</span>
              <h2>Quando o cheiro pode indicar problemas</h2>
              <p className="g-intro">
                Se odores muito fortes, diferentes ou persistentes continuarem mesmo com limpeza
                adequada, investigue a causa.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Saúde</span>
                  <h3>Problemas de saúde</h3>
                  <ul className="g-cons">
                    <li>Odor muito forte e persistente</li>
                    <li>Urina com cheiro diferente do normal, de peixe ou podre</li>
                    <li>Dificuldade para urinar ou sangue na urina</li>
                  </ul>
                  <p>
                    Consulte imediatamente um veterinário de exóticos: pode ser infecção urinária,
                    pedras nos rins ou outro problema de saúde.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Espaço</span>
                  <h3>Gaiola muito pequena</h3>
                  <ul className="g-cons">
                    <li>Substrato sempre molhado e odor forte mesmo após limpeza</li>
                    <li>Muitos ratos em pouco espaço</li>
                    <li>Impossibilidade de manter a gaiola limpa</li>
                  </ul>
                  <p>
                    Aumente a gaiola ou reduza o número de ratos. Verifique o espaço com nossa{' '}
                    <Link to="/calculadora">Calculadora de Gaiola</Link>.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Ventilação</span>
                  <h3>Ventilação inadequada</h3>
                  <ul className="g-cons">
                    <li>Odor pesado no ar e gaiola sempre úmida</li>
                    <li>Ratos com problemas respiratórios</li>
                    <li>Odor que não sai mesmo após limpeza</li>
                  </ul>
                  <p>Troque por uma gaiola de malha bem ventilada. Nunca use aquários.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Substrato</span>
                  <h3>Substrato de baixa qualidade</h3>
                  <ul className="g-cons">
                    <li>Não absorve urina e fica sempre molhado</li>
                    <li>Precisa de trocas muito frequentes</li>
                    <li>O odor aparece rapidamente</li>
                  </ul>
                  <p>
                    Invista em um substrato de qualidade, como celulose. Pode parecer mais caro,
                    mas economiza no longo prazo.
                  </p>
                </div>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Importante</span>
                <p>
                  Se o problema persistir após todas as recomendações, consulte um veterinário de
                  exóticos. Odores anormais podem indicar problemas que precisam de tratamento médico.
                </p>
              </div>
            </section>

            <section className="g-section" id="checklist">
              <span className="g-label">08 — Revisão</span>
              <h2>Checklist de prevenção de odores</h2>
              <p className="g-intro">Confira se todas as bases do controle de odores estão cobertas:</p>
              <ul className="g-pros">
                <li>Substrato de qualidade, com celulose recomendada</li>
                <li>Limpeza parcial diária para remover áreas molhadas</li>
                <li>Limpeza completa 1–2 vezes por semana</li>
                <li>Limpeza profunda a cada 2–4 semanas</li>
                <li>Gaiola de malha com boa ventilação</li>
                <li>Bebedouros limpos semanalmente</li>
                <li>Espaço adequado para o número de ratos</li>
                <li>Uso de produtos seguros, como vinagre e bicarbonato</li>
              </ul>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">09 — Síntese</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                Ratos Twister <strong>não precisam cheirar mal</strong>. Com substrato adequado,
                limpeza regular e gaiola bem ventilada, o ambiente pode ficar praticamente sem odores.
                O segredo está na prevenção e na manutenção consistente.
              </p>
              <p>
                Um ambiente limpo não é apenas agradável para você: é essencial para a saúde e o
                bem-estar dos ratos, animais muito limpos por natureza. A sujeira pode causar estresse
                e problemas de saúde; uma rotina consistente mantém a gaiola agradável e o grupo saudável.
              </p>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Ratos Twister naturalmente cheiram mal?</h3>
              <p>
                Não. Eles são animais muito limpos. Odor forte geralmente está relacionado ao substrato,
                à limpeza, à ventilação, ao espaço ou a algum problema de saúde.
              </p>

              <h3>Qual é a frequência mínima de limpeza?</h3>
              <p>
                Faça limpeza parcial diariamente, limpeza completa 1–2 vezes por semana e limpeza
                profunda a cada 2–4 semanas, ajustando a rotina ao grupo e à gaiola.
              </p>

              <h3>Posso usar perfume ou desodorante para disfarçar o cheiro?</h3>
              <p>
                Não. Esses produtos podem irritar o sistema respiratório dos ratos e apenas mascaram
                o odor. Prefira identificar a causa e usar produtos seguros, como vinagre branco.
              </p>

              <h3>Quando o odor exige uma consulta veterinária?</h3>
              <p>
                Procure um veterinário de exóticos se houver odor persistente ou anormal, cheiro de
                peixe ou podre, dificuldade para urinar ou sangue na urina, mesmo após a limpeza.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo1
