import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'animais-de-colonia', label: 'Ratos são animais de colônia' },
  { id: 'consequencias', label: 'Consequências da solidão' },
  { id: 'vida-em-grupo', label: 'O que fazem juntos' },
  { id: 'quantos-ratos', label: 'Quantos ratos ter?' },
  { id: 'companhia-humana', label: 'A companhia humana basta?' },
  { id: 'alternativas', label: 'Se não puder ter mais de um' },
  { id: 'sinais-solidao', label: 'Sinais de sofrimento' },
  { id: 'estudos', label: 'Estudos científicos' },
  { id: 'introducao', label: 'Como introduzir um segundo rato' },
  { id: 'mitos', label: 'Mitos comuns' },
  { id: 'conclusao', label: 'Conclusão' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo2 = () => {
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
          <p className="g-kicker">Artigo · Comportamento</p>
          <h1>Por que não posso ter apenas um rato Twister?</h1>
          <p className="g-lede">
            Nunca ter apenas um rato é a regra de ouro da criação de Twisters. Entenda a ciência
            e o comportamento que tornam a companhia da mesma espécie indispensável ao bem-estar.
          </p>
          <div className="g-meta">
            <span>Publicado em: 28/12/2025</span>
            <span>Leitura: 7 min</span>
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
            <section className="g-section" id="animais-de-colonia">
              <span className="g-label">01 — Regra de ouro</span>
              <h2>Ratos são animais de colônia</h2>
              <p className="g-intro">
                Ratos evoluíram para viver em grupos. Na natureza, formam colônias complexas com
                hierarquias sociais, comunicação constante e comportamentos cooperativos; quando
                isolados, sofrem profundamente.
              </p>

              <div className="g-note danger">
                <span className="g-note-label">Importante</span>
                <p>
                  Ter apenas um rato é considerado maus-tratos em muitos países e pode causar
                  sofrimento grave. Não é uma recomendação opcional: é uma necessidade absoluta
                  para o bem-estar.
                </p>
              </div>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h3>Estrutura social</h3>
                    <p>
                      Ratos selvagens vivem em colônias com hierarquias complexas, divisão de tarefas
                      e cooperação para a sobrevivência.
                    </p>
                  </div>
                  <span className="meta">10–200 indivíduos</span>
                </div>
                <div className="g-row">
                  <h3>Comunicação constante</h3>
                  <p>
                    Eles se comunicam 24 horas por dia por ultrassons, cheiros, toques e comportamentos.
                    Um rato solitário não tem ninguém com quem se comunicar dessa forma.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Cooperação</h3>
                  <p>
                    Ratos trabalham juntos para encontrar comida, cuidar dos filhotes, aquecer-se e
                    proteger-se. O isolamento remove essas necessidades básicas.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="consequencias">
              <span className="g-label">02 — Isolamento</span>
              <h2>Consequências da solidão</h2>
              <p className="g-intro">
                A solidão não é apenas tristeza: é um sofrimento profundo que afeta o rato física
                e mentalmente.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Saúde mental</span>
                  <h3>Depressão e ansiedade</h3>
                  <p>Ratos solitários desenvolvem comportamentos semelhantes à depressão humana:</p>
                  <ul className="g-cons">
                    <li>Perda de interesse em atividades e comportamento apático</li>
                    <li>Redução de apetite</li>
                    <li>Alterações no sono</li>
                    <li>Isolamento social, mesmo quando você tenta interagir</li>
                    <li>Redução de exploração e curiosidade</li>
                  </ul>
                  <p>
                    <strong>Estudos científicos:</strong> pesquisas mostram níveis elevados de cortisol
                    e alterações neurológicas semelhantes às da depressão humana em ratos solitários.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Comportamento</span>
                  <h3>Comportamentos destrutivos</h3>
                  <ul className="g-cons">
                    <li><strong>Roer excessivo:</strong> barras da gaiola roídas obsessivamente podem causar ferimentos nas patas e nos dentes</li>
                    <li><strong>Automutilação:</strong> em casos extremos, o rato pode morder-se até causar feridas graves</li>
                    <li><strong>Agressividade:</strong> pode surgir contra humanos ou outros animais</li>
                    <li><strong>Hiperatividade:</strong> movimentos repetitivos e sem propósito</li>
                    <li><strong>Destruição de objetos:</strong> itens da gaiola destruídos por frustração</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Saúde física</span>
                  <h3>Problemas de saúde física</h3>
                  <p>O estresse crônico enfraquece o sistema imunológico e causa problemas físicos:</p>
                  <ul className="g-cons">
                    <li>Doenças respiratórias mais frequentes e infecções recorrentes</li>
                    <li>Tumores, cujo risco aumenta significativamente com o estresse crônico</li>
                    <li>Problemas digestivos</li>
                    <li>Queda de pelos, ou alopecia por estresse</li>
                    <li>Ganho ou perda de peso anormal</li>
                  </ul>
                  <p>
                    O estresse crônico é um dos principais fatores de risco para doenças em ratos,
                    e a solidão é uma de suas maiores fontes.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Longevidade</span>
                  <h3>Expectativa de vida reduzida</h3>
                  <p>
                    Estudos mostram que ratos solitários tendem a viver significativamente menos que
                    ratos em grupos, mesmo com cuidados veterinários adequados.
                  </p>
                  <ul className="g-cons">
                    <li><strong>Redução média de 30%</strong> na expectativa de vida</li>
                    <li><strong>Duas vezes mais risco</strong> de doenças graves</li>
                  </ul>
                  <p>
                    Estudos comparativos indicam que ratos em grupos vivem, em média, 30% mais e têm
                    melhor qualidade de vida.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="vida-em-grupo">
              <span className="g-label">03 — Vida social</span>
              <h2>O que os ratos fazem juntos?</h2>
              <p className="g-intro">
                Ratos em grupos desenvolvem comportamentos sociais complexos e essenciais que a
                interação humana não consegue replicar.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Grooming mútuo</h3>
                  <p>
                    Ratos passam horas limpando e acariciando uns aos outros. Esse comportamento
                    fortalece vínculos, reduz estresse, mantém a higiene e funciona como comunicação.
                    É específico da espécie: humanos não podem substituí-lo.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Brincadeiras</h3>
                  <p>
                    Eles correm e perseguem uns aos outros, brincam de lutar (wrestling), exploram
                    juntos e compartilham brinquedos. Essas brincadeiras reduzem estresse e promovem
                    bem-estar mental de formas que humanos não conseguem replicar.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Dormir juntos</h3>
                  <p>
                    Ratos formam pilhas ou cuddles para se aquecer, sentir segurança, manter contato
                    físico constante e reduzir ansiedade. Ratos solitários têm padrões de sono
                    alterados e dormem menos profundamente.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Comunicação ultrassônica</h3>
                  <p>
                    Os ultrassons inaudíveis para humanos incluem chamados de felicidade a 50 kHz,
                    chamados de alarme a 22 kHz e vocalizações sociais complexas durante brincadeiras.
                    Ratos solitários emitem menos chamados de felicidade e mais de angústia.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Hierarquia social</h3>
                  <p>
                    Relações de dominância e submissão, alianças, amizades, resolução de conflitos e
                    cooperação em tarefas formam uma estrutura essencial ao bem-estar mental.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Alimentação social</h3>
                  <p>
                    Ratos comem melhor em grupo: compartilham descobertas de comida, comem juntos,
                    aprendem uns com os outros e sentem-se mais seguros para explorar.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="quantos-ratos">
              <span className="g-label">04 — Tamanho do grupo</span>
              <h2>Quantos ratos ter?</h2>
              <p className="g-intro">
                O número ideal equilibra companhia constante, dinâmicas sociais, espaço e recursos
                do tutor.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge warn">Mínimo absoluto</span>
                    <h3>2 ratos</h3>
                    <p>Evita a solidão e permite interação social básica, mas não é o ideal.</p>
                    <ul className="g-pros">
                      <li>Mais acessível financeiramente</li>
                      <li>Requer menos espaço</li>
                    </ul>
                    <ul className="g-cons">
                      <li>Se um morrer, o outro fica sozinho</li>
                      <li>Menos dinâmicas sociais e mais dependência entre os dois</li>
                    </ul>
                  </div>
                  <span className="meta">Mínimo</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Recomendado</span>
                    <h3>3–4 ratos</h3>
                    <p>Ideal para bem-estar, dinâmicas sociais e segurança na maioria dos lares.</p>
                    <ul className="g-pros">
                      <li>Se um morrer, os outros ainda têm companhia</li>
                      <li>Dinâmicas sociais mais complexas e grupos mais estáveis</li>
                      <li>Melhor distribuição de atenção</li>
                      <li>Menos estresse individual e melhor qualidade de vida</li>
                    </ul>
                    <p>Não há desvantagens significativas quando existe espaço adequado.</p>
                  </div>
                  <span className="meta">Ideal</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Grupo maior</span>
                    <h3>5 ou mais ratos</h3>
                    <p>Funciona bem com espaço adequado e recursos suficientes.</p>
                    <ul className="g-pros">
                      <li>Dinâmicas sociais muito ricas e muito enriquecimento social</li>
                      <li>Máxima estabilidade do grupo</li>
                    </ul>
                    <ul className="g-cons">
                      <li>Exige gaiola muito grande e custos maiores</li>
                      <li>Demandam mais tempo de cuidado</li>
                      <li>Pode ser mais difícil de gerenciar</li>
                    </ul>
                    <p>
                      Use nossa <Link to="/calculadora">Calculadora de Gaiola</Link> para verificar
                      se há espaço suficiente.
                    </p>
                  </div>
                  <span className="meta">5+</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="companhia-humana">
              <span className="g-label">05 — Interação humana</span>
              <h2>E se eu passar muito tempo com meu rato?</h2>
              <p className="g-intro">
                A resposta é clara: <strong>não é suficiente</strong>. Por mais que você ame seu rato
                e passe tempo com ele, há necessidades que somente outro rato pode atender.
              </p>

              <h3>O que humanos não podem fazer</h3>
              <ul className="g-cons">
                <li><strong>Dormir com ele na gaiola:</strong> ele precisa de companhia durante a noite, quando você está dormindo</li>
                <li><strong>Comunicar-se na linguagem dele:</strong> ultrassons e comportamentos específicos não podem ser replicados</li>
                <li><strong>Brincar como outro rato:</strong> perseguições, lutas simuladas e comportamentos da espécie são insubstituíveis</li>
                <li><strong>Estar presente 24 horas por dia:</strong> mesmo trabalhando em casa, você não pode estar sempre disponível</li>
                <li><strong>Fornecer grooming mútuo:</strong> ratos passam horas cuidando uns dos outros de formas que humanos não reproduzem</li>
                <li><strong>Entender todas as necessidades sociais:</strong> a complexidade social dos ratos não é totalmente acessível a humanos</li>
              </ul>

              <h3>O que humanos podem fazer</h3>
              <ul className="g-pros">
                <li>Fornecer alimentação, limpeza e cuidados veterinários</li>
                <li>Interagir e brincar, complementando — nunca substituindo — a interação entre ratos</li>
                <li>Oferecer brinquedos, atividades e exploração como enriquecimento</li>
                <li>Garantir companhia da mesma espécie, a medida mais importante</li>
              </ul>

              <div className="g-note info">
                <span className="g-note-label">Necessidades complementares</span>
                <p>
                  Humanos e ratos são espécies diferentes. Sua interação é valiosa, mas não substitui
                  a necessidade fundamental de companheiros da mesma espécie.
                </p>
              </div>
            </section>

            <section className="g-section" id="alternativas">
              <span className="g-label">06 — Decisão responsável</span>
              <h2>E se eu não puder ter mais de um?</h2>

              <div className="g-note danger">
                <span className="g-note-label">A resposta direta</span>
                <p>
                  Se você realmente não pode ter pelo menos dois ratos por espaço, custo ou outra
                  limitação, <strong>não deve ter ratos</strong>. É melhor não ter nenhum do que manter
                  um rato solitário em sofrimento grave e desnecessário, situação considerada maus-tratos.
                </p>
              </div>

              <h3>Considere outras opções</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Hamsters</h4>
                  <p>
                    Podem viver sozinhos, embora alguns se beneficiem de companhia. São menores e
                    requerem menos espaço.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Porquinhos-da-índia</h4>
                  <p>
                    Também são sociais e requerem pelo menos dois indivíduos, mas têm necessidades
                    diferentes das dos ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Outros pets solitários</h4>
                  <p>Considere espécies que realmente possam viver sozinhas se essa é sua limitação.</p>
                </div>
              </div>

              <h3>Planeje antes de adotar qualquer pet</h3>
              <ul className="g-pros">
                <li>Espaço adequado para o número mínimo</li>
                <li>Recursos financeiros para os cuidados</li>
                <li>Tempo para cuidados adequados</li>
                <li>Compromisso com o bem-estar do animal</li>
              </ul>
              <p>
                Faça nosso <Link to="/quiz">quiz “Você está pronto?”</Link> para avaliar se está
                preparado para ter ratos.
              </p>
            </section>

            <section className="g-section" id="sinais-solidao">
              <span className="g-label">07 — Observação</span>
              <h2>Sinais de que um rato está sofrendo por solidão</h2>
              <p className="g-intro">
                Muitos tutores não percebem esses sinais porque ratos são muito bons em esconder
                sofrimento. Observe comportamento, corpo e expressão emocional.
              </p>

              <h3>Sinais comportamentais</h3>
              <ul className="g-cons">
                <li><strong>Apatia:</strong> perda de interesse em atividades, brinquedos e exploração</li>
                <li><strong>Isolamento:</strong> fica escondido e evita interação</li>
                <li><strong>Roer excessivo:</strong> rói as barras obsessivamente</li>
                <li><strong>Hiperatividade:</strong> movimentos repetitivos sem propósito</li>
                <li><strong>Agressividade:</strong> pode tornar-se agressivo com humanos</li>
                <li><strong>Automutilação:</strong> em casos extremos, pode morder-se</li>
              </ul>

              <h3>Sinais físicos</h3>
              <ul className="g-cons">
                <li><strong>Queda de pelos:</strong> alopecia por estresse</li>
                <li><strong>Perda ou ganho de peso:</strong> alterações no apetite</li>
                <li><strong>Doenças recorrentes:</strong> sistema imunológico enfraquecido</li>
                <li><strong>Problemas respiratórios:</strong> mais frequentes em ratos solitários</li>
                <li><strong>Alterações no sono:</strong> padrões irregulares</li>
                <li><strong>Redução de atividade:</strong> menos movimento e exploração</li>
              </ul>

              <h3>Sinais emocionais</h3>
              <ul className="g-cons">
                <li><strong>Menos vocalizações:</strong> emite menos chamados de felicidade</li>
                <li><strong>Redução de grooming:</strong> cuida menos da própria higiene</li>
                <li><strong>Falta de curiosidade:</strong> não explora novos objetos</li>
                <li><strong>Comportamento estereotipado:</strong> movimentos repetitivos</li>
                <li><strong>Redução de interação:</strong> evita contato com humanos</li>
                <li><strong>Expressão triste:</strong> postura corporal que indica sofrimento</li>
              </ul>

              <div className="g-note warn">
                <span className="g-note-label">O que fazer</span>
                <p>
                  Se notar qualquer um desses sinais em um rato solitário, adicione pelo menos um
                  companheiro. Muitos sinais desaparecem rapidamente com companhia adequada.
                </p>
              </div>
            </section>

            <section className="g-section" id="estudos">
              <span className="g-label">08 — Evidências</span>
              <h2>Estudos científicos</h2>
              <p className="g-intro">
                A necessidade de companhia não é apenas uma opinião: é apoiada por evidências sobre
                comportamento, longevidade e saúde.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Estudos sobre depressão</h3>
                  <p>
                    Ratos isolados apresentam redução da atividade exploratória, alterações nos níveis
                    dos neurotransmissores serotonina e dopamina, comportamentos de desesperança
                    aprendida e respostas reduzidas a estímulos positivos.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Estudos sobre longevidade</h3>
                  <p>
                    Comparações mostram que ratos em grupos vivem em média 30% mais, têm menor
                    incidência de doenças graves, melhor função imunológica e menos estresse crônico.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Estudos sobre comportamento social</h3>
                  <p>
                    Pesquisas demonstram sistemas sociais complexos com hierarquias e comunicação por
                    ultrassons — 50 kHz para felicidade e 22 kHz para angústia. Ratos solitários emitem
                    mais chamados de angústia, e os comportamentos sociais são essenciais ao bem-estar.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Estudos sobre saúde física</h3>
                  <p>
                    O estresse da solidão eleva o cortisol, enfraquece o sistema imunológico, aumenta
                    a suscetibilidade a infecções e eleva o risco de desenvolvimento de tumores.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="introducao">
              <span className="g-label">09 — Novo companheiro</span>
              <h2>Como introduzir um segundo rato</h2>
              <p className="g-intro">
                Se você já tem um rato solitário, não é tarde: você pode e deve adicionar um companheiro,
                fazendo a introdução com cuidado.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h3>Escolha o companheiro certo</h3>
                    <ul className="g-pros">
                      <li>Prefira ratos da mesma idade ou mais jovens</li>
                      <li>Evite introduzir ratos muito mais velhos</li>
                      <li>Considere o temperamento, mas não desista se houver desafios</li>
                      <li>Ratos machos geralmente aceitam melhor outros machos jovens</li>
                    </ul>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Faça quarentena inicial</h3>
                    <ul className="g-pros">
                      <li>Mantenha o novo rato em quarentena por 2–3 semanas</li>
                      <li>Previna transmissão de doenças e observe a saúde do novo rato</li>
                      <li>Permita que ambos se acostumem com os cheiros</li>
                    </ul>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Faça uma introdução gradual</h3>
                    <ul className="g-pros">
                      <li>Comece com gaiolas separadas lado a lado</li>
                      <li>Permita que se vejam e se cheirem através das grades</li>
                      <li>Troque itens entre as gaiolas para misturar os cheiros</li>
                      <li>Após alguns dias, tente uma introdução em área neutra</li>
                    </ul>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Supervisione e tenha paciência</h3>
                    <ul className="g-pros">
                      <li>Supervisione todas as interações iniciais</li>
                      <li>Espere algum comportamento de dominância, que é normal</li>
                      <li>Separe apenas se houver agressão real, com mordidas que sangram</li>
                      <li>Tenha paciência: estabelecer a hierarquia pode levar semanas</li>
                    </ul>
                  </div>
                </li>
              </ol>

              <div className="g-note info">
                <span className="g-note-label">Guia completo</span>
                <p>
                  Para o passo a passo detalhado, consulte{' '}
                  <Link to="/artigos/apresentar-rato">Como apresentar um rato novo para o grupo</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="mitos">
              <span className="g-label">10 — Crenças comuns</span>
              <h2>Mitos comuns</h2>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Mito</span>
                  <h3>“Meu rato parece feliz sozinho”</h3>
                  <p>
                    <strong>Realidade:</strong> ratos escondem muito bem o sofrimento. Comportamentos
                    aparentemente normais podem mascarar depressão e ansiedade; ausência de sinais
                    óbvios não significa bem-estar.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Mito</span>
                  <h3>“Ele é muito agressivo com outros ratos”</h3>
                  <p>
                    <strong>Realidade:</strong> a agressividade muitas vezes resulta de introdução
                    inadequada ou falta de socialização. Com métodos corretos, a maioria pode viver
                    em grupo. Consulte veterinário ou especialista se houver problemas.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Mito</span>
                  <h3>“Eu passo muito tempo com ele”</h3>
                  <p>
                    <strong>Realidade:</strong> interação humana e interação entre ratos são necessidades
                    diferentes e complementares, não substitutas.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Mito</span>
                  <h3>“É muito caro ter dois”</h3>
                  <p>
                    <strong>Realidade:</strong> o custo adicional do segundo rato é mínimo comparado ao
                    investimento inicial, pois gaiola e acessórios são compartilhados. Se o custo é uma
                    limitação real, avalie se há recursos para cuidar adequadamente de qualquer pet.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">11 — Bem-estar primeiro</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                Ter apenas um rato Twister é cruel e causa sofrimento desnecessário. Eles precisam
                da companhia da mesma espécie para serem saudáveis e felizes: o mínimo são dois,
                e três ou quatro é o ideal.
              </p>
              <p>
                Se não puder ter pelo menos dois, escolha uma espécie adequada às suas circunstâncias.
                Ter um pet é um compromisso com o bem-estar dele: faça a escolha certa para o animal,
                não apenas para você.
              </p>
              <div className="g-note warn">
                <span className="g-note-label">Lembre-se</span>
                <p>
                  Esta não é uma preferência ou recomendação opcional. Se você não pode fornecer
                  companhia de pelo menos outro rato, não deve ter ratos. O bem-estar do animal vem primeiro.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Qual é o número mínimo de ratos Twister?</h3>
              <p>
                Dois é o mínimo absoluto para evitar o isolamento. Três ou quatro ratos é o grupo ideal
                para a maioria dos tutores, desde que haja espaço adequado.
              </p>

              <h3>Passar o dia inteiro com meu rato substitui um companheiro?</h3>
              <p>
                Não. A interação humana é importante, mas não reproduz a comunicação, o grooming,
                as brincadeiras, o sono em grupo nem a presença constante de outro rato.
              </p>

              <h3>Meu rato parece bem sozinho. Ainda preciso de outro?</h3>
              <p>
                Sim. Ratos podem esconder sofrimento, e aparência de normalidade não garante bem-estar.
                A companhia da mesma espécie continua sendo uma necessidade.
              </p>

              <h3>Já tenho um rato sozinho. O que devo fazer?</h3>
              <p>
                Providencie pelo menos um companheiro e faça quarentena e introdução gradual e
                supervisionada. Consulte o guia de apresentação de um novo rato para o passo a passo.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo2
