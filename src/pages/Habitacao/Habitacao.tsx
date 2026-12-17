import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Habitacao.css'

const toc = [
  { id: 'calculo-espaco', label: 'Cálculo de espaço' },
  { id: 'gaiola-aquario', label: 'Gaiola vs. aquário' },
  { id: 'tipos-gaiola', label: 'Tipos de gaiola' },
  { id: 'substratos', label: 'Substratos' },
  { id: 'limpeza', label: 'Limpeza e manutenção' },
  { id: 'acessorios', label: 'Acessórios essenciais' },
  { id: 'montagem', label: 'Montagem passo a passo' },
  { id: 'problemas', label: 'Problemas comuns' },
  { id: 'custos', label: 'Custos' },
  { id: 'localizacao', label: 'Localização da gaiola' },
]

const Habitacao = () => {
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
    <div className="page-habitacao">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Guia 02 · Habitação</p>
          <h1>Habitação: a gaiola ideal</h1>
          <p className="g-lede">
            Como calcular o espaço, escolher uma gaiola ventilada, montar cada nível e
            manter o ambiente seguro, confortável e limpo para o seu grupo de ratos.
          </p>
          <div className="g-meta">
            <span>0,5 m³ por rato</span>
            <span>Grupo mínimo: 2 ratos</span>
            <span>Substrato sem poeira</span>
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
            <section className="g-section" id="calculo-espaco">
              <span className="g-label">01 — Cálculo de espaço</span>
              <h2>Quanto espaço os ratos precisam?</h2>
              <p className="g-intro">
                O espaço mínimo é calculado pelo <strong>volume</strong> da gaiola, não apenas
                pela área do piso. Ratos são escaladores e precisam aproveitar também a altura.
              </p>

              <div className="g-note info">
                <span className="g-note-label">Fórmula de cálculo</span>
                <p><strong>Volume mínimo por rato:</strong> 0,5 m³ (500 litros).</p>
                <div className="g-chips">
                  <span className="g-chip">Altura × largura × profundidade = volume total</span>
                  <span className="g-chip">100 cm × 50 cm × 80 cm = 0,4 m³</span>
                </div>
                <p>
                  <strong>No exemplo acima:</strong> a gaiola seria adequada para 1 rato, mas
                  companhia não é opcional. Como o mínimo são 2 ratos, seriam necessários pelo
                  menos 0,8 m³ de volume segundo esse exemplo.
                </p>
              </div>

              <p className="g-intro">
                Meça a sua gaiola e descubra quantos ratos ela acomoda com a{' '}
                <Link to="/calculadora">calculadora de gaiola</Link>.
              </p>
            </section>

            <section className="g-section" id="gaiola-aquario">
              <span className="g-label">02 — Ventilação e segurança</span>
              <h2>Gaiola vs. aquário</h2>
              <p className="g-intro">
                A circulação de ar muda completamente a qualidade do ambiente. Gaiolas de malha
                permitem escalada e ventilação; aquários e terrários de vidro concentram riscos.
              </p>

              <div className="g-note danger">
                <span className="g-note-label">Proibido: aquários e terrários</span>
                <p>
                  <strong>Nunca use aquários ou terrários de vidro para ratos.</strong> Eles são
                  extremamente perigosos: amônia, umidade e calor podem se acumular e causar
                  doenças respiratórias graves e até fatais.
                </p>
              </div>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Aspecto</th>
                      <th>Gaiola de malha</th>
                      <th>Aquário ou terrário</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ventilação</td>
                      <td>Excelente: o ar circula livremente e o ambiente permanece saudável.</td>
                      <td>Inadequada: a amônia se acumula rapidamente e pode causar intoxicação.</td>
                    </tr>
                    <tr>
                      <td>Umidade</td>
                      <td>Controlada, com ambiente seco e sem acúmulo de umidade.</td>
                      <td>Alta, favorecendo problemas respiratórios graves e infecções.</td>
                    </tr>
                    <tr>
                      <td>Escalada</td>
                      <td>Permite subir, explorar, exercitar-se e expressar o comportamento natural.</td>
                      <td>Não oferece estrutura para usar essa habilidade natural.</td>
                    </tr>
                    <tr>
                      <td>Temperatura</td>
                      <td>Não retém calor excessivo e ajuda a manter a temperatura adequada.</td>
                      <td>O vidro retém calor e pode provocar superaquecimento.</td>
                    </tr>
                    <tr>
                      <td>Saúde respiratória</td>
                      <td>Risco muito menor de doenças e infecções.</td>
                      <td>Risco muito alto de infecções respiratórias fatais.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="tipos-gaiola">
              <span className="g-label">03 — Estrutura</span>
              <h2>Tipos de gaiola</h2>
              <p className="g-intro">
                Cada construção tem vantagens e exigências diferentes. Compare o investimento,
                a manutenção e a segurança antes de escolher.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Melhor para o Brasil</span>
                    <h3>Gaiolas de malha fina</h3>
                    <ul className="g-pros">
                      <li>Ventilação excelente e escalada natural</li>
                      <li>Fáceis de limpar e disponíveis no Brasil</li>
                      <li>Bom custo-benefício</li>
                    </ul>
                    <ul className="g-cons">
                      <li>Verifique o espaçamento da malha</li>
                      <li>A qualidade pode variar entre modelos</li>
                    </ul>
                  </div>
                  <span className="meta">R$ 500 – 1.500</span>
                </div>

                <div className="g-row split">
                  <div>
                    <span className="g-badge">DIY</span>
                    <h3>Gaiolas feitas em casa</h3>
                    <ul className="g-pros">
                      <li>Totalmente personalizáveis e com tamanho sob medida</li>
                      <li>Podem ser mais baratas</li>
                      <li>Permitem criar algo único</li>
                    </ul>
                    <ul className="g-cons">
                      <li>Exigem conhecimento técnico e segurança total</li>
                      <li>Pedem tempo de construção e podem ser trabalhosas</li>
                    </ul>
                  </div>
                  <span className="meta">R$ 300 – 1.000 · materiais</span>
                </div>
              </div>

              <h3>Verticais ou horizontais?</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Recomendado</span>
                    <h4>Gaiolas verticais</h4>
                    <p>
                      Altas e ideais para ratos: aproveitam melhor o espaço, permitem múltiplos
                      níveis e estimulam escalada, exercício e comportamento natural.
                    </p>
                  </div>
                  <span className="meta">mínimo 60–80 cm de altura</span>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Menos ideal</span>
                  <h4>Gaiolas horizontais</h4>
                  <p>
                    Largas e baixas, oferecem menos espaço vertical, limitam a escalada e ocupam
                    mais espaço no chão. Podem ser úteis para ratos idosos ou com limitações,
                    mas prefira modelos verticais sempre que possível.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="substratos">
              <span className="g-label">04 — Substratos</span>
              <h2>Uma cama segura, absorvente e sem poeira</h2>
              <p className="g-intro">
                O substrato absorve urina, controla odores e oferece conforto. A escolha do
                material também protege as vias respiratórias dos ratos.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Material</th>
                      <th>Segurança</th>
                      <th>Absorção e odor</th>
                      <th>Poeira</th>
                      <th>Custo e observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-good">
                      <td>Celulose</td>
                      <td>Recomendada</td>
                      <td>Absorvente</td>
                      <td>Sem poeira</td>
                      <td>
                        Biodegradável, fácil de encontrar no Brasil e com excelente
                        custo-benefício; ideal para iniciantes. Pet shops e lojas online.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Hemp (cânhamo)</td>
                      <td>Recomendado</td>
                      <td>Muito absorvente; excelente controle de odor</td>
                      <td>—</td>
                      <td>
                        Sustentável e considerado um dos melhores substratos; tendência europeia.
                        Importado ou encontrado em lojas especializadas.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Granulado de madeira segura</td>
                      <td>Somente madeiras seguras; evite pinus</td>
                      <td>Absorvente; bom controle de odor</td>
                      <td>—</td>
                      <td>
                        Econômico em grandes quantidades. Encontrado em pet shops e lojas
                        especializadas.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Maravalha de pinus, pinho ou cedro</td>
                      <td>Perigosa e potencialmente fatal: contém fenóis tóxicos</td>
                      <td>—</td>
                      <td>—</td>
                      <td>Causa problemas respiratórios graves. Nunca use madeira de coníferas.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>Serragem fina</td>
                      <td>Perigosa; pode causar infecções respiratórias</td>
                      <td>—</td>
                      <td>Excessiva</td>
                      <td>A poeira provoca problemas respiratórios.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>Jornal</td>
                      <td>Tóxico: a tinta pode ser ingerida e causar problemas de saúde</td>
                      <td>Absorve mal e mantém a umidade</td>
                      <td>—</td>
                      <td>Não utilizar como substrato.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note danger">
                <span className="g-note-label">Madeiras de coníferas</span>
                <p>
                  <strong>Nunca use maravalha de pinus, pinho, cedro ou outras coníferas.</strong>
                  {' '}Os fenóis tóxicos podem provocar doenças respiratórias graves e ser fatais.
                </p>
              </div>
            </section>

            <section className="g-section" id="limpeza">
              <span className="g-label">05 — Limpeza e manutenção</span>
              <h2>Uma rotina que previne odores e doenças</h2>
              <p className="g-intro">
                Pequenas intervenções diárias e limpezas completas regulares mantêm a gaiola
                saudável sem deixar sujeira e umidade se acumularem.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h3>Rotina diária</h3>
                    <p>
                      Remova restos de comida, troque a água dos bebedouros, verifique fezes em
                      excesso e limpe áreas molhadas.
                    </p>
                  </div>
                  <span className="meta">todos os dias · 5–10 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h3>Limpeza semanal</h3>
                    <p>
                      Troque todo o substrato, lave potes de comida e água, limpe brinquedos e
                      acessórios e verifique o estado da gaiola.
                    </p>
                  </div>
                  <span className="meta">1× por semana · 30–45 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h3>Limpeza mensal</h3>
                    <p>
                      Desmonte e lave toda a gaiola, desinfete com produto seguro, verifique e
                      repare danos e reorganize o layout.
                    </p>
                  </div>
                  <span className="meta">1× por mês · 1–2 h</span>
                </div>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Produtos seguros</span>
                <p>
                  Use apenas produtos seguros para animais: <strong>vinagre branco diluído</strong>
                  {' '}(1 parte de vinagre para 3 partes de água), água com sabão neutro ou produtos
                  específicos para pets.
                </p>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Produtos proibidos</span>
                <p>
                  Evite amônia, cloro e fragrâncias fortes. Eles não são seguros para a limpeza
                  do ambiente dos ratos.
                </p>
              </div>

              <p className="g-intro">
                Veja o detalhamento em <Link to="/artigos/limpar-gaiola">como limpar a gaiola</Link>
                {' '}e entenda como controlar o odor no artigo <Link to="/artigos/cheira-mal">por que a gaiola cheira mal?</Link>
              </p>
            </section>

            <section className="g-section" id="acessorios">
              <span className="g-label">06 — Acessórios essenciais</span>
              <h2>O que colocar na gaiola</h2>
              <p className="g-intro">
                Além da estrutura e do substrato, os acessórios garantem acesso a recursos,
                abrigo, exercício e conforto para todos os ratos.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Essencial</span>
                    <h3>Bebedouros de bilha</h3>
                    <p>
                      <strong>Quantidade:</strong> mínimo de 1 por rato, ideal de 2 por rato.
                      Prefira bico de aço inoxidável, fixe na altura adequada e limpe e troque a
                      água diariamente.
                    </p>
                  </div>
                  <span className="meta">R$ 15 – 40 cada</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Essencial</span>
                    <h3>Potes de comida</h3>
                    <p>
                      Use 1–2 potes para o grupo, de cerâmica pesada ou aço inoxidável, com tamanho
                      suficiente para a ração diária. O peso evita que sejam virados.
                    </p>
                  </div>
                  <span className="meta">R$ 10 – 30 cada</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Essencial</span>
                    <h3>Tocas e esconderijos</h3>
                    <p>
                      Ofereça no mínimo 1 por rato, idealmente 2 por rato, em plástico, madeira ou
                      tecido. Ratos precisam de lugares seguros, e múltiplas tocas reduzem conflitos.
                    </p>
                  </div>
                  <span className="meta">R$ 20 – 80 cada</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge warn">Importante</span>
                    <h3>Plataformas e níveis</h3>
                    <p>
                      Criam múltiplos níveis e aumentam o espaço utilizável. Use madeira segura,
                      plástico ou metal e conecte os níveis com rampas ou escadas.
                    </p>
                  </div>
                  <span className="meta">R$ 30 – 100</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge warn">Importante</span>
                    <h3>Redes e cordas</h3>
                    <p>
                      Cordas de algodão ou sisal criam áreas de escalada e descanso, oferecendo
                      exercício e enriquecimento. Troque-as quando estiverem desgastadas.
                    </p>
                  </div>
                  <span className="meta">R$ 15 – 50</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge">Opcional</span>
                    <h3>Brinquedos e enriquecimento</h3>
                    <p>
                      Rodas, túneis e brinquedos de madeira previnem tédio e comportamentos
                      destrutivos. Troque os brinquedos regularmente; muitos podem ser feitos em casa.
                    </p>
                  </div>
                  <span className="meta">R$ 10 – 80</span>
                </div>
              </div>

              <p className="g-intro">
                Aprofunde os cuidados com <Link to="/alimentacao">alimentação</Link> e descubra
                mais ideias no guia de <Link to="/enriquecimento">enriquecimento ambiental</Link>.
              </p>
            </section>

            <section className="g-section" id="montagem">
              <span className="g-label">07 — Montagem passo a passo</span>
              <h2>Organize espaço, recursos e rotas de fuga</h2>
              <p className="g-intro">
                A organização é tão importante quanto o tamanho: uma boa montagem amplia o espaço
                útil e melhora a segurança e o enriquecimento sem transformar a gaiola em um labirinto.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h3>Distribua os níveis</h3>
                    <p>
                      Crie pelo menos 2–3 níveis com plataformas e conecte-os com rampas, escadas
                      ou redes. Isso aumenta significativamente o espaço utilizável — em até 200%.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Defina zonas funcionais</h3>
                    <p>
                      Separe alimentação (potes), descanso (tocas), exercício (redes e brinquedos)
                      e higiene (um canto com substrato mais profundo). A organização melhora o
                      bem-estar.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Ofereça múltiplas tocas</h3>
                    <p>
                      Coloque pelo menos uma toca por rato em diferentes níveis, variando tamanhos
                      e materiais. Cada animal terá seu espaço, o que reduz conflitos e estresse.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Crie rotas de fuga</h3>
                    <p>
                      Mantenha múltiplos caminhos entre os níveis. Se um rato for perseguido, ele
                      precisará de alternativas para escapar; isso previne bullying, estresse e agressão.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Reserve espaço para exercício</h3>
                    <p>
                      Deixe áreas abertas para corrida e brincadeiras. Não encha completamente a
                      gaiola: os ratos precisam se mover livremente.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Confira a segurança</h3>
                    <p>
                      Fixe bem todos os acessórios e mantenha as plataformas estáveis. Redes não
                      devem ter buracos grandes, nem brinquedos partes soltas que possam ser engolidas.
                      Assim você previne acidentes e ferimentos.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section className="g-section" id="problemas">
              <span className="g-label">08 — Problemas comuns</span>
              <h2>Diagnóstico e soluções</h2>
              <p className="g-intro">
                Odor, fugas e conflitos geralmente apontam para ajustes de manutenção, espaço ou
                distribuição de recursos. Comece pela causa mais direta e observe o grupo.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Odor forte</h3>
                  <p>
                    Aumente a frequência de limpeza; use substrato mais absorvente, como hemp ou
                    celulose; procure áreas molhadas não limpas; melhore a ventilação e verifique
                    a saúde dos ratos, pois o odor também pode indicar doença. Leia mais em{' '}
                    <Link to="/artigos/cheira-mal">por que a gaiola cheira mal?</Link>
                  </p>
                </div>
                <div className="g-row">
                  <h3>Gaiola muito pequena</h3>
                  <p>
                    Recalcule o volume necessário (0,5 m³ por rato), considere conectar múltiplas
                    gaiolas, use plataformas para criar níveis e remova acessórios desnecessários.
                    Planeje a troca por uma gaiola maior.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Ratos escapando</h3>
                  <p>
                    Verifique se a malha tem espaçamento máximo de 1 cm e inspecione regularmente
                    danos, buracos e aberturas. Confirme o fechamento de todas as portas e use
                    travas de segurança se necessário.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Substrato espalhado</h3>
                  <p>
                    Use bandejas profundas, com no mínimo 10 cm de altura, e considere guarda-pó
                    ou tela ao redor da gaiola. Coloque-a em uma área fácil de limpar, experimente
                    substrato mais pesado, como granulado de madeira segura, e reduza a quantidade
                    se necessário.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Conflitos entre ratos</h3>
                  <p>
                    Aumente o número de tocas, potes e bebedouros, garanta múltiplas rotas de fuga
                    e verifique se a gaiola não está superlotada. Adicione níveis e espaços e
                    considere separar os ratos temporariamente, se necessário.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="custos">
              <span className="g-label">09 — Custos</span>
              <h2>Investimento inicial e manutenção mensal</h2>
              <p className="g-intro">
                Planeje a estrutura completa antes de adquirir os ratos. As faixas abaixo incluem
                a gaiola, os recursos do grupo e os itens de reposição.
              </p>

              <h3>Investimento inicial</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Item</th><th>Faixa de custo</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Gaiola adequada para 2–4 ratos</td><td className="num">R$ 500 – 1.800</td></tr>
                    <tr><td>Bebedouros de bilha (2–4 unidades)</td><td className="num">R$ 50 – 150</td></tr>
                    <tr><td>Potes de comida pesados (2 unidades)</td><td className="num">R$ 40 – 120</td></tr>
                    <tr><td>Tocas e esconderijos (3–4 unidades)</td><td className="num">R$ 80 – 300</td></tr>
                    <tr><td>Plataformas e níveis</td><td className="num">R$ 80 – 250</td></tr>
                    <tr><td>Redes e cordas</td><td className="num">R$ 50 – 150</td></tr>
                    <tr><td>Brinquedos e enriquecimento inicial</td><td className="num">R$ 80 – 200</td></tr>
                    <tr><td>Substrato inicial (volume grande)</td><td className="num">R$ 100 – 250</td></tr>
                    <tr><td>Produtos de limpeza seguros</td><td className="num">R$ 30 – 80</td></tr>
                    <tr className="total"><td>Total inicial</td><td className="num">R$ 1.010 – 3.300</td></tr>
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
                    <tr><td>Reposição mensal de substrato</td><td className="num">R$ 60 – 180</td></tr>
                    <tr><td>Reposição de acessórios desgastados</td><td className="num">R$ 30 – 80</td></tr>
                    <tr><td>Produtos de limpeza seguros</td><td className="num">R$ 20 – 50</td></tr>
                    <tr><td>Brinquedos e enriquecimento novos</td><td className="num">R$ 30 – 80</td></tr>
                    <tr className="total"><td>Total mensal</td><td className="num">R$ 140 – 390</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Como economizar com DIY</span>
                <p>
                  Faça acessórios em casa com materiais seguros, como papelão, cordas de algodão
                  e madeira não tratada. Isso reduz significativamente os custos iniciais e mensais.
                </p>
                <div className="g-chips">
                  <span className="g-chip">Brinquedos de papelão</span>
                  <span className="g-chip">Redes de corda</span>
                  <span className="g-chip">Tocas de caixa</span>
                  <span className="g-chip">Plataformas de madeira</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="localizacao">
              <span className="g-label">10 — Localização da gaiola</span>
              <h2>Perto da rotina, longe de riscos</h2>
              <p className="g-intro">
                O lugar da gaiola influencia temperatura, qualidade do ar, descanso e interação.
                Escolha uma superfície segura em um ambiente social e estável.
              </p>

              <h3>Locais e condições ideais</h3>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Altura média</h4>
                  <p>Na altura dos olhos ou um pouco acima, para facilitar interação e observação.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Área social</h4>
                  <p>Sala ou escritório onde a família passa tempo: ratos gostam de estar perto das pessoas.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Ventilação adequada</h4>
                  <p>Ambiente bem ventilado e com ar fresco, mas sem correntes de ar diretas.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Luz natural indireta</h4>
                  <p>Acesso à luz do dia, sem sol direto, para manter o ciclo circadiano natural.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Temperatura entre 18 °C e 24 °C</h4>
                  <p>Longe do ar direto de aquecedores e aparelhos de ar-condicionado.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h4>Superfície estável</h4>
                  <p>Sem vibrações e em local seguro, onde a gaiola não possa cair nem ser derrubada.</p>
                </div>
              </div>

              <h3>Locais a evitar</h3>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Chão</h4>
                  <p>Baixo demais e exposto a correntes de ar, poeira e umidade.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Garagem</h4>
                  <p>Fumos, produtos químicos, temperatura instável e risco de acidentes.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Cozinha</h4>
                  <p>Fumos de cozimento, produtos de limpeza e risco de contaminação.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Quarto</h4>
                  <p>O ruído noturno pode incomodar: ratos são crepusculares e ficam ativos à noite.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Varanda</h4>
                  <p>Sol, chuva e mudanças bruscas de temperatura trazem risco de superaquecimento.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Perto de janelas</h4>
                  <p>Correntes de ar diretas e mudanças bruscas de temperatura.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Habitacao
