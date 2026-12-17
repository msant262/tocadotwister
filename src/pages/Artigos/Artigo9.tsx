import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'frequencia', label: 'Frequência ideal' },
  { id: 'limpeza-completa', label: 'Passo a passo da limpeza completa' },
  { id: 'produtos-seguros', label: 'Produtos seguros' },
  { id: 'produtos-proibidos', label: 'Produtos proibidos' },
  { id: 'equilibrio-olfativo', label: 'Por que não desinfetar tudo' },
  { id: 'dicas', label: 'Dicas práticas' },
  { id: 'conclusao', label: 'Conclusão e recursos' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo9 = () => {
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
          <p className="g-kicker">Artigo · Higiene</p>
          <h1>Como limpar a gaiola de ratos Twister: rotina, frequência e produtos seguros</h1>
          <p className="g-lede">
            Limpar não é deixar tudo com cheiro de produto: é remover resíduos, controlar a umidade
            e reduzir a amônia sem apagar as referências do grupo. Uma rotina simples, com enxágue
            e secagem completos, protege o sistema respiratório sensível dos ratos.
          </p>
          <div className="g-meta">
            <span>Publicado em: 17/12/2026</span>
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
            <section className="g-section" id="resumo">
              <span className="g-label">01 — Visão geral</span>
              <h2>Resumo rápido</h2>
              <div className="g-note info">
                <span className="g-note-label">Rotina essencial</span>
                <p>Faça uma limpeza pontual todos os dias, removendo comida fresca, fezes visíveis e substrato molhado.</p>
                <p>Troque o substrato e lave comedouros e bebedouro semanalmente.</p>
                <p>Desmonte e lave a gaiola a cada 1–2 semanas, ajustando o intervalo ao tamanho do espaço e ao número de ratos.</p>
                <p>Use água com sabão ou detergente neutro, ou vinagre branco diluído, sempre com enxágue e secagem completos.</p>
                <p>Evite cloro, amônia, fenóis, desinfetantes perfumados e aromatizadores perto da gaiola.</p>
                <p>Preserve um item limpo e seco com cheiro familiar para não apagar todas as referências olfativas do grupo.</p>
              </div>
            </section>

            <section className="g-section" id="frequencia">
              <span className="g-label">02 — Cronograma</span>
              <h2>Frequência ideal</h2>
              <p className="g-intro">
                Não existe um calendário único. A rotina abaixo é um ponto de partida, mas a observação
                diária define o ajuste: substrato úmido, cantos com urina acumulada e cheiro de amônia
                indicam que a limpeza precisa ser antecipada, mesmo fora do dia planejado.
              </p>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Limpeza pontual diária</h4>
                    <ul className="g-pros">
                      <li>Retire restos de frutas, verduras e outros alimentos frescos.</li>
                      <li>Remova fezes visíveis e acúmulos de urina.</li>
                      <li>Troque apenas os pontos de substrato muito sujos ou molhados.</li>
                      <li>Confira e renove a água; verifique se o bebedouro não está vazando.</li>
                    </ul>
                  </div>
                  <span className="meta">Cerca de 5 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza parcial semanal</h4>
                    <ul className="g-pros">
                      <li>Retire o substrato usado e coloque material novo, seco e seguro.</li>
                      <li>Lave comedouros e bebedouro com escova própria e sabão neutro.</li>
                      <li>Limpe plataformas, cantos e acessórios que apresentem sujeira.</li>
                      <li>Lave redes e tecidos que estejam úmidos ou sujos.</li>
                    </ul>
                  </div>
                  <span className="meta">20–40 min</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza completa a cada 1–2 semanas</h4>
                    <ul className="g-pros">
                      <li>Retire os ratos e desmonte as partes removíveis da gaiola.</li>
                      <li>Lave bandeja, grades, plataformas e acessórios.</li>
                      <li>Enxágue tudo e espere secar completamente.</li>
                      <li>Monte novamente com substrato limpo e água fresca.</li>
                    </ul>
                  </div>
                  <span className="meta">Cerca de 1 h + secagem</span>
                </div>
              </div>

              <h3>Como ajustar o intervalo à sua realidade</h3>
              <p>
                Gaiolas menores concentram resíduos mais rapidamente, e grupos maiores produzem
                mais urina e fezes. Uma gaiola ampla com dois ratos pode permanecer em boas condições
                por mais tempo que um espaço apertado com vários animais. Isso não significa que uma
                gaiola pequena possa ser compensada apenas com mais limpeza: o espaço inadequado
                precisa ser corrigido.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Situação</th>
                      <th>O que observar</th>
                      <th>Ajuste recomendado</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Grupo maior</td>
                      <td>Mais pontos de urina e substrato saturado</td>
                      <td>Intensifique a limpeza pontual e considere antecipar a semanal.</td>
                    </tr>
                    <tr>
                      <td>Gaiola compacta</td>
                      <td>Odor e umidade aparecem rapidamente</td>
                      <td>Limpe com mais frequência e planeje uma gaiola de tamanho adequado.</td>
                    </tr>
                    <tr>
                      <td>Marcação intensa</td>
                      <td>Urina em plataformas, grades e acessórios</td>
                      <td>Limpe os pontos críticos sem desinfetar todo o ambiente repetidamente.</td>
                    </tr>
                    <tr className="is-good">
                      <td>Gaiola ampla e ventilada</td>
                      <td>Substrato seco e poucos pontos sujos</td>
                      <td>A limpeza completa pode ficar mais perto do intervalo de duas semanas.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="g-note warn">
                <span className="g-note-label">Atenção ao odor</span>
                <p>
                  <strong>Seu olfato é um alerta, não o único medidor:</strong> se há cheiro
                  perceptível de amônia no ambiente, a sujeira já pode estar incomodando os
                  ratos. Não tente mascará-lo com perfume; encontre e remova a fonte.
                </p>
              </div>
            </section>

            <section className="g-section" id="limpeza-completa">
              <span className="g-label">03 — Protocolo de limpeza</span>
              <h2>Passo a passo da limpeza completa</h2>
              <p className="g-intro">
                Separe substrato novo, sacos para descarte, escovas, panos, sabão neutro e o local
                seguro dos ratos antes de começar. Assim, eles passam menos tempo fora da gaiola e
                você evita improvisos.
              </p>
              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Coloque os ratos em um local seguro</h4>
                    <p>
                      Transfira o grupo para uma caixa de transporte adequada ou um cercado
                      fechado, com ventilação e um esconderijo. Mantenha os companheiros juntos,
                      longe de sol direto, correntes de ar e outros animais. Se a limpeza demorar,
                      ofereça água e supervise o cercado.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Retire todos os acessórios</h4>
                    <p>
                      Tire comedouros, bebedouro, casinhas, plataformas, redes e brinquedos.
                      Separe os itens de tecido dos objetos rígidos e aproveite para procurar
                      rachaduras, pontas soltas ou peças roídas que precisam ser substituídas.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Descarte o substrato usado</h4>
                    <p>
                      Retire o material com uma pá de limpeza dedicada, sem sacudir poeira
                      perto dos ratos. Recolha também restos de comida guardados em tocas e
                      cantos, principalmente alimentos frescos ou úmidos.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Lave a gaiola e os objetos</h4>
                    <p>
                      Use água com sabão neutro ou detergente neutro. Para depósitos de urina,
                      aplique vinagre branco diluído em água na proporção 1:1, deixe agir por
                      alguns minutos e esfregue com escova. Nunca borrife produtos com os ratos
                      dentro ou ao lado da gaiola.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Enxágue muito bem</h4>
                    <p>
                      Remova toda a espuma e qualquer resíduo de vinagre ou bicarbonato. Passe
                      água limpa também em cantos, encaixes, rodinhas e emendas. O enxágue é
                      indispensável mesmo quando o produto é considerado seguro.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Seque completamente</h4>
                    <p>
                      Use panos limpos e deixe as peças terminarem de secar em local ventilado,
                      ao sol quando possível. Não monte a gaiola úmida: a umidade favorece odor,
                      deteriora o substrato e deixa o ambiente desconfortável.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Monte com substrato e água novos</h4>
                    <p>
                      Espalhe substrato seco, recoloque os acessórios limpos e confira se portas
                      e travas estão fechadas. Abasteça o bebedouro e o comedouro. Um item limpo,
                      seco e sem fezes pode ser mantido com o cheiro familiar do grupo.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Devolva os ratos e observe</h4>
                    <p>
                      Só retorne o grupo quando não houver superfícies molhadas nem odor forte
                      de produto. Observe a exploração inicial e reforce pontos de sujeira na
                      rotina seguinte, sem interromper toda marcação natural do território.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section className="g-section" id="produtos-seguros">
              <span className="g-label">04 — Limpeza habitual</span>
              <h2>Produtos seguros</h2>
              <p className="g-intro">
                Para a limpeza habitual, menos é mais. Escolha produtos simples, sem perfume, use
                a menor quantidade necessária e nunca misture diferentes substâncias. Segurança
                depende tanto do produto quanto do enxágue, da ventilação e da secagem.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Uso recomendado</span>
                  <h4>Sabão neutro</h4>
                  <p><strong>Uso:</strong> lavagem geral da bandeja, grades e acessórios.</p>
                  <p><strong>Como usar:</strong> dissolva uma pequena quantidade em água, esfregue e enxágue até remover toda a espuma e o resíduo.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Uso recomendado</span>
                  <h4>Detergente neutro</h4>
                  <p><strong>Uso:</strong> comedouros, bebedouros e peças com restos de alimento.</p>
                  <p><strong>Como usar:</strong> prefira a versão sem fragrância, use pouco produto e faça um enxágue especialmente cuidadoso antes de secar.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Diluição 1:1</span>
                  <h4>Vinagre branco diluído</h4>
                  <p><strong>Uso:</strong> manchas e depósitos minerais de urina em superfícies laváveis.</p>
                  <p><strong>Como usar:</strong> dilua uma parte de vinagre para uma de água (1:1), deixe agir por alguns minutos, esfregue, enxágue e deixe o cheiro dissipar.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Uso pontual</span>
                  <h4>Bicarbonato de sódio</h4>
                  <p><strong>Uso:</strong> manchas e odores pontuais em acessórios removidos.</p>
                  <p><strong>Como usar:</strong> faça uma pasta com água, esfregue suavemente e enxágue. Não espalhe pó no substrato nem deixe resíduo que possa virar poeira.</p>
                </div>
              </div>
            </section>

            <section className="g-section" id="produtos-proibidos">
              <span className="g-label">05 — Riscos químicos</span>
              <h2>Produtos proibidos</h2>
              <p className="g-intro">
                Ratos têm vias respiratórias sensíveis e vivem próximos às superfícies limpas.
                Vapores intensos, fragrâncias e resíduos químicos podem causar irritação. Perfumar
                a gaiola apenas esconde o aviso de que existe sujeira ou ventilação inadequada.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Proibido</span>
                  <h4>Alvejante e cloro puro</h4>
                  <p>Não use na rotina da gaiola. Os vapores irritam e resíduos são perigosos. Jamais misture cloro com vinagre ou amônia: a combinação pode liberar gases tóxicos.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Proibido</span>
                  <h4>Amônia e produtos amoniacados</h4>
                  <p>O cheiro é agressivo para o sistema respiratório e se soma à amônia liberada pela decomposição da urina. Não é uma escolha adequada para o ambiente dos ratos.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Desinfetantes perfumados e fenóis</h4>
                  <p>Evite produtos como Lysol e Pinho Sol, especialmente formulações com fenóis ou fragrância intensa. Eles podem deixar resíduos e vapores irritantes onde os ratos dormem, comem e exploram.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Proibido</span>
                  <h4>Aromatizadores de ambiente</h4>
                  <p>Não use sprays, sachês, difusores ou velas perfumadas perto da gaiola. O odor agradável para pessoas pode ser irritante para os ratos e mascara o problema em vez de resolvê-lo.</p>
                </div>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Contato ou inalação acidental</span>
                <p>
                  Retire os ratos da área, ventile o ambiente sem expô-los a correntes frias e procure
                  orientação de um veterinário de exóticos. Espirros persistentes, respiração ruidosa,
                  dificuldade para respirar ou apatia exigem avaliação; conheça outros sinais em
                  <Link to="/artigos/doencas-comuns"> doenças comuns em ratos Twister</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="equilibrio-olfativo">
              <span className="g-label">06 — Referências do grupo</span>
              <h2>Por que não limpar TUDO com desinfetante toda semana</h2>
              <p className="g-intro">
                Higiene não significa esterilização. Ratos reconhecem o abrigo e os companheiros
                também pelo olfato, e marcam o território com pequenas quantidades de urina e
                secreções corporais. Quando todo esse cheiro desaparece de uma vez, o ambiente pode
                parecer estranho e alguns ratos respondem com marcação ainda mais intensa.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>O cheiro dá referência</h4>
                  <p>Um odor familiar ajuda o grupo a reconhecer o próprio espaço. Apagar todas as referências pode aumentar inquietação e exploração insistente após a limpeza.</p>
                </div>
                <div className="g-row">
                  <h4>A marcação pode aumentar</h4>
                  <p>Ao encontrar superfícies totalmente neutras, alguns ratos urinam novamente para recuperar o cheiro conhecido. O resultado pode ser mais odor, não menos.</p>
                </div>
                <div className="g-row">
                  <h4>Preserve só o que está limpo</h4>
                  <p>Mantenha um acessório seco e sem sujeira com cheiro familiar e alterne esse item na próxima limpeza. Nunca conserve substrato molhado, fezes ou comida velha.</p>
                </div>
              </div>
              <p>
                A rotina ideal remove dejetos, restos de alimento e excesso de urina, mas não exige
                desinfetante em todas as superfícies toda semana. Surtos de doenças, quarentena ou
                orientação veterinária são situações diferentes: nesses casos, siga o produto, a
                diluição, o tempo de contato e o enxágue indicados pelo profissional.
              </p>
            </section>

            <section className="g-section" id="dicas">
              <span className="g-label">07 — Organização</span>
              <h2>Dicas práticas</h2>
              <p className="g-intro">
                Uma boa rotina é aquela que você consegue manter. Pequenas preparações evitam atrasos,
                reduzem o tempo fora da gaiola e ajudam a perceber quando um objeto precisa ser substituído.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Tenha substrato reserva</h4>
                  <p>Mantenha pelo menos uma troca completa disponível, armazenada em local seco e fechado.</p>
                </div>
                <div className="g-row">
                  <h4>Fixe os dias</h4>
                  <p>Faça a ronda diária no mesmo horário, reserve um dia para a limpeza semanal e programe a completa para a semana seguinte ou alternada.</p>
                </div>
                <div className="g-row">
                  <h4>Use luvas</h4>
                  <p>Elas protegem suas mãos; lave-as antes e depois do manejo e mantenha as ferramentas da gaiola separadas das da cozinha.</p>
                </div>
                <div className="g-row">
                  <h4>Seque ao sol quando possível</h4>
                  <p>Deixe somente os objetos vazios secando, nunca os ratos dentro de caixas ou gaiolas expostas ao calor.</p>
                </div>
                <div className="g-row">
                  <h4>Use escovas adequadas</h4>
                  <p>Uma escova pequena alcança o bico do bebedouro e os cantos onde restos de comida se acumulam.</p>
                </div>
                <div className="g-row">
                  <h4>Observe o plástico</h4>
                  <p>Peças porosas, riscadas ou muito roídas retêm urina e odor; substitua quando a limpeza já não resolver ou houver risco de ingestão.</p>
                </div>
              </div>
              <div className="g-note good">
                <span className="g-note-label">Monte um kit exclusivo</span>
                <p>
                  Deixe pá, escovas, panos, luvas e recipientes de diluição identificados e guardados
                  fora do alcance dos ratos. Etiquete o frasco de vinagre diluído e prefira preparar
                  apenas a quantidade que será usada no dia.
                </p>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">08 — Consistência</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                A melhor limpeza é consistente, não perfumada. Pequenas intervenções diárias, troca
                semanal de substrato e lavagem completa a cada uma ou duas semanas formam uma base
                eficiente para a maioria dos lares, desde que ajustada ao grupo e à gaiola. Água,
                sabão neutro, enxágue cuidadoso e secagem resolvem grande parte da manutenção sem
                expor os ratos a odores químicos desnecessários.
              </p>
              <p>
                Observe o substrato, os cantos preferidos para urinar e o estado dos acessórios.
                Assim, você limpa onde é realmente necessário, preserva referências familiares e
                mantém o ambiente seco, ventilado e confortável para os seus Twisters.
              </p>
              <h3>Recursos relacionados</h3>
              <div className="g-chips">
                <Link className="g-chip" to="/habitacao">Habitação: como escolher e organizar a gaiola</Link>
                <Link className="g-chip" to="/enriquecimento">Enriquecimento ambiental para ratos Twister</Link>
                <Link className="g-chip" to="/artigos/cheira-mal">Rato Twister cheira mal? Como evitar odores</Link>
                <Link className="g-chip" to="/artigos/primeiros-dias">Primeiros dias: adaptação sem estresse</Link>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Posso usar vinagre na gaiola?</h3>
              <p>
                Sim, com a gaiola vazia e diluído em água na proporção 1:1. Aplique nas manchas,
                deixe agir por alguns minutos, esfregue, enxágue e seque bem. O vinagre ajuda a
                remover depósitos de urina, mas não substitui um protocolo de desinfecção indicado
                pelo veterinário e nunca deve ser misturado com cloro.
              </p>

              <h3>Alvejante diluído pode?</h3>
              <p>
                Não é recomendado para a limpeza comum. Mesmo diluído, pode deixar vapores e
                resíduos irritantes se a diluição, o enxágue ou a ventilação forem insuficientes.
                Se houver necessidade específica de desinfecção, peça ao veterinário de exóticos
                um protocolo com produto apropriado e só devolva os ratos após enxágue, secagem
                completa e desaparecimento do odor.
              </p>

              <h3>Como tirar cheiro de urina dos acessórios de plástico?</h3>
              <p>
                Deixe a peça de molho em vinagre branco diluído 1:1 por cerca de 15 minutos,
                escove e enxágue. Se restarem manchas, use depois uma pasta de bicarbonato com
                água e enxágue novamente. Seque bem. Se o odor continuar impregnado ou o plástico
                estiver riscado, poroso ou roído, a melhor solução é substituir o acessório.
              </p>

              <h3>Preciso trocar todo o substrato toda semana?</h3>
              <p>
                Na maioria das gaiolas, a troca semanal completa é a opção mais simples e higiênica.
                Em um espaço muito amplo, é possível trabalhar por áreas quando o restante está
                realmente seco e limpo, sem acumular material antigo. Em qualquer caso, substrato
                úmido, compactado, com fezes ou cheiro de amônia deve ser removido imediatamente.
              </p>

              <h3>Posso usar lenços umedecidos?</h3>
              <p>
                Em geral, evite. Muitos contêm perfume, álcool ou outras substâncias que deixam
                resíduos nas superfícies. Prefira pano com água e sabão neutro, seguido de pano
                úmido apenas com água e secagem. Não use lenços de limpeza doméstica diretamente
                nos ratos nem em objetos que eles possam lamber ou roer.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo9
