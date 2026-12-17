import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'permitidas', label: 'Frutas permitidas' },
  { id: 'evitar', label: 'Frutas para evitar' },
  { id: 'preparo', label: 'Como oferecer com segurança' },
  { id: 'enriquecimento', label: 'Fruta como enriquecimento' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo11 = () => {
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
          <p className="g-kicker">Alimentação</p>
          <h1>Frutas seguras para ratos Twister: tabela do que pode e do que evitar</h1>
          <p className="g-lede">
            Fruta pode ser um petisco ocasional e uma ferramenta de enriquecimento, mas não é a
            base da alimentação. A dieta deve continuar centrada em ração extrusada de qualidade,
            com porções pequenas de fruta apenas duas a três vezes por semana.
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
              <p className="g-intro">
                Ratos Twister podem comer diversas frutas frescas, desde que o alimento seja seguro,
                esteja bem higienizado e seja oferecido em quantidade pequena. O objetivo é variar a
                experiência alimentar, não substituir nutrientes que já devem vir de uma ração
                extrusada apropriada para a espécie.
              </p>

              <div className="g-note info">
                <span className="g-note-label">O essencial antes de servir</span>
                <ul>
                  <li>Fruta é petisco ocasional, nunca substituto da ração extrusada.</li>
                  <li>Ofereça pequenas quantidades no máximo duas a três vezes por semana.</li>
                  <li>Controle o açúcar, mesmo quando ele é naturalmente presente na fruta.</li>
                  <li>Não ofereça cítricos a machos; o d-limoneno está associado a risco renal.</li>
                  <li>Lave bem, retire sementes e caroços e introduza uma novidade por vez.</li>
                  <li>Recolha os restos no mesmo dia, inclusive pedaços estocados nas tocas.</li>
                </ul>
              </div>

              <p>
                Nenhuma fruta é obrigatória para um rato saudável. Se o grupo nunca comeu determinado
                alimento, comece com um pedacinho e observe a aceitação e as fezes. Uma recusa não
                precisa ser contornada com mel, açúcar ou misturas processadas: basta escolher outro
                petisco seguro. A composição da dieta completa está no{' '}
                <Link to="/alimentacao">guia de alimentação para ratos Twister</Link>.
              </p>
              <p>
                Filhotes, idosos, animais com ganho de peso excessivo ou com alguma condição clínica
                podem precisar de orientação individual. Nesses casos, vale revisar a rotina com um
                veterinário de animais exóticos em vez de ajustar a dieta apenas por tentativa e erro.
                Os cuidados gerais de manejo e bem-estar estão reunidos em{' '}
                <Link to="/basico">O Básico para iniciantes</Link>.
              </p>
            </section>

            <section className="g-section" id="permitidas">
              <span className="g-label">02 — Escolhas seguras</span>
              <h2>Frutas permitidas</h2>
              <p className="g-intro">
                As opções abaixo podem entrar na rotina em pequenas porções. “Permitida” não significa
                “à vontade”: a frequência semanal vale para o conjunto de frutas, e não para cada
                linha da tabela separadamente. Escolha uma opção por vez e mantenha a ração como base.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Fruta</th>
                      <th>Como oferecer e preparar</th>
                      <th>Frequência e cuidados</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-good">
                      <td>Banana</td>
                      <td>Ofereça uma lâmina fina ou um pequeno cubo da fruta madura, sem casca.</td>
                      <td>
                        Ocasionalmente, dentro do limite semanal. É densa em açúcar e energia;
                        evite porções generosas e não use banana-chip.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Maçã</td>
                      <td>Lave, corte um pedacinho pequeno e retire todo o miolo e as sementes.</td>
                      <td>
                        Pode alternar com outras frutas duas a três vezes por semana. Não acrescente
                        açúcar, canela em excesso ou preparações de sobremesa.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Morango</td>
                      <td>Lave cuidadosamente, retire o cabinho e corte em pedaços fáceis de pegar.</td>
                      <td>
                        Ofereça uma pequena porção, sem calda ou iogurte açucarado. Descarte frutas
                        com mofo ou partes fermentadas.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Mirtilo (blueberry)</td>
                      <td>Lave e ofereça uma unidade pequena, inteira ou cortada ao meio.</td>
                      <td>
                        Funciona bem como recompensa por ser fácil de fracionar. Ainda contém açúcar
                        e deve contar no total de petiscos.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Framboesa</td>
                      <td>Lave com delicadeza e ofereça uma framboesa pequena ou parte dela.</td>
                      <td>
                        Use apenas ocasionalmente e observe as fezes na primeira oferta. Não sirva
                        geleia, recheio ou fruta em calda.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Melancia</td>
                      <td>Corte um cubo pequeno da polpa, sem casca verde e sem sementes.</td>
                      <td>
                        Ofereça pouca quantidade. A polpa ajuda a variar a ingestão de água, mas não
                        substitui água fresca sempre disponível no bebedouro.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Melão</td>
                      <td>Separe um pedacinho da polpa madura, retirando sementes, fibras e casca.</td>
                      <td>
                        Pequenas porções e pouca frequência evitam exagero de água e açúcar. Retire
                        rapidamente sobras amassadas do ambiente.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Manga</td>
                      <td>Descasque, afaste toda a polpa do caroço e corte um pedaço bem pequeno.</td>
                      <td>
                        Tem bastante açúcar quando madura: reserve para ofertas ocasionais e não
                        ofereça manga seca ou em calda como equivalente.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Pêssego</td>
                      <td>Lave, retire o caroço e separe um pequeno pedaço da polpa fresca.</td>
                      <td>
                        Ocasionalmente. O caroço nunca deve ficar disponível para roer, e pêssego
                        enlatado não entra nessa recomendação.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Pera</td>
                      <td>Lave, corte um cubo pequeno e descarte o miolo e todas as sementes.</td>
                      <td>
                        Ofereça com moderação e observe a digestão. Porções grandes podem acrescentar
                        mais açúcar do que o petisco precisa ter.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Uva</td>
                      <td>Use uva fresca sem sementes, lavada e cortada em pedaços pequenos.</td>
                      <td>
                        Pouca quantidade, apenas ocasionalmente, pois o açúcar é concentrado em uma
                        porção pequena. Não ofereça cachos inteiros ao grupo.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Ameixa</td>
                      <td>Separe um pedacinho da polpa fresca e retire completamente o caroço.</td>
                      <td>
                        Comece com muito pouco e observe as fezes. Ameixa seca concentra açúcar e não
                        deve ser usada como petisco habitual.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Cereja</td>
                      <td>Lave, retire cabo e caroço e ofereça somente um pequeno pedaço da polpa.</td>
                      <td>
                        Ocasionalmente e com moderação. Nunca deixe o animal roer o caroço e evite
                        cerejas em conserva, xarope ou coberturas doces.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Kiwi</td>
                      <td>Descasque e ofereça uma pequena lâmina ou cubo da fruta madura.</td>
                      <td>
                        Com moderação. Como é ácido, interrompa se houver desconforto ou alteração
                        digestiva e prefira outra fruta melhor aceita.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Açúcar também conta quando vem da fruta</span>
                <p>
                  Frutas frescas não precisam ser demonizadas, mas tampouco viram alimentação livre.
                  O excesso de petiscos pode reduzir o interesse pela dieta principal e favorecer o
                  ganho de peso. Em vez de montar um “prato de frutas”, escolha um único pedacinho e
                  varie a opção na próxima oferta.
                </p>
              </div>
            </section>

            <section className="g-section" id="evitar">
              <span className="g-label">03 — Restrições</span>
              <h2>Frutas para evitar ou proibidas</h2>
              <p className="g-intro">
                Algumas restrições vêm do risco biológico para ratos; outras, da forma como o alimento
                é processado. A distinção importa: uma fruta fresca permitida não continua sendo uma
                boa escolha quando vem mergulhada em xarope, transformada em suco ou oferecida em
                grandes quantidades na versão desidratada.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Fruta ou grupo</th>
                      <th>Por que evitar</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-bad">
                      <td>Cítricos para machos</td>
                      <td>
                        Laranja, limão, tangerina, bergamota, grapefruit e especialmente cascas e óleos
                        contêm d-limoneno, associado a alterações renais em ratos machos. Não ofereça
                        polpa, suco ou casca. Para fêmeas, uma porção eventual deve ser muito pequena,
                        se houver boa tolerância; cítricos não são necessários à dieta.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Uvas-passas e frutas secas em excesso</td>
                      <td>
                        A desidratação concentra o açúcar em um volume pequeno e facilita o exagero.
                        A textura pegajosa também não traz vantagem ao petisco. Evite o uso habitual
                        de uvas-passas, banana-chip, manga seca e misturas de frutas desidratadas.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Abacate</td>
                      <td>
                        A persina é uma preocupação de toxicidade para diferentes animais, e a polpa
                        ainda tem alto teor de gordura. Sem benefício indispensável para o rato, a
                        conduta segura é não oferecer polpa, casca ou caroço.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Frutas em calda ou enlatadas</td>
                      <td>
                        O xarope acrescenta açúcar e torna a porção muito diferente da fruta fresca.
                        Enxaguar não transforma o produto em petisco ideal. Prefira sempre a fruta
                        natural, madura e sem cobertura, conserva ou compota.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Polpas processadas e sucos industrializados</td>
                      <td>
                        Sucos entregam açúcar de forma rápida e geralmente sem a mesma estrutura e
                        fibra da fruta inteira. Polpas e bebidas prontas ainda podem conter açúcar
                        adicionado ou misturas difíceis de avaliar. Ofereça água, não suco, como bebida.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note danger">
                <span className="g-note-label">Atenção especial aos machos</span>
                <p>
                  A restrição aos cítricos se aplica à fruta e também a cascas, óleos essenciais e
                  preparações aromatizadas. Em um grupo misto ou quando o sexo ainda não foi
                  confirmado, escolha outra fruta. Para ampliar a lista de cuidados alimentares,
                  consulte <Link to="/artigos/alimentos-toxicos">alimentos tóxicos para ratos Twister</Link>.
                </p>
              </div>

              <p>
                Independente da espécie de fruta, mofo, fermentação e deterioração são motivos para
                descartá-la. Não aproveite apenas a “parte boa” de uma fruta muito danificada, e não
                use alimentos de origem ou higiene duvidosa para reduzir desperdício.
              </p>
            </section>

            <section className="g-section" id="preparo">
              <span className="g-label">04 — Preparo e rotina</span>
              <h2>Como oferecer frutas com segurança</h2>
              <p className="g-intro">
                O preparo correto reduz riscos mecânicos, digestivos e de higiene. Sirva a fruta
                separadamente, sem misturá-la à ração, para conseguir observar quem comeu, quanto foi
                consumido e onde os restos foram escondidos.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Lave bem as mãos, a fruta e os utensílios</h4>
                    <p>
                      Enxágue a fruta em água corrente, mesmo quando for retirar a casca, e use faca e
                      superfície limpas. Não é necessário usar sabão ou produtos químicos na casca.
                      Descarte unidades com mofo, cheiro de fermentação ou deterioração evidente.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Corte em pedaços pequenos</h4>
                    <p>
                      Prepare porções que o rato consiga segurar e mastigar com facilidade. Comece com
                      menos do que parece necessário: um petisco para um Twister é muito menor do que
                      uma porção humana e não deve ocupar o lugar da refeição principal.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Retire sementes, caroços e partes inadequadas</h4>
                    <p>
                      Remova sementes de maçã e pera, caroços de cereja, pêssego, manga e ameixa, além
                      de sementes de melancia e uva. Caroços podem representar risco de engasgo e não
                      devem ser oferecidos para roer. Siga também os cuidados de casca da tabela.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Introduza uma fruta por vez</h4>
                    <p>
                      Na primeira oferta, não misture várias novidades. Observe interesse, comportamento,
                      consumo de água e ração e aparência das fezes nas horas seguintes e no dia seguinte.
                      Se surgir alteração digestiva, suspenda o novo item e registre o que foi oferecido.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Remova todos os restos no mesmo dia</h4>
                    <p>
                      Recolha pedaços do comedouro, do substrato, das plataformas e das tocas. Ratos
                      costumam estocar comida, portanto verificar esconderijos faz parte da limpeza.
                      Fruta esquecida fermenta, suja tecidos e pode atrair insetos.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="g-note info">
                <span className="g-note-label">Quando interromper e procurar orientação</span>
                <p>
                  Suspenda o petisco diante de diarreia ou desconforto após a oferta. Se a alteração
                  persistir, se o animal parar de comer ou se houver apatia e outros sinais de doença,
                  procure um veterinário de animais exóticos. Não tente compensar a fruta com medicamentos
                  de uso humano.
                </p>
              </div>
            </section>

            <section className="g-section" id="enriquecimento">
              <span className="g-label">05 — Comportamento</span>
              <h2>Fruta como enriquecimento</h2>
              <p className="g-intro">
                Um pedacinho de fruta pode render mais do que alguns segundos de mastigação. Quando a
                atividade é segura e a porção continua pequena, o petisco estimula busca, exploração e
                aprendizagem sem aumentar a quantidade total oferecida. Veja outras ideias no guia de{' '}
                <Link to="/enriquecimento">enriquecimento ambiental</Link>.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Forrageamento com frutas</h4>
                    <p>
                      Esconda um pedacinho em papel limpo dobrado ou em um brinquedo próprio para
                      forrageamento, começando com um desafio fácil. Conte quantos pedaços foram
                      distribuídos, acompanhe a atividade e recolha embalagens e sobras no mesmo dia.
                    </p>
                  </div>
                  <span className="meta">Busca e exploração</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Pedaços congelados em dias quentes</h4>
                    <p>
                      Congele pequenas porções de uma fruta já tolerada e ofereça apenas uma, com
                      moderação e supervisão. Evite blocos grandes e muito duros. O recurso é apenas
                      enriquecimento: ventilação, sombra, temperatura adequada e água fresca continuam
                      indispensáveis e não podem ser substituídos por petiscos gelados.
                    </p>
                  </div>
                  <span className="meta">Pouco e com supervisão</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Recompensa durante o treino</h4>
                    <p>
                      Use fragmentos muito pequenos para reforçar aproximação voluntária, entrada na
                      caixa de transporte ou comportamentos simples. Se a sessão exigir muitas
                      repetições, reduza ainda mais cada fragmento, interrompa antes do excesso ou
                      use parte da própria ração como recompensa.
                    </p>
                  </div>
                  <span className="meta">Reforço positivo</span>
                </div>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Todos devem ter acesso</span>
                <p>
                  Em grupos, distribua os pedaços em pontos diferentes e observe se um rato monopoliza
                  o alimento. O enriquecimento deve criar oportunidade de exploração, não disputa
                  intensa. Retire qualquer recurso que provoque brigas ou impeça companheiros de comer.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Rato Twister pode comer banana todo dia?</h3>
              <p>
                Não é o recomendado. Banana é permitida, mas tem bastante açúcar e densidade energética.
                Reserve uma lâmina fina ou um pequeno cubo para as ofertas ocasionais, dentro do limite
                de duas a três vezes por semana para frutas em geral, e mantenha a ração como base diária.
              </p>

              <h3>Uva é segura para ratos?</h3>
              <p>
                Uva fresca, lavada e sem sementes pode ser oferecida em pedacinhos pequenos, desde que
                com pouca frequência. Corte a fruta para controlar melhor a porção e não deixe um cacho
                à disposição. Uvas-passas não são a melhor alternativa habitual porque concentram açúcar
                em um volume muito pequeno.
              </p>

              <h3>Cítricos são proibidos para todos os ratos?</h3>
              <p>
                Para machos, a orientação é não oferecer: o d-limoneno presente sobretudo em cascas e
                óleos cítricos está associado a alterações renais específicas de ratos machos. Fêmeas
                podem tolerar uma quantidade muito pequena ocasionalmente, mas cítricos não são
                necessários e devem ficar fora da rotina se houver qualquer dúvida ou mistura de sexos.
              </p>

              <h3>Fruta seca pode?</h3>
              <p>
                O ideal é evitar como petisco de rotina. Mesmo sem açúcar adicionado, a fruta seca
                concentra os açúcares naturais e facilita porções excessivas. Versões em calda,
                caramelizadas ou com açúcar devem ficar de fora. Prefira um pedacinho da fruta fresca
                correspondente, quando ela estiver na lista de permitidas.
              </p>

              <h3>Quanto de fruta por dia?</h3>
              <p>
                Não é preciso oferecer fruta todos os dias. Nos dias escolhidos dentro das duas a três
                ofertas semanais, dê apenas um pedacinho pequeno por rato — por exemplo, uma lâmina fina
                de banana ou um mirtilo pequeno — sem somar várias frutas na mesma refeição. Ajuste com
                orientação veterinária se houver excesso de peso ou condição clínica.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo11
