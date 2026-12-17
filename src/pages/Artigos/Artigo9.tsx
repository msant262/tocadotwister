import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import Card from '../../components/Card/Card'
import HighlightBox from '../../components/HighlightBox/HighlightBox'
import './Artigos.css'

const Artigo9 = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      anime({
        targets: heroRef.current,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutExpo',
      })
    }

    if (contentRef.current) {
      const sections = contentRef.current.querySelectorAll('h2, h3')
      anime({
        targets: sections,
        opacity: [0, 1],
        translateY: [20, 0],
        delay: (_el, i) => i * 100,
        duration: 600,
        easing: 'easeOutExpo',
      })

      const cards = contentRef.current.querySelectorAll('.cleaning-card, .prep-card, .product-card')
      anime({
        targets: cards,
        opacity: [0, 1],
        scale: [0.95, 1],
        delay: (_el, i) => 300 + (i * 50),
        duration: 500,
        easing: 'easeOutBack',
      })
    }
  }, [])

  return (
    <div className="page-artigo">
      <section className="artigo-hero" ref={heroRef}>
        <Container>
          <div className="artigo-hero-content">
            <div className="artigo-category">Higiene</div>
            <h1 className="artigo-hero-title">Como limpar a gaiola de ratos Twister: rotina, frequência e produtos seguros</h1>
            <p className="artigo-hero-meta">
              Publicado em: 17/12/2026 | Tempo de leitura: 7 minutos
            </p>
          </div>
        </Container>
      </section>
      <Container>
        <article className="artigo">
          <div className="artigo-content" ref={contentRef}>
            <Card>
              <p className="artigo-intro">
                Limpar a gaiola dos ratos Twister não é deixar tudo com cheiro de produto de
                limpeza: é remover resíduos, controlar a umidade e reduzir o acúmulo de amônia
                sem transformar o ambiente em um local irreconhecível para o grupo. Com uma
                rotina simples e produtos bem enxaguados, você protege o sistema respiratório
                sensível dos ratos e ainda facilita a manutenção da gaiola.
              </p>

              <HighlightBox variant="info" icon="🧼">
                <p><strong>Resumo rápido</strong></p>
                <ul>
                  <li>Faça uma limpeza pontual todos os dias, removendo comida fresca, fezes visíveis e substrato molhado.</li>
                  <li>Troque o substrato e lave comedouros e bebedouro semanalmente.</li>
                  <li>Desmonte e lave a gaiola a cada 1–2 semanas, ajustando o intervalo ao tamanho do espaço e ao número de ratos.</li>
                  <li>Use água com sabão ou detergente neutro, ou vinagre branco diluído, sempre com enxágue e secagem completos.</li>
                  <li>Evite cloro, amônia, fenóis, desinfetantes perfumados e aromatizadores perto da gaiola.</li>
                  <li>Preserve um item limpo e seco com cheiro familiar para não apagar todas as referências olfativas do grupo.</li>
                </ul>
              </HighlightBox>

              <h2>Frequência ideal</h2>
              <p>
                Não existe um calendário único para todas as gaiolas. A rotina abaixo é um bom
                ponto de partida, mas a observação diária define o ajuste: substrato úmido,
                cantos com urina acumulada e cheiro de amônia indicam que a limpeza precisa ser
                antecipada, mesmo que ainda não seja o dia planejado.
              </p>

              <div className="cleaning-schedule">
                <div className="cleaning-card">
                  <div className="cleaning-icon">🔎</div>
                  <h3>Limpeza pontual diária</h3>
                  <div className="cleaning-steps">
                    <strong>O que fazer:</strong>
                    <ul>
                      <li>Retire restos de frutas, verduras e outros alimentos frescos.</li>
                      <li>Remova fezes visíveis e acúmulos de urina.</li>
                      <li>Troque apenas os pontos de substrato muito sujos ou molhados.</li>
                      <li>Confira e renove a água; verifique se o bebedouro não está vazando.</li>
                    </ul>
                  </div>
                  <div className="cleaning-time">
                    <strong>⏱️ Tempo:</strong> cerca de 5 minutos
                  </div>
                </div>

                <div className="cleaning-card">
                  <div className="cleaning-icon">🧹</div>
                  <h3>Limpeza parcial semanal</h3>
                  <div className="cleaning-steps">
                    <strong>O que fazer:</strong>
                    <ul>
                      <li>Retire o substrato usado e coloque material novo, seco e seguro.</li>
                      <li>Lave comedouros e bebedouro com escova própria e sabão neutro.</li>
                      <li>Limpe plataformas, cantos e acessórios que apresentem sujeira.</li>
                      <li>Lave redes e tecidos que estejam úmidos ou sujos.</li>
                    </ul>
                  </div>
                  <div className="cleaning-time">
                    <strong>⏱️ Tempo:</strong> 20–40 minutos
                  </div>
                </div>

                <div className="cleaning-card">
                  <div className="cleaning-icon">✨</div>
                  <h3>Limpeza completa a cada 1–2 semanas</h3>
                  <div className="cleaning-steps">
                    <strong>O que fazer:</strong>
                    <ul>
                      <li>Retire os ratos e desmonte as partes removíveis da gaiola.</li>
                      <li>Lave bandeja, grades, plataformas e acessórios.</li>
                      <li>Enxágue tudo e espere secar completamente.</li>
                      <li>Monte novamente com substrato limpo e água fresca.</li>
                    </ul>
                  </div>
                  <div className="cleaning-time">
                    <strong>⏱️ Tempo:</strong> reserve cerca de 1 hora, além da secagem
                  </div>
                </div>
              </div>

              <h3>Como ajustar o intervalo à sua realidade</h3>
              <p>
                Gaiolas menores concentram resíduos mais rapidamente, e grupos maiores produzem
                mais urina e fezes. Por isso, uma gaiola ampla com dois ratos pode permanecer em
                boas condições por mais tempo que um espaço apertado com vários animais. Isso não
                significa que uma gaiola pequena possa ser compensada apenas com mais limpeza:
                o espaço inadequado precisa ser corrigido.
              </p>

              <div className="comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th>Situação</th>
                      <th>O que observar</th>
                      <th>Ajuste recomendado</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Grupo maior</strong></td>
                      <td>Mais pontos de urina e substrato saturado</td>
                      <td>Intensifique a limpeza pontual e considere antecipar a semanal.</td>
                    </tr>
                    <tr>
                      <td><strong>Gaiola compacta</strong></td>
                      <td>Odor e umidade aparecem rapidamente</td>
                      <td>Limpe com mais frequência e planeje uma gaiola de tamanho adequado.</td>
                    </tr>
                    <tr>
                      <td><strong>Marcação intensa</strong></td>
                      <td>Urina em plataformas, grades e acessórios</td>
                      <td>Limpe os pontos críticos sem desinfetar todo o ambiente repetidamente.</td>
                    </tr>
                    <tr>
                      <td><strong>Gaiola ampla e ventilada</strong></td>
                      <td>Substrato seco e poucos pontos sujos</td>
                      <td>A limpeza completa pode ficar mais perto do intervalo de duas semanas.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <HighlightBox variant="warning" icon="⚠️">
                <p>
                  <strong>Seu olfato é um alerta, não o único medidor:</strong> se há cheiro
                  perceptível de amônia no ambiente, a sujeira já pode estar incomodando os
                  ratos. Não tente mascará-lo com perfume; encontre e remova a fonte.
                </p>
              </HighlightBox>

              <h2>Passo a passo da limpeza completa</h2>
              <p>
                Separe substrato novo, sacos para descarte, escovas, panos, sabão neutro e o
                local seguro dos ratos antes de começar. Assim, eles passam menos tempo fora
                da gaiola e você evita improvisos.
              </p>

              <div className="preparation-steps">
                <div className="prep-card">
                  <div className="prep-number">1</div>
                  <div className="prep-content">
                    <h3>Coloque os ratos em um local seguro</h3>
                    <p>
                      Transfira o grupo para uma caixa de transporte adequada ou um cercado
                      fechado, com ventilação e um esconderijo. Mantenha os companheiros juntos,
                      longe de sol direto, correntes de ar e outros animais. Se a limpeza demorar,
                      ofereça água e supervise o cercado.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">2</div>
                  <div className="prep-content">
                    <h3>Retire todos os acessórios</h3>
                    <p>
                      Tire comedouros, bebedouro, casinhas, plataformas, redes e brinquedos.
                      Separe os itens de tecido dos objetos rígidos e aproveite para procurar
                      rachaduras, pontas soltas ou peças roídas que precisam ser substituídas.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">3</div>
                  <div className="prep-content">
                    <h3>Descarte o substrato usado</h3>
                    <p>
                      Retire o material com uma pá de limpeza dedicada, sem sacudir poeira
                      perto dos ratos. Recolha também restos de comida guardados em tocas e
                      cantos, principalmente alimentos frescos ou úmidos.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">4</div>
                  <div className="prep-content">
                    <h3>Lave a gaiola e os objetos</h3>
                    <p>
                      Use água com sabão neutro ou detergente neutro. Para depósitos de urina,
                      aplique vinagre branco diluído em água na proporção 1:1, deixe agir por
                      alguns minutos e esfregue com escova. Nunca borrife produtos com os ratos
                      dentro ou ao lado da gaiola.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">5</div>
                  <div className="prep-content">
                    <h3>Enxágue muito bem</h3>
                    <p>
                      Remova toda a espuma e qualquer resíduo de vinagre ou bicarbonato. Passe
                      água limpa também em cantos, encaixes, rodinhas e emendas. O enxágue é
                      indispensável mesmo quando o produto é considerado seguro.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">6</div>
                  <div className="prep-content">
                    <h3>Seque completamente</h3>
                    <p>
                      Use panos limpos e deixe as peças terminarem de secar em local ventilado,
                      ao sol quando possível. Não monte a gaiola úmida: a umidade favorece odor,
                      deteriora o substrato e deixa o ambiente desconfortável.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">7</div>
                  <div className="prep-content">
                    <h3>Monte com substrato e água novos</h3>
                    <p>
                      Espalhe substrato seco, recoloque os acessórios limpos e confira se portas
                      e travas estão fechadas. Abasteça o bebedouro e o comedouro. Um item limpo,
                      seco e sem fezes pode ser mantido com o cheiro familiar do grupo.
                    </p>
                  </div>
                </div>

                <div className="prep-card">
                  <div className="prep-number">8</div>
                  <div className="prep-content">
                    <h3>Devolva os ratos e observe</h3>
                    <p>
                      Só retorne o grupo quando não houver superfícies molhadas nem odor forte
                      de produto. Observe a exploração inicial e reforce pontos de sujeira na
                      rotina seguinte, sem interromper toda marcação natural do território.
                    </p>
                  </div>
                </div>
              </div>

              <h2>Produtos seguros</h2>
              <p>
                Para a limpeza habitual, menos é mais. Escolha produtos simples, sem perfume,
                use a menor quantidade necessária e nunca misture diferentes substâncias.
                Segurança depende tanto do produto quanto do enxágue, da ventilação e da secagem.
              </p>

              <div className="products-grid">
                <div className="product-card good">
                  <div className="product-icon">🧼</div>
                  <h3>Sabão neutro</h3>
                  <div className="product-info">
                    <strong>Uso:</strong> Lavagem geral da bandeja, grades e acessórios.
                    <br />
                    <strong>Como usar:</strong> Dissolva uma pequena quantidade em água, esfregue
                    e enxágue até remover toda a espuma e o resíduo.
                  </div>
                </div>

                <div className="product-card good">
                  <div className="product-icon">🍽️</div>
                  <h3>Detergente neutro</h3>
                  <div className="product-info">
                    <strong>Uso:</strong> Comedouros, bebedouros e peças com restos de alimento.
                    <br />
                    <strong>Como usar:</strong> Prefira a versão sem fragrância, use pouco produto
                    e faça um enxágue especialmente cuidadoso antes de secar.
                  </div>
                </div>

                <div className="product-card good">
                  <div className="product-icon">🍶</div>
                  <h3>Vinagre branco diluído</h3>
                  <div className="product-info">
                    <strong>Uso:</strong> Manchas e depósitos minerais de urina em superfícies laváveis.
                    <br />
                    <strong>Como usar:</strong> Dilua uma parte de vinagre para uma de água (1:1),
                    deixe agir por alguns minutos, esfregue, enxágue e deixe o cheiro dissipar.
                  </div>
                </div>

                <div className="product-card good">
                  <div className="product-icon">🧂</div>
                  <h3>Bicarbonato de sódio</h3>
                  <div className="product-info">
                    <strong>Uso:</strong> Manchas e odores pontuais em acessórios removidos.
                    <br />
                    <strong>Como usar:</strong> Faça uma pasta com água, esfregue suavemente e
                    enxágue. Não espalhe pó no substrato nem deixe resíduo que possa virar poeira.
                  </div>
                </div>
              </div>

              <h2>Produtos proibidos</h2>
              <p>
                Ratos têm vias respiratórias sensíveis e vivem próximos às superfícies que você
                limpa. Vapores intensos, fragrâncias e resíduos químicos podem causar irritação.
                Além disso, perfumar a gaiola apenas esconde o aviso de que existe sujeira ou
                ventilação inadequada.
              </p>

              <div className="products-grid">
                <div className="product-card bad">
                  <div className="product-icon">🚫</div>
                  <h3>Alvejante e cloro puro</h3>
                  <div className="product-info">
                    Não use na rotina da gaiola. Os vapores irritam e resíduos são perigosos.
                    Jamais misture cloro com vinagre ou amônia: a combinação pode liberar gases tóxicos.
                  </div>
                </div>

                <div className="product-card bad">
                  <div className="product-icon">☁️</div>
                  <h3>Amônia e produtos amoniacados</h3>
                  <div className="product-info">
                    O cheiro é agressivo para o sistema respiratório e se soma à amônia liberada
                    pela decomposição da urina. Não é uma escolha adequada para o ambiente dos ratos.
                  </div>
                </div>

                <div className="product-card bad">
                  <div className="product-icon">⚠️</div>
                  <h3>Desinfetantes perfumados e fenóis</h3>
                  <div className="product-info">
                    Evite produtos como Lysol e Pinho Sol, especialmente formulações com fenóis
                    ou fragrância intensa. Eles podem deixar resíduos e vapores irritantes onde
                    os ratos dormem, comem e exploram.
                  </div>
                </div>

                <div className="product-card bad">
                  <div className="product-icon">🌸</div>
                  <h3>Aromatizadores de ambiente</h3>
                  <div className="product-info">
                    Não use sprays, sachês, difusores ou velas perfumadas perto da gaiola.
                    O odor agradável para pessoas pode ser irritante para os ratos e mascara
                    o problema em vez de resolvê-lo.
                  </div>
                </div>
              </div>

              <HighlightBox variant="danger" icon="🚨">
                <p>
                  <strong>Em caso de contato ou inalação acidental,</strong> retire os ratos da
                  área, ventile o ambiente sem expô-los a correntes frias e procure orientação
                  de um veterinário de exóticos. Espirros persistentes, respiração ruidosa,
                  dificuldade para respirar ou apatia exigem avaliação; conheça outros sinais em
                  <Link to="/artigos/doencas-comuns"> doenças comuns em ratos Twister</Link>.
                </p>
              </HighlightBox>

              <h2>Por que não limpar TUDO com desinfetante toda semana</h2>
              <p>
                Higiene não significa esterilização. Ratos reconhecem o abrigo e os companheiros
                também pelo olfato, e marcam o território com pequenas quantidades de urina e
                secreções corporais. Quando todo esse cheiro desaparece de uma vez, o ambiente
                pode parecer estranho e alguns ratos respondem com marcação ainda mais intensa.
              </p>

              <div className="why-introduction">
                <div className="why-card">
                  <div className="why-icon">🐭</div>
                  <h3>O cheiro dá referência</h3>
                  <p>
                    Um odor familiar ajuda o grupo a reconhecer o próprio espaço. Apagar todas
                    as referências pode aumentar inquietação e exploração insistente após a limpeza.
                  </p>
                </div>

                <div className="why-card">
                  <div className="why-icon">💧</div>
                  <h3>A marcação pode aumentar</h3>
                  <p>
                    Ao encontrar superfícies totalmente neutras, alguns ratos urinam novamente
                    para recuperar o cheiro conhecido. O resultado pode ser mais odor, não menos.
                  </p>
                </div>

                <div className="why-card">
                  <div className="why-icon">🧺</div>
                  <h3>Preserve só o que está limpo</h3>
                  <p>
                    Mantenha um acessório seco e sem sujeira com cheiro familiar e alterne esse
                    item na próxima limpeza. Nunca conserve substrato molhado, fezes ou comida velha.
                  </p>
                </div>
              </div>

              <p>
                A rotina ideal remove dejetos, restos de alimento e excesso de urina, mas não
                exige desinfetante em todas as superfícies toda semana. Surtos de doenças,
                quarentena ou orientação veterinária são situações diferentes: nesses casos, siga
                o produto, a diluição, o tempo de contato e o enxágue indicados pelo profissional.
              </p>

              <h2>Dicas práticas</h2>
              <p>
                Uma boa rotina é aquela que você consegue manter. Pequenas preparações evitam
                atrasos, reduzem o tempo fora da gaiola e ajudam a perceber quando um objeto
                precisa ser substituído.
              </p>

              <div className="cleaning-tips">
                <h3>💡 Organização que facilita a higiene</h3>
                <ul>
                  <li><strong>Tenha substrato reserva:</strong> mantenha pelo menos uma troca completa disponível, armazenada em local seco e fechado.</li>
                  <li><strong>Fixe os dias:</strong> faça a ronda diária no mesmo horário, reserve um dia para a limpeza semanal e programe a completa para a semana seguinte ou alternada.</li>
                  <li><strong>Use luvas:</strong> elas protegem suas mãos; lave-as antes e depois do manejo e mantenha as ferramentas da gaiola separadas das da cozinha.</li>
                  <li><strong>Seque ao sol quando possível:</strong> deixe somente os objetos vazios secando, nunca os ratos dentro de caixas ou gaiolas expostas ao calor.</li>
                  <li><strong>Use escovas adequadas:</strong> uma escova pequena alcança o bico do bebedouro e os cantos onde restos de comida se acumulam.</li>
                  <li><strong>Observe o plástico:</strong> peças porosas, riscadas ou muito roídas retêm urina e odor; substitua quando a limpeza já não resolver ou houver risco de ingestão.</li>
                </ul>
              </div>

              <HighlightBox variant="success" icon="✅">
                <p>
                  <strong>Monte um kit exclusivo:</strong> deixe pá, escovas, panos, luvas e
                  recipientes de diluição identificados e guardados fora do alcance dos ratos.
                  Etiquete o frasco de vinagre diluído e prefira preparar apenas a quantidade
                  que será usada no dia.
                </p>
              </HighlightBox>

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

              <h2>Conclusão</h2>
              <p>
                A melhor limpeza é consistente, não perfumada. Pequenas intervenções diárias,
                troca semanal de substrato e lavagem completa a cada uma ou duas semanas formam
                uma base eficiente para a maioria dos lares, desde que ajustada ao grupo e à
                gaiola. Água, sabão neutro, enxágue cuidadoso e secagem resolvem grande parte
                da manutenção sem expor os ratos a odores químicos desnecessários.
              </p>
              <p>
                Observe o substrato, os cantos preferidos para urinar e o estado dos acessórios.
                Assim, você limpa onde é realmente necessário, preserva referências familiares
                e mantém o ambiente seco, ventilado e confortável para os seus Twisters.
              </p>

              <div className="related-resources">
                <h3>Recursos relacionados</h3>
                <ul>
                  <li>
                    <Link to="/habitacao">Habitação: como escolher e organizar a gaiola</Link>
                  </li>
                  <li>
                    <Link to="/enriquecimento">Enriquecimento ambiental para ratos Twister</Link>
                  </li>
                  <li>
                    <Link to="/artigos/cheira-mal">Rato Twister cheira mal? Como evitar odores</Link>
                  </li>
                  <li>
                    <Link to="/artigos/primeiros-dias">Primeiros dias: adaptação sem estresse</Link>
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </article>
      </Container>
    </div>
  )
}

export default Artigo9
