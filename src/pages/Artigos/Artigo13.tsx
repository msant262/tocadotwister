import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'comparativo', label: 'Tabela comparativa' },
  { id: 'temperamento', label: 'Temperamento no dia a dia' },
  { id: 'cheiro', label: 'Cheiro e marcação' },
  { id: 'grupo', label: 'Grupo do mesmo sexo ou misto' },
  { id: 'saude', label: 'Cuidados específicos de saúde' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo13 = () => {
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
          <p className="g-kicker">Comportamento</p>
          <h1>Rato Twister macho ou fêmea: diferenças de temperamento, tamanho e cuidados</h1>
          <p className="g-lede">
            Machos e fêmeas fazem ótimos pets, mas têm diferenças práticas de tamanho,
            energia e cuidados que ajudam na escolha — sem transformar tendências em regras
            rígidas para cada animal.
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
              <span className="g-label">01 — Para decidir sem mitos</span>
              <h2>Resumo rápido</h2>
              <p className="g-intro">
                A escolha entre machos e fêmeas costuma influenciar menos a qualidade do vínculo
                do que a socialização, a saúde, a genética e a rotina oferecida. Ainda assim,
                conhecer as tendências ajuda a montar um grupo compatível com sua expectativa.
              </p>

              <div className="g-note info">
                <span className="g-note-label">O essencial em cinco pontos</span>
                <ul>
                  <li>
                    Machos adultos costumam ser maiores e mais pesados; muitos ficam mais
                    tranquilos com a idade, mas continuam precisando de atividade e enriquecimento.
                  </li>
                  <li>
                    Fêmeas geralmente são menores e podem ser mais ativas e curiosas, embora
                    também existam fêmeas calmas que adoram permanecer no colo.
                  </li>
                  <li>
                    Personalidade, criação e experiências anteriores variam muito: nenhum sexo
                    garante um rato dócil, silencioso ou mais apegado.
                  </li>
                  <li>
                    Ambos precisam viver com companheiros da própria espécie; para a maioria dos
                    tutores, a opção segura é um grupo do mesmo sexo.
                  </li>
                  <li>
                    Marcação com urina e cheiro corporal podem ser mais perceptíveis em alguns
                    machos, mas limpeza, ventilação e número de animais também fazem grande diferença.
                  </li>
                </ul>
              </div>

              <p>
                Antes de escolher pelo sexo, vale revisar os{' '}
                <Link to="/basico">cuidados básicos para iniciantes</Link> e observar os animais
                disponíveis. Um grupo já bem socializado, ativo e saudável costuma ser uma escolha
                melhor do que um indivíduo selecionado apenas por uma suposta característica de
                macho ou fêmea.
              </p>
            </section>

            <section className="g-section" id="comparativo">
              <span className="g-label">02 — Diferenças médias</span>
              <h2>Tabela comparativa</h2>
              <p className="g-intro">
                Os valores e comportamentos abaixo descrevem tendências comuns em ratos domésticos
                adultos. Linhagem, idade, alimentação, condição corporal e criação podem colocar um
                animal fora dessas médias sem que isso represente, por si só, um problema.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th scope="col">Aspecto</th>
                      <th scope="col">Macho</th>
                      <th scope="col">Fêmea</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Tamanho e peso</td>
                      <td>
                        Corpo geralmente mais robusto; adultos saudáveis frequentemente pesam
                        cerca de <strong>300–500 g</strong>.
                      </td>
                      <td>
                        Corpo geralmente menor e mais leve; adultas saudáveis frequentemente pesam
                        cerca de <strong>250–400 g</strong>.
                      </td>
                    </tr>
                    <tr>
                      <td>Temperamento típico</td>
                      <td>
                        Muitos ficam mais tranquilos e apegados ao colo com a maturidade, mas há
                        machos exploradores e independentes.
                      </td>
                      <td>
                        Muitas se mostram exploradoras e ocupadas com o ambiente, mas há fêmeas
                        muito calmas e apegadas.
                      </td>
                    </tr>
                    <tr>
                      <td>Energia</td>
                      <td>
                        Jovens são intensos e brincalhões; alguns adultos reduzem o ritmo e passam
                        mais tempo descansando junto ao tutor.
                      </td>
                      <td>
                        Costumam manter grande interesse por correr, escavar, escalar e investigar,
                        especialmente quando jovens.
                      </td>
                    </tr>
                    <tr>
                      <td>Marcação e cheiro</td>
                      <td>
                        Pequenas gotas de urina durante a exploração e cheiro corporal mais forte
                        são relatados com frequência, sem ocorrer igualmente em todos.
                      </td>
                      <td>
                        Também marcam com urina e têm cheiro próprio, em geral descrito como mais
                        discreto, mas a variação individual é relevante.
                      </td>
                    </tr>
                    <tr>
                      <td>Sociabilidade com humanos</td>
                      <td>
                        Podem procurar bastante contato e acomodação no colo quando confiam no tutor.
                      </td>
                      <td>
                        Podem ser igualmente afetuosas, às vezes alternando carinho rápido e novas
                        explorações.
                      </td>
                    </tr>
                    <tr>
                      <td>Atenções de saúde</td>
                      <td>
                        Problemas urinários podem ocorrer, inclusive em machos mais velhos; redução
                        da higiene própria na velhice merece observação.
                      </td>
                      <td>
                        Tumores mamários são mais comuns que em machos e justificam palpação suave
                        e avaliação veterinária de qualquer nódulo.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Peso não é meta estética</span>
                <p>
                  Não tente “atingir” os números da tabela com mais ou menos comida. A condição
                  corporal, o histórico de peso e a avaliação de um veterinário de animais exóticos
                  são mais úteis do que comparar dois ratos apenas pela balança.
                </p>
              </div>
            </section>

            <section className="g-section" id="temperamento">
              <span className="g-label">03 — Convivência</span>
              <h2>Temperamento no dia a dia</h2>
              <p className="g-intro">
                “Macho é de colo” e “fêmea não para quieta” são descrições úteis apenas como
                possibilidades. Na prática, o tutor deve oferecer tanto descanso seguro quanto
                exploração diária para qualquer grupo.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Machos: colo e companhia</h4>
                  <p>
                    Alguns machos adultos gostam de dormir no colo, acompanhar o tutor pela casa em
                    uma área protegida e permanecer perto durante atividades tranquilas. Isso não
                    elimina a necessidade de companheiros ratos, exercício, áreas para escavar e
                    desafios de forrageamento. Um macho apático ou que deixou de explorar de repente
                    deve ser avaliado, e não simplesmente considerado “calminho”.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Fêmeas: exploração e brincadeira</h4>
                  <p>
                    Muitas fêmeas aproveitam circuitos, caixas, túneis e mudanças moderadas no
                    ambiente. Sessões fora da gaiola precisam de espaço protegido e supervisão,
                    porque curiosidade também significa investigar frestas e fios. Carinho continua
                    sendo bem-vindo quando elas escolhem interagir; agitação não é falta de afeto.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Juventude muda a comparação</h4>
                  <p>
                    Filhotes e jovens dos dois sexos costumam ter muita energia e brincar de lutar.
                    Algumas diferenças ficam mais evidentes na vida adulta, mas envelhecer não segue
                    um calendário comportamental idêntico para todos. Não adote esperando que um
                    animal necessariamente “se acalme” depois.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Variação individual importa mais</h4>
                  <p>
                    Socialização precoce, manuseio gentil, histórico de dor, genética e confiança no
                    tutor influenciam profundamente o comportamento. Observe se o rato se aproxima,
                    aceita comida, explora e interage com os companheiros. Escolha indivíduos cujo
                    ritmo combine com o seu, sem forçar contato para confirmar um estereótipo.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="cheiro">
              <span className="g-label">04 — Higiene</span>
              <h2>Cheiro e marcação</h2>
              <p className="g-intro">
                Ratos se comunicam por odores, e pequenas marcas de urina fazem parte desse
                comportamento. Um ambiente adequadamente limpo não deve apresentar odor forte e
                persistente de amônia, independentemente do sexo dos animais.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Machos podem marcar mais</h4>
                  <p>
                    Alguns machos deixam gotas de urina sobre superfícies, objetos e até no tutor
                    durante a exploração. Fêmeas também marcam. A intensidade varia entre indivíduos
                    e não deve ser usada para decidir sozinha se um animal será mais ou menos limpo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Limpe os pontos sem apagar tudo</h4>
                  <p>
                    Remova diariamente substrato molhado e restos perecíveis, lave tecidos e pontos
                    muito marcados conforme necessário e faça limpezas completas em intervalos que
                    mantenham o ar agradável. Lavar absolutamente tudo com muita frequência pode
                    estimular nova marcação; preservar parte dos itens limpos com cheiro familiar
                    ajuda alguns grupos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Ventilação e segurança respiratória</h4>
                  <p>
                    Prefira substrato seguro, absorvente e com pouca poeira. Não cubra odores com
                    perfume, aromatizador ou produto irritante. Cheiro súbito e forte, urina com
                    sangue, esforço para urinar ou alteração respiratória pedem avaliação veterinária.
                    Veja também o guia sobre <Link to="/artigos/cheira-mal">por que a gaiola pode cheirar mal</Link>.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Castração não é promessa de limpeza</h4>
                  <p>
                    Em alguns machos, a castração pode reduzir comportamentos influenciados por
                    hormônios, mas não garante o fim da marcação nem muda toda a personalidade.
                    Converse com um veterinário de exóticos sobre benefícios esperados para aquele
                    indivíduo, riscos anestésicos e cirúrgicos e alternativas de manejo.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="grupo">
              <span className="g-label">05 — Vida social</span>
              <h2>Grupo do mesmo sexo ou misto</h2>
              <p className="g-intro">
                Companhia da mesma espécie é indispensável para o bem-estar. Para evitar reprodução
                descontrolada, a recomendação prática é manter grupos do mesmo sexo, sem depender de
                supervisão ocasional para separar animais férteis.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Companhia não é opcional</h4>
                    <p>
                      Mantenha pelo menos uma dupla compatível; grupos maiores precisam de espaço,
                      recursos e orçamento proporcionais.
                    </p>
                  </div>
                  <span className="meta">Mínimo: 2</span>
                </div>
                <div className="g-row">
                  <h4>Por que não manter machos e fêmeas férteis juntos?</h4>
                  <p>
                    Ratos amadurecem cedo e podem se reproduzir com rapidez. Separar o casal apenas
                    durante parte do dia ou acreditar que uma fêmea “não está no cio” não é controle
                    seguro. Além das ninhadas, a reprodução impõe riscos e exigências à fêmea. Grupos
                    mistos só fazem sentido quando a impossibilidade de reprodução foi efetivamente
                    resolvida com orientação veterinária e a convivência é planejada.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Apresentações entre machos podem exigir paciência</h4>
                  <p>
                    Alguns machos desconhecidos precisam de introduções graduais, área neutra e
                    supervisão atenta. Disputas leves fazem parte da organização social, mas perseguição
                    intensa, ferimentos, sangue ou um animal impedido de comer e descansar exigem
                    separação segura e nova estratégia. O artigo sobre{' '}
                    <Link to="/artigos/apresentar-rato">como apresentar um novo rato</Link> detalha o processo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Fêmeas também precisam de apresentação</h4>
                  <p>
                    Muitas fêmeas aceitam novas companheiras com relativa facilidade, mas isso não é
                    garantia. Use o mesmo cuidado gradual e observe a dinâmica do grupo. Nunca coloque
                    desconhecidos diretamente na gaiola e espere que “se resolvam”.
                  </p>
                </div>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Escolha pelo grupo, não apenas pelo indivíduo</span>
                <p>
                  Uma dupla ou trio já vinculado pode facilitar o início. Entenda{' '}
                  <Link to="/artigos/nao-ter-apenas-um">por que não ter apenas um rato Twister</Link>{' '}
                  antes de definir quantos animais você conseguirá alojar e cuidar por toda a vida.
                </p>
              </div>
            </section>

            <section className="g-section" id="saude">
              <span className="g-label">06 — Prevenção e observação</span>
              <h2>Cuidados específicos de saúde</h2>
              <p className="g-intro">
                A maior parte dos cuidados é igual para machos e fêmeas: alimentação adequada,
                ambiente ventilado, peso acompanhado, enriquecimento e veterinário de animais
                exóticos. Algumas observações adicionais ajudam a reconhecer problemas cedo.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Fêmeas e tumores mamários</h4>
                  <p>
                    Tumores mamários são relativamente comuns em fêmeas, embora também possam ocorrer
                    em machos, com menor frequência. Durante interações tranquilas, observe e palpe
                    muito suavemente a região ventral e as axilas, sem apertar ou causar desconforto.
                    Qualquer nódulo novo, crescimento, ferida ou alteração local merece consulta;
                    não espere o tumor ficar grande para procurar ajuda.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Prevenção deve ser individualizada</h4>
                  <p>
                    A esterilização pode reduzir o risco de algumas doenças reprodutivas e mamárias
                    quando realizada em contexto apropriado, mas é uma cirurgia com riscos e não deve
                    ser apresentada como obrigação universal. Discuta idade, histórico familiar,
                    condição clínica, experiência da equipe e acompanhamento com o veterinário.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Machos idosos e higiene genital</h4>
                  <p>
                    Machos velhos, com mobilidade reduzida ou sobrepeso podem ter dificuldade para
                    fazer a higiene da região genital. Observe acúmulo de secreção, sujeira, pele
                    irritada, lambedura excessiva ou desconforto. Não tente remover tampões ou
                    manipular a região sem orientação: o veterinário deve examinar e ensinar o cuidado
                    adequado quando necessário.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Atenção ao trato urinário</h4>
                  <p>
                    Problemas urinários podem acometer machos, inclusive mais velhos, e também fêmeas.
                    Esforço ou dor para urinar, pouca urina, sangue, aumento da lambedura, perda de
                    apetite ou prostração são sinais de alerta. Dificuldade para urinar pode ser uma
                    emergência e não deve ser tratada apenas com mudanças caseiras na dieta.
                  </p>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Expectativa de vida semelhante</h4>
                    <p>
                      Em geral, ambos vivem cerca de 2 a 3 anos, com variação individual. Genética,
                      ambiente, alimentação e atendimento precoce pesam mais do que escolher um sexo
                      esperando longevidade garantida.
                    </p>
                  </div>
                  <span className="meta">Média: 2–3 anos</span>
                </div>
              </div>

              <p>
                Conheça outros sinais no guia de{' '}
                <Link to="/artigos/doencas-comuns">doenças comuns em ratos Twister</Link>. Mudanças
                repentinas de comportamento, respiração, apetite ou locomoção não devem ser atribuídas
                automaticamente ao sexo ou à idade.
              </p>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Dúvidas comuns na escolha</h2>

              <h3>Macho ou fêmea para quem está começando?</h3>
              <p>
                Os dois podem ser excelentes para tutores iniciantes. Escolha animais saudáveis,
                socializados e um grupo compatível, além de preparar espaço, enriquecimento e
                veterinário. Se você imagina longos períodos de colo, pode encontrar essa tendência
                em alguns machos; se prefere observar exploração intensa, pode gostar de muitas
                fêmeas. Trate isso como preferência, não como promessa.
              </p>

              <h3>Macho cheira mais que fêmea?</h3>
              <p>
                Alguns machos têm cheiro corporal e marcação com urina mais perceptíveis, mas não
                existe uma regra para todos. Substrato inadequado, acúmulo de urina, pouca ventilação,
                excesso de animais ou doença podem causar odor forte em qualquer grupo. Limpeza
                regular e ambiente correto importam mais do que usar perfumes.
              </p>

              <h3>Posso ter macho e fêmea juntos?</h3>
              <p>
                Não mantenha machos e fêmeas férteis juntos: a reprodução pode acontecer rapidamente
                e gerar ninhadas sucessivas. Para a maioria dos tutores, grupos do mesmo sexo são a
                escolha responsável. Uma convivência mista só deve ser considerada quando a prevenção
                da reprodução foi efetivamente resolvida com acompanhamento veterinário.
              </p>

              <h3>Fêmea é mais agitada mesmo?</h3>
              <p>
                Muitas fêmeas são bastante ativas e curiosas, sobretudo quando jovens, mas há fêmeas
                tranquilas e machos muito exploradores. Ofereça enriquecimento e atividade para ambos.
                Se um animal normalmente ativo ficar apático de repente, procure avaliação veterinária
                em vez de interpretar a mudança como personalidade.
              </p>

              <h3>Vale castrar para reduzir marcação?</h3>
              <p>
                Pode ajudar em alguns casos, principalmente quando há comportamentos influenciados
                por hormônios, mas a redução não é garantida. A decisão precisa considerar o motivo
                clínico ou comportamental, os riscos da anestesia e da cirurgia e a experiência do
                veterinário com ratos. Castração não substitui higiene, socialização nem manejo.
              </p>

              <h3>Machos e fêmeas podem viver sozinhos se receberem muito colo?</h3>
              <p>
                Não. A interação humana é valiosa, mas não substitui companheiros da mesma espécie.
                Planeje pelo menos dois ratos compatíveis e faça apresentações cuidadosas quando
                necessário. A necessidade social é a mesma para machos e fêmeas.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo13
