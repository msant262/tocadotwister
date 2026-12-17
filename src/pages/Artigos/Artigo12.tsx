import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'sinais', label: 'Sinais do envelhecimento' },
  { id: 'gaiola', label: 'Adaptando a gaiola' },
  { id: 'alimentacao', label: 'Alimentação e peso' },
  { id: 'saude', label: 'Saúde na velhice' },
  { id: 'bem-estar', label: 'Conforto e bem-estar' },
  { id: 'urgencia', label: 'Quando buscar ajuda' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo12 = () => {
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
          <p className="g-kicker">Cuidados avançados</p>
          <h1>Rato Twister idoso: cuidados, adaptações e qualidade de vida</h1>
          <p className="g-lede">
            Ratos idosos, em geral a partir de 1,5 a 2 anos, podem viver muito bem a velhice
            com adaptações simples, observação atenta e uma rotina que preserve conforto,
            autonomia e companhia.
          </p>
          <div className="g-meta">
            <span>Publicado em: 17/12/2026</span>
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
            <section className="g-section" id="resumo">
              <span className="g-label">01 — Visão geral</span>
              <h2>Resumo rápido</h2>
              <p className="g-intro">
                A expectativa de vida dos ratos Twister costuma ficar entre <strong>2 e 3 anos</strong>.
                Envelhecer não é uma doença, mas aumenta a chance de limitações e problemas de saúde.
                O objetivo do cuidado é perceber mudanças cedo e tornar o dia a dia mais fácil, sem
                retirar do animal as atividades e os vínculos que ainda lhe dão prazer.
              </p>

              <div className="g-note info">
                <span className="g-note-label">O essencial para cuidar bem</span>
                <p>
                  <strong>Considere a fase senior por volta de 1,5 a 2 anos.</strong> A idade exata
                  varia: o histórico e as mudanças individuais importam mais que uma data rígida.
                </p>
                <p>
                  <strong>Adapte a gaiola para a mobilidade.</strong> Reduza quedas, aproxime recursos
                  e ofereça camas acessíveis, sem transformar o ambiente em um espaço vazio.
                </p>
                <p>
                  <strong>Observe todos os dias.</strong> Apetite, peso, respiração, locomoção, higiene,
                  fezes e comportamento ajudam a identificar alterações antes de uma crise.
                </p>
                <p>
                  <strong>Invista em veterinário preventivo.</strong> Um profissional de animais
                  exóticos pode avaliar dor, dentes, massas e condição corporal mesmo sem emergência.
                </p>
                <p>
                  <strong>Preserve conforto e companhia.</strong> Descansar com o grupo, explorar no
                  próprio ritmo e receber interação gentil continuam importantes na velhice.
                </p>
              </div>

              <p>
                Se você está revendo os fundamentos da criação, o guia de{' '}
                <Link to="/basico">cuidados básicos do Rato Twister</Link> ajuda a separar as
                necessidades da espécie dos ajustes específicos desta fase.
              </p>
            </section>

            <section className="g-section" id="sinais">
              <span className="g-label">02 — Envelhecimento</span>
              <h2>Sinais de que seu rato está envelhecendo</h2>
              <p className="g-intro">
                Algumas mudanças acontecem aos poucos e só ficam evidentes quando comparamos o rato
                com sua própria rotina anterior. Nem todo sinal é “só idade”: uma piora rápida,
                intensa ou acompanhada de perda de apetite merece avaliação veterinária.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Menos atividade e exploração mais curta</h4>
                  <p>
                    O rato pode passar menos tempo correndo, escolher percursos menores e descansar
                    entre atividades. Ele ainda deve demonstrar interesse pelo ambiente; apatia
                    repentina, prostração ou falta de reação não devem ser normalizadas.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Pelo mais ralo, opaco ou grisalho</h4>
                  <p>
                    A pelagem pode perder densidade e mudar discretamente de aspecto. Observe também
                    se a higiene diminuiu, se há feridas, caspas, coceira ou áreas de perda localizada,
                    pois esses achados podem indicar dor, parasitas ou outra doença.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Perda ou ganho de peso</h4>
                  <p>
                    Músculos podem diminuir e a distribuição de gordura pode mudar. Pesagens regulares,
                    sempre na mesma balança e em condições parecidas, mostram tendências melhor que o
                    olhar. Emagrecimento progressivo ou aumento rápido do abdome pedem investigação.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Dificuldade para escalar e manter o equilíbrio</h4>
                  <p>
                    Hesitar diante de rampas, escorregar, evitar plataformas ou arrastar as patas
                    traseiras pode aparecer com fraqueza, artrite ou doença neurológica. Adapte o
                    acesso e registre quando a alteração começou e se está piorando.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Mais tempo dormindo</h4>
                  <p>
                    Sestas mais longas podem fazer parte do envelhecimento. O ponto de atenção é o
                    conjunto: um rato que dorme mais, mas acorda para comer, beber, fazer higiene e
                    interagir é diferente de um animal isolado que deixa de realizar essas atividades.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="gaiola">
              <span className="g-label">03 — Habitação</span>
              <h2>Adaptando a gaiola</h2>
              <p className="g-intro">
                A melhor adaptação mantém espaço e estímulos, mas elimina esforço desnecessário e
                pontos de queda. Faça poucas mudanças por vez, preserve objetos familiares e observe
                quais caminhos o rato realmente consegue usar com segurança.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Reduza níveis altos e distâncias de queda</h4>
                  <p>
                    Retire plataformas muito elevadas ou instale superfícies intermediárias estáveis.
                    Evite vãos nos quais o rato possa escorregar e proteja áreas de passagem sem criar
                    obstáculos que prendam patas, cauda ou cabeça.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Prefira rampas a escadas e cordas verticais</h4>
                  <p>
                    Rampas largas, firmes e com superfície de tração facilitam a locomoção. A inclinação
                    deve ser suave, sem degraus grandes. Se o animal evita subir mesmo assim, leve os
                    recursos para o nível em que ele se sente seguro.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Coloque camas e tocas no nível do chão</h4>
                  <p>
                    Ofereça abrigos com entrada baixa, espaço para o grupo e material de cama macio,
                    limpo e sem fios soltos. Manter mais de uma opção evita disputas e permite que o
                    rato descanse sem precisar escalar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Use substrato macio, absorvente e com pouca poeira</h4>
                  <p>
                    Uma camada confortável reduz o contato com superfícies duras e ajuda a manter o
                    ambiente seco. Remova rapidamente partes molhadas e evite substratos perfumados ou
                    poeirentos, que podem agravar problemas respiratórios.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Deixe comida e água acessíveis sem subir</h4>
                  <p>
                    Posicione comedouros e bebedouros no nível principal, teste a válvula e confira se
                    todos alcançam os recursos. Um segundo ponto de água pode ajudar animais com menos
                    mobilidade ou grupos nos quais um companheiro controla o acesso.
                  </p>
                </div>
              </div>

              <p>
                As medidas e os princípios de ventilação e segurança continuam valendo: consulte o
                guia de <Link to="/habitacao">habitação para ratos Twister</Link> antes de reorganizar
                o espaço.
              </p>
            </section>

            <section className="g-section" id="alimentacao">
              <span className="g-label">04 — Nutrição</span>
              <h2>Alimentação e peso</h2>
              <p className="g-intro">
                Na velhice, a meta não é simplesmente oferecer mais comida, mas manter condição
                corporal, hidratação e prazer em comer. A dieta-base deve continuar adequada à espécie,
                com ajustes orientados pelo estado de saúde e pela capacidade de mastigação.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Acompanhe a estabilidade do peso</h4>
                  <p>
                    Pese o rato com regularidade e anote os valores junto de apetite e comportamento.
                    Pequenas oscilações acontecem, mas uma tendência de perda ou ganho merece atenção.
                    Não restrinja a dieta nem aumente porções drasticamente sem entender a causa.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Ofereça texturas macias quando houver dentes frágeis</h4>
                  <p>
                    Alimentos cozidos sem tempero ou a ração habitual umedecida podem facilitar a
                    ingestão, desde que aceitos e retirados antes de estragar. Dificuldade para mastigar,
                    babar, deixar comida cair ou perder peso exige exame dental, não apenas troca de textura.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Mantenha proteína e cálcio equilibrados</h4>
                  <p>
                    Nem deficiência nem excesso são desejáveis. Use uma alimentação completa apropriada
                    para ratos e evite suplementos por conta própria. Necessidades mudam com doença
                    renal, tumores, peso e outros fatores, por isso ajustes específicos são individuais.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Use petiscos com moderação</h4>
                  <p>
                    Petiscos podem estimular apetite, forrageamento e interação, mas não devem substituir
                    a dieta-base nem favorecer obesidade. Prefira pequenas porções de alimentos seguros
                    e evite produtos muito açucarados, salgados, gordurosos ou ultraprocessados.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Garanta água sempre fresca</h4>
                  <p>
                    Renove a água diariamente, higienize o recipiente e verifique o funcionamento do
                    bebedouro. Se o rato tem dificuldade de alcance, ofereça uma alternativa acessível
                    e estável. Menor consumo, recusa de água ou sinais de desidratação precisam de atenção.
                  </p>
                </div>
              </div>

              <p>
                Veja opções e cuidados de transição no guia de{' '}
                <Link to="/alimentacao">alimentação e nutrição</Link>. Qualquer mudança deve ser gradual
                e acompanhada de perto, principalmente quando o animal já está perdendo peso.
              </p>
            </section>

            <section className="g-section" id="saude">
              <span className="g-label">05 — Saúde preventiva</span>
              <h2>Saúde na velhice</h2>
              <p className="g-intro">
                Ratos costumam esconder desconforto até que a doença esteja avançada. Manipulação breve
                e respeitosa, observação diária e registros de peso ajudam a perceber alterações, mas
                não substituem exame. Evite diagnosticar apenas pela aparência ou medicar por conta própria.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Tumores se tornam mais comuns</h4>
                  <p>
                    Massas mamárias e outros tumores podem aparecer nessa fase. Palpe suavemente apenas
                    se o rato tolerar e observe tamanho, localização, mobilidade, pele e velocidade de
                    crescimento. Nem todo caroço é igual: a avaliação define as possibilidades de manejo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Problemas respiratórios exigem atenção</h4>
                  <p>
                    Espirros persistentes, secreção, ruídos, porfirina ao redor de nariz e olhos ou
                    respiração alterada merecem consulta. Reduza poeira, fumaça e perfumes no ambiente,
                    mas não espere apenas a troca do substrato resolver esforço para respirar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Artrite e mobilidade reduzida podem causar dor</h4>
                  <p>
                    Rigidez, relutância para andar, dificuldade de higiene e fraqueza nas patas traseiras
                    podem ter causas diferentes. Rampas e camas acessíveis melhoram o conforto, enquanto
                    o veterinário avalia a origem e as opções seguras de controle da dor.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Dentes precisam ser observados</h4>
                  <p>
                    Incisivos desalinhados ou excessivamente crescidos dificultam comer e podem ferir a
                    boca. Não tente cortá-los em casa. Perda de peso, salivação, recusa de alimentos
                    duros e mudanças na aparência dental são motivos para atendimento.
                  </p>
                </div>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Prevenção também é tratamento</span>
                <p>
                  Procure um veterinário com experiência em animais exóticos e combine check-ups
                  preventivos, com frequência definida conforme idade, histórico e condição atual.
                  Exames regulares ajudam a planejar cuidados antes que uma alteração vire emergência.
                </p>
                <p>
                  Leve anotações de peso, alimentação, comportamento e evolução de qualquer caroço.
                  Não use medicamentos humanos ou de outros animais sem prescrição: espécie, dose e
                  estado de saúde fazem diferença na segurança do tratamento.
                </p>
              </div>

              <p>
                Para conhecer outros sinais, leia sobre{' '}
                <Link to="/artigos/doencas-comuns">doenças comuns em ratos Twister</Link>, mantendo
                o exame veterinário como referência para qualquer diagnóstico.
              </p>
            </section>

            <section className="g-section" id="bem-estar">
              <span className="g-label">06 — Bem-estar</span>
              <h2>Conforto e bem-estar emocional</h2>
              <p className="g-intro">
                Qualidade de vida não se resume a ausência de doença. Um rato idoso também precisa de
                escolhas, segurança, contato social e pequenos prazeres. Respeitar o limite do corpo
                não significa deixar de oferecer afeto e enriquecimento.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Mantenha a companhia do grupo</h4>
                  <p>
                    Dormir junto, fazer higiene mútua e reconhecer companheiros são fontes importantes
                    de conforto. Garanta recursos suficientes para evitar disputas e observe se algum
                    rato impede o idoso de comer ou descansar. Separação só quando houver necessidade real.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Preserve uma rotina previsível</h4>
                  <p>
                    Horários semelhantes para alimentação, limpeza e interação reduzem incertezas.
                    Evite mudar toda a mobília de uma vez ou expor o animal a ruídos e manuseio intenso.
                    Novidades devem ser pequenas e acompanhadas de perto.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Ofereça interação gentil e sem obrigação</h4>
                  <p>
                    Converse baixo, apoie todo o corpo ao pegar e permita que o rato se afaste. Sessões
                    curtas de colo, carinho ou simples presença podem ser valiosas, mas cada animal tem
                    preferências. Interrompa se houver tensão, dor aparente ou cansaço.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Escolha enriquecimento de baixo esforço</h4>
                  <p>
                    Espalhe pequenas porções de alimento em uma bandeja rasa, use papel para farejar ou
                    esconda petiscos em um rolo de papelão fácil de abrir. O foraging simples estimula
                    olfato e exploração sem exigir saltos, escaladas ou manuseio complicado.
                  </p>
                </div>
              </div>

              <p>
                Encontre outras ideias no guia de{' '}
                <Link to="/enriquecimento">enriquecimento ambiental</Link> e adapte cada atividade ao
                que seu rato ainda consegue fazer com prazer e segurança.
              </p>
            </section>

            <section className="g-section" id="urgencia">
              <span className="g-label">07 — Emergências</span>
              <h2>Quando buscar ajuda urgente</h2>
              <p className="g-intro">
                Na dúvida, entre em contato com um veterinário de exóticos. Ratos podem piorar
                rapidamente, e esperar “passar a noite” pode reduzir as opções de cuidado. Durante o
                transporte, mantenha o animal seguro, tranquilo e em temperatura confortável.
              </p>

              <div className="g-note danger">
                <span className="g-note-label">Procure atendimento imediato se houver</span>
                <p>
                  <strong>Dificuldade respiratória:</strong> esforço para respirar, boca aberta,
                  ofegação, ruído intenso, coloração azulada ou prostração associada à respiração.
                </p>
                <p>
                  <strong>Recusa de comida ou água:</strong> principalmente quando persistente, súbita
                  ou acompanhada de apatia, perda de peso, boca suja ou dificuldade para engolir.
                </p>
                <p>
                  <strong>Dor aparente:</strong> corpo encolhido, reação ao toque, vocalização,
                  agressividade incomum, incapacidade de descansar ou mudança importante de postura.
                </p>
                <p>
                  <strong>Paralisia ou perda súbita de equilíbrio:</strong> incapacidade de apoiar as
                  patas, arrastar o corpo, cair repetidamente, convulsionar ou ficar com a cabeça inclinada.
                </p>
                <p>
                  <strong>Caroços que crescem rápido:</strong> sobretudo se ulceram, sangram, mudam a
                    locomoção, dificultam higiene ou vêm acompanhados de emagrecimento e prostração.
                </p>
                <p>
                  Não medique por conta própria e não force alimentação em um animal com dificuldade
                  respiratória, pouca resposta ou risco de engasgo. Siga a orientação do atendimento.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Dúvidas comuns sobre ratos idosos</h2>

              <h3>A partir de que idade o rato é idoso?</h3>
              <p>
                Muitos tutores passam a considerar o rato senior entre <strong>1,5 e 2 anos</strong>.
                Como a expectativa média é de 2 a 3 anos, essa fase pode ocupar uma parte importante da
                vida. Genética, histórico e saúde variam, então observe o indivíduo: alguns precisam de
                adaptações antes, enquanto outros mantêm boa mobilidade por mais tempo.
              </p>

              <h3>Rato idoso precisa de gaiola menor?</h3>
              <p>
                Não necessariamente. O problema costuma ser a altura e a distância entre recursos, não
                o espaço em si. Uma gaiola ampla pode continuar adequada se tiver níveis protegidos,
                rampas suaves e comida, água e tocas acessíveis no chão. Reduzir demais o espaço também
                limita exercício leve, escolhas e convivência confortável com o grupo.
              </p>

              <h3>Devo separar o rato idoso do grupo?</h3>
              <p>
                Em geral, não. Companheiros conhecidos oferecem calor, higiene social e segurança.
                Observe bullying, bloqueio de comida ou descanso e ferimentos. Separação temporária pode
                ser indicada após procedimentos, em doenças transmissíveis ou conflitos graves, sempre
                com orientação veterinária e um plano para evitar solidão prolongada.
              </p>

              <h3>Como saber se meu rato está sentindo dor?</h3>
              <p>
                Suspeite de dor quando houver combinação de mudanças: postura encolhida, pelos eriçados,
                menos higiene, apetite menor, isolamento, dificuldade para se acomodar, reação ao toque
                ou alteração repentina de temperamento. Porfirina ao redor de olhos e nariz pode indicar
                estresse ou doença. Esses sinais não revelam a causa; uma avaliação veterinária é necessária.
              </p>

              <h3>Vale a pena operar tumor em rato idoso?</h3>
              <p>
                Depende de uma avaliação veterinária individual. Tipo, tamanho e localização do tumor,
                velocidade de crescimento, condição cardíaca e respiratória, peso, dor, riscos anestésicos
                e qualidade de vida esperada entram na decisão. Em alguns casos, a cirurgia traz grande
                benefício; em outros, cuidados paliativos são a escolha mais gentil. Uma segunda opinião
                com profissional de exóticos pode ajudar, sem culpa para o tutor em nenhum dos caminhos.
              </p>

              <h3>Como sei se ele ainda tem boa qualidade de vida?</h3>
              <p>
                Observe se existem mais dias confortáveis que difíceis e se o rato ainda come, bebe,
                descansa, interage e demonstra interesse por pequenos prazeres. Anote dor, mobilidade,
                higiene e resposta aos cuidados. Converse abertamente com o veterinário sobre prognóstico
                e manejo do sofrimento: adaptar o tratamento ao bem-estar do animal também é uma forma de cuidado.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo12
