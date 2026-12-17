import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Enriquecimento.css'

const toc = [
  { id: 'layout-gaiola', label: 'Layout da gaiola' },
  { id: 'brinquedos-comerciais', label: 'Brinquedos comerciais' },
  { id: 'diy', label: 'Brinquedos DIY' },
  { id: 'foraging', label: 'Foraging' },
  { id: 'rotacao', label: 'Rotação de brinquedos' },
  { id: 'sensorial', label: 'Estímulo sensorial' },
  { id: 'fora-da-gaiola', label: 'Tempo fora da gaiola' },
]

const Enriquecimento = () => {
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
    <div className="page-enriquecimento">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Guia 04 · Bem-estar</p>
          <h1>Enriquecimento ambiental</h1>
          <p className="g-lede">
            Um ambiente estimulante convida seus ratos a escalar, cavar, procurar comida e
            explorar. Combine uma gaiola bem distribuída, brinquedos seguros e novidades
            frequentes para exercitar corpo e mente todos os dias.
          </p>
          <div className="g-meta">
            <span>DIY</span>
            <span>foraging</span>
            <span>rotação semanal</span>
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
            <section className="g-section" id="layout-gaiola">
              <span className="g-label">01 — Espaço</span>
              <h2>Layout da gaiola</h2>
              <p className="g-intro">
                Múltiplos níveis, esconderijos e áreas de atividade estimulam comportamentos
                naturais e previnem o tédio. O melhor layout oferece rotas variadas sem abrir
                mão de lugares tranquilos para descansar.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Redes e plataformas</h4>
                    <p>
                      Criam níveis intermediários e áreas de descanso para ratos que adoram
                      escalar e se pendurar. Use redes de algodão ou corda de sisal em diferentes
                      alturas, lave regularmente e substitua quando começarem a desfiar.
                    </p>
                  </div>
                  <span className="meta">algodão · sisal</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Tocas e esconderijos</h4>
                    <p>
                      Ofereça casinhas de plástico, madeira ou tecido, iglus e túneis em tamanhos
                      e formatos variados. Múltiplas tocas permitem que cada rato tenha seu espaço;
                      use apenas materiais seguros e não tóxicos e lave tudo regularmente.
                    </p>
                  </div>
                  <span className="meta">várias tocas</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Cordas e escadas</h4>
                    <p>
                      Cordas de sisal ou algodão conectam níveis e oferecem exercício. Crie rotas
                      alternativas e use nós para facilitar a escalada; escadas de madeira ou
                      plástico também são seguras. Monitore o desgaste de todos os acessórios.
                    </p>
                  </div>
                  <span className="meta">rotas alternativas</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Brinquedos suspensos</h4>
                    <p>
                      Peças que balançam ou ficam penduradas estimulam exploração e brincadeira.
                      Varie entre brinquedos de madeira, bolas de vime com petiscos e modelos
                      interativos, rotacionando-os regularmente.
                    </p>
                  </div>
                  <span className="meta">madeira · vime</span>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Onde encontrar</span>
                <p>
                  Pet shops e lojas online vendem esses acessórios, e muitos podem ser feitos em
                  casa. Para distribuí-los em um espaço adequado, consulte também o guia de{' '}
                  <Link to="/habitacao">habitação</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="brinquedos-comerciais">
              <span className="g-label">02 — Compras</span>
              <h2>Brinquedos comerciais</h2>
              <p className="g-intro">
                Brinquedos prontos podem complementar o ambiente com desafios mentais, superfícies
                para roer e oportunidades de exercício e busca por comida.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Interativos</h4>
                  <p>
                    Bolas de forragem, quebra-cabeças de comida, brinquedos de labirinto e de
                    destreza desafiam mentalmente os ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Madeira</h4>
                  <p>
                    Blocos, escadas, pontes e casinhas de madeira são opções seguras para roer e
                    escalar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Exercício</h4>
                  <p>
                    Rodas de exercício grandes, bolas de exercício, túneis flexíveis e escaladores
                    promovem atividade física.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Forragem</h4>
                  <p>
                    Brinquedos de forragem, cestos de vime, modelos com compartimentos e peças de
                    papelão escondem comida e estimulam a busca.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="diy">
              <span className="g-label">03 — Faça você mesmo</span>
              <h2>Brinquedos DIY</h2>
              <p className="g-intro">
                Criar brinquedos é econômico, divertido e permite adaptar cada desafio ao seu
                grupo. Estes projetos usam materiais simples e podem ser renovados sempre que
                necessário.
              </p>

              <h3>Rolo de papel higiênico</h3>
              <p><strong>Materiais:</strong> rolo de papel higiênico vazio.</p>
              <ol className="g-steps">
                <li><div><p>Encha o rolo com ração ou petiscos.</p></div></li>
                <li><div><p>Feche as extremidades dobrando-as.</p></div></li>
                <li><div><p>Coloque na gaiola e deixe os ratos descobrirem.</p></div></li>
              </ol>
              <div className="g-note good">
                <span className="g-note-label">Variação</span>
                <p>Faça furos no rolo para dificultar o acesso ao conteúdo.</p>
              </div>

              <h3>Caixa de papelão com túneis</h3>
              <p><strong>Materiais:</strong> caixa de papelão e tesoura.</p>
              <ol className="g-steps">
                <li><div><p>Faça vários buracos na caixa.</p></div></li>
                <li><div><p>Crie túneis conectando os buracos.</p></div></li>
                <li><div><p>Coloque petiscos dentro.</p></div></li>
                <li><div><p>Substitua a caixa quando ficar suja: ela é descartável.</p></div></li>
              </ol>

              <h3>Corda de nós</h3>
              <p><strong>Materiais:</strong> corda de algodão ou sisal.</p>
              <ol className="g-steps">
                <li><div><p>Corte pedaços de corda de 30–50 cm.</p></div></li>
                <li><div><p>Faça nós espaçados ao longo da corda.</p></div></li>
                <li><div><p>Pendure na gaiola ou use para conectar níveis.</p></div></li>
              </ol>
              <div className="g-note good">
                <span className="g-note-label">Uso</span>
                <p>A corda serve para escalada, exercício e conexão entre níveis.</p>
              </div>

              <h3>Caixa surpresa</h3>
              <p><strong>Materiais:</strong> caixa pequena e papel de presente.</p>
              <ol className="g-steps">
                <li><div><p>Envolva a caixa com papel, deixando algumas aberturas.</p></div></li>
                <li><div><p>Coloque petiscos dentro.</p></div></li>
                <li><div><p>Deixe os ratos desembrulharem a caixa para encontrar a comida.</p></div></li>
              </ol>

              <h3>Cesto de forragem</h3>
              <p><strong>Materiais:</strong> cesto de vime pequeno e feno ou papel picado.</p>
              <ol className="g-steps">
                <li><div><p>Encha o cesto com feno ou papel picado.</p></div></li>
                <li><div><p>Esconda ração e petiscos dentro.</p></div></li>
                <li><div><p>Deixe os ratos cavarem até encontrar a comida.</p></div></li>
              </ol>

              <h3>Casinha de papelão</h3>
              <p><strong>Materiais:</strong> caixa de papelão, tesoura e fita adesiva.</p>
              <ol className="g-steps">
                <li><div><p>Corte a caixa no formato desejado.</p></div></li>
                <li><div><p>Faça uma entrada e janelas.</p></div></li>
                <li><div><p>Use fita adesiva para reforçar, sem cola.</p></div></li>
                <li><div><p>Substitua a casinha quando ficar suja.</p></div></li>
              </ol>

              <div className="g-note warn">
                <span className="g-note-label">Segurança em brinquedos DIY</span>
                <ul className="g-cons">
                  <li>Use apenas materiais não tóxicos.</li>
                  <li>Evite colas, tintas e produtos químicos.</li>
                  <li>Remova os brinquedos quando começarem a se desfazer.</li>
                  <li>Monitore para que não haja partes pequenas que possam ser engolidas.</li>
                  <li>Substitua peças de papelão quando ficarem sujas ou úmidas.</li>
                </ul>
              </div>
            </section>

            <section className="g-section" id="foraging">
              <span className="g-label">04 — Comportamento natural</span>
              <h2>Foraging: caça à comida</h2>
              <p className="g-intro">
                Em vez de encontrar toda a comida no pote, os ratos precisam procurá-la. Essa
                prática estimula o comportamento natural, previne o tédio e promove atividade
                física e mental.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Espalhar ração</h4>
                    <p>
                      Distribua pequenas quantidades por diferentes níveis em vez de usar somente
                      o pote. Os ratos terão que procurar e coletar; varie os locais diariamente e
                      combine com outros métodos.
                    </p>
                  </div>
                  <span className="meta">fácil · diário</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Brinquedos de foraging</h4>
                    <p>
                      Esconda comida em bolas de forragem, quebra-cabeças de comida, brinquedos
                      interativos e labirintos.
                    </p>
                  </div>
                  <span className="meta">fácil · interativo</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Esconder petiscos</h4>
                    <p>
                      Espalhe pequenos pedaços seguros de frutas ou vegetais por tocas, redes e
                      plataformas. Varie os tipos de petisco e monitore para evitar acúmulo.
                    </p>
                  </div>
                  <span className="meta">fácil · porções pequenas</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Caixas de papelão</h4>
                    <p>
                      Coloque comida variada em caixas pequenas e limpas e faça buracos para
                      dificultar o acesso. Os ratos terão que abrir a embalagem; substitua-a
                      quando ficar suja.
                    </p>
                  </div>
                  <span className="meta">médio · descartável</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Cestos de forragem</h4>
                    <p>
                      Encha cestos pequenos de vime ou papelão com feno ou papel picado e esconda
                      ração e petiscos para que os ratos cavem. Substitua regularmente.
                    </p>
                  </div>
                  <span className="meta">médio · cavar</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Rolos e túneis</h4>
                    <p>
                      Use rolos de papel higiênico ou túneis de papelão com comida dentro. Feche os
                      rolos, faça furos ou crie túneis com múltiplas entradas e combine com outros
                      métodos.
                    </p>
                  </div>
                  <span className="meta">médio · explorar</span>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Variedade diária</span>
                <p>
                  Combine métodos e alterne os desafios todos os dias para evitar que os ratos se
                  acostumem. Para escolher alimentos e petiscos adequados, consulte o guia de{' '}
                  <Link to="/alimentacao">alimentação</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="rotacao">
              <span className="g-label">05 — Rotina</span>
              <h2>Rotação de brinquedos</h2>
              <p className="g-intro">
                Alternar os estímulos mantém o ambiente interessante e evita que os ratos se
                acostumem sempre aos mesmos brinquedos.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Frequência de rotação</h4>
                    <p>Troque alguns brinquedos para renovar o interesse pelo ambiente.</p>
                  </div>
                  <span className="meta">a cada 1–2 semanas</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Estoque de brinquedos</h4>
                    <p>Mantenha opções guardadas para rotacionar sem precisar comprar sempre.</p>
                  </div>
                  <span className="meta">estoque rotativo</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza</h4>
                    <p>Lave e desinfete os brinquedos antes de recolocá-los na gaiola.</p>
                  </div>
                  <span className="meta">antes de recolocar</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Observação</h4>
                    <p>Perceba quais brinquedos seus ratos mais gostam e mantenha-os por mais tempo.</p>
                  </div>
                  <span className="meta">observe sempre</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="sensorial">
              <span className="g-label">06 — Sentidos</span>
              <h2>Estímulo sensorial</h2>
              <p className="g-intro">
                Além dos brinquedos físicos, cheiros, sons, imagens e texturas podem tornar o
                ambiente mais rico e variado.
              </p>

              <h3>Olfato</h3>
              <p className="g-intro">
                Varie os cheiros da gaiola com ervas seguras, alimentos, substratos e diferentes
                tipos de madeira.
              </p>
              <div className="g-chips">
                <span className="g-chip">camomila seca</span>
                <span className="g-chip">hortelã seca</span>
                <span className="g-chip">alimentos com cheiros diferentes</span>
                <span className="g-chip">substratos perfumados</span>
                <span className="g-chip">diferentes madeiras</span>
              </div>

              <h3>Tato</h3>
              <p className="g-intro">
                Diferentes texturas e materiais estimulam o tato durante o descanso e a exploração.
              </p>
              <div className="g-chips">
                <span className="g-chip">tecidos variados</span>
                <span className="g-chip">diferentes substratos</span>
                <span className="g-chip">materiais naturais</span>
              </div>

              <h3>Som e visão</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Estímulos sonoros</h4>
                  <p>
                    Música suave e sons da natureza podem ser relaxantes. Experimente música
                    clássica, sons da natureza ou ruído branco suave.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Estímulos visuais</h4>
                  <p>
                    Varie a iluminação e os elementos visuais com luz natural, objetos coloridos e
                    espelhos seguros.
                  </p>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Introdução gradual</span>
                <p>
                  Apresente estímulos suaves, um de cada vez, e observe a resposta do grupo. Eles
                  complementam — não substituem — exploração, foraging e tempo fora da gaiola.
                </p>
              </div>
            </section>

            <section className="g-section" id="fora-da-gaiola">
              <span className="g-label">07 — Convívio e exercício</span>
              <h2>Tempo fora da gaiola</h2>
              <p className="g-intro">
                Saídas regulares são essenciais para enriquecimento e socialização. Crie uma área
                segura e supervisionada para explorar e se exercitar; elas complementam a vida em
                grupo apresentada em <Link to="/basico">O Básico</Link>.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Interação social</h4>
                  <p>
                    Fortaleça o vínculo fora da gaiola com brincadeiras guiadas, treinamento com
                    petiscos, carinho e exploração conjunta.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Treinamento</h4>
                  <p>
                    Ratos são inteligentes e podem aprender truques e comandos: vir quando
                    chamados, ficar em pé, atravessar túneis e buscar objetos.
                  </p>
                </div>
              </div>

              <h3>Checklist da área de exercício</h3>
              <ul className="g-pros">
                <li>Use um playpen ou uma área cercada e segura.</li>
                <li>Ofereça brinquedos e esconderijos durante a exploração.</li>
              </ul>
              <ul className="g-cons">
                <li>Não deixe objetos perigosos ao alcance dos ratos.</li>
                <li>Não deixe a sessão sem supervisão.</li>
              </ul>

              <div className="g-note info">
                <span className="g-note-label">Frequência</span>
                <p>
                  Permita pelo menos 1 hora fora da gaiola por dia, idealmente dividida em 2–3
                  sessões. Supervisione sempre para garantir a segurança.
                </p>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Enriquecimento
