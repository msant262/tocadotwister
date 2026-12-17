import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'pros', label: 'Prós para a família' },
  { id: 'contras', label: 'Contras e atenção' },
  { id: 'seguranca', label: 'Regras de segurança' },
  { id: 'idade', label: 'Idade e papel dos pais' },
  { id: 'apresentacao', label: 'Como apresentar' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo10 = () => {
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
          <p className="g-kicker">Família</p>
          <h1>Rato Twister para crianças: prós, contras e regras de segurança</h1>
          <p className="g-lede">
            Ratos Twister podem ser companheiros afetuosos e excelentes professores de empatia
            para toda a família. Mas não são um presente de baixa manutenção nem um brinquedo:
            um adulto precisa assumir os cuidados, os custos e a segurança de todos.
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
                A pergunta mais útil não é apenas “rato é bom para criança?”, mas “nossa família
                consegue oferecer uma vida boa a um grupo de ratos?”. Quando há preparo, supervisão
                e expectativas realistas, a convivência pode ser muito positiva.
              </p>

              <div className="g-note info">
                <span className="g-note-label">O essencial antes de decidir</span>
                <p>
                  <strong>O responsável é sempre um adulto.</strong> A criança pode participar de
                  tarefas adequadas à idade, mas não deve ser a única encarregada do animal.
                </p>
                <p>
                  <strong>Companhia da mesma espécie é indispensável.</strong> Planeje no mínimo
                  dois ratos compatíveis; a atenção da família não substitui um companheiro rato.
                </p>
                <p>
                  <strong>São pequenos e fisicamente delicados.</strong> Mãos pequenas, quedas e
                  apertos acidentais exigem regras simples e supervisão próxima.
                </p>
                <p>
                  <strong>O vínculo pode ser extraordinário.</strong> Muitos ratos socializados
                  reconhecem pessoas, procuram interação e participam de brincadeiras gentis.
                </p>
                <p>
                  <strong>Cuidar ensina empatia, não obediência.</strong> Respeitar medo, descanso
                  e individualidade é parte do aprendizado — e cada rato tem seu próprio temperamento.
                </p>
              </div>

              <p>
                Antes de escolher os animais, conheça a rotina completa no guia de{' '}
                <Link to="/basico">cuidados básicos do Rato Twister</Link>. A decisão deve caber
                no tempo, no espaço e no orçamento da família inteira, inclusive nas férias.
              </p>
            </section>

            <section className="g-section" id="pros">
              <span className="g-label">02 — Benefícios</span>
              <h2>Prós de ter ratos Twister com crianças</h2>
              <p className="g-intro">
                Os melhores benefícios aparecem quando o contato é voluntário e a criança aprende
                a observar. O objetivo não é ter um animal que aceite qualquer manuseio, mas criar
                encontros tranquilos que sejam bons para ambos.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Empatia e responsabilidade no dia a dia</h4>
                  <p>
                    Perceber que outro ser tem fome, medo, preferências e necessidade de descanso
                    ajuda a desenvolver cuidado e sensibilidade. Pequenas tarefas acompanhadas,
                    como conferir visualmente a água ou preparar um brinquedo seguro, criam rotina.
                    O adulto continua verificando se cada necessidade foi realmente atendida.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Inteligência e interação rica</h4>
                  <p>
                    Ratos são curiosos, exploradores e capazes de aprender por associação. Com
                    paciência, podem vir quando chamados, procurar petiscos em brinquedos de
                    forrageamento e participar de treinos curtos e positivos. Para muitas crianças,
                    observar essas descobertas é mais interessante do que simplesmente segurar o pet.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Higiene natural e pouco ruído</h4>
                  <p>
                    Ratos dedicam bastante tempo à própria limpeza e costumam ser silenciosos para
                    os ouvidos humanos. Isso facilita a convivência em casa, mas não elimina a
                    limpeza da gaiola: fezes, urina, restos de comida e acessórios precisam de
                    manutenção frequente. Um animal limpo ainda depende de um ambiente limpo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Cabem em imóveis menores — com a gaiola certa</h4>
                  <p>
                    Não precisam de passeios na rua nem de um quintal, o que pode funcionar bem em
                    apartamentos. “Ocupam menos espaço que um cão”, porém, não significa viver em
                    uma caixa pequena: o grupo necessita de gaiola ampla, ventilada, enriquecida e
                    de um local protegido para atividades fora dela.
                  </p>
                </div>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Aprendizado em família</span>
                <p>
                  Montar um ambiente adequado também pode ser um projeto compartilhado. Consulte o
                  guia de <Link to="/habitacao">habitação para ratos Twister</Link> e deixe a criança
                  ajudar a escolher enriquecimentos seguros, sem transformar a gaiola em um espaço
                  cheio de objetos, mas sem área livre para circular.
                </p>
              </div>
            </section>

            <section className="g-section" id="contras">
              <span className="g-label">03 — Expectativas realistas</span>
              <h2>Contras e pontos de atenção</h2>
              <p className="g-intro">
                Ser honesto sobre as dificuldades não diminui o valor desses animais. Pelo contrário:
                evita adoções por impulso e ajuda a família a se preparar para cuidar bem durante
                toda a vida deles.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Corpo frágil para mãos pequenas</h4>
                  <p>
                    Um aperto, uma queda de altura ou uma tentativa de escapar podem causar lesões.
                    Crianças pequenas ainda estão desenvolvendo coordenação e controle de impulsos,
                    por isso não devem carregar ratos sozinhas. O manuseio acontece sentado, perto
                    de uma superfície protegida e com um adulto ao alcance imediato.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Vida curta e despedidas difíceis</h4>
                  <p>
                    A expectativa média é de aproximadamente <strong>2 a 3 anos</strong>, com variação
                    individual. Problemas de saúde e a morte de um companheiro podem acontecer quando
                    a criança ainda está muito apegada. Converse desde o início, com palavras claras
                    e adequadas à idade, sem prometer que o animal estará presente por muitos anos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Custos e compromisso todos os dias</h4>
                  <p>
                    Gaiola, substrato, alimentação apropriada, enriquecimento e consultas com
                    veterinário de animais exóticos entram no planejamento. Água, comida, observação
                    de saúde e interação não podem esperar o fim de semana. Também é preciso combinar
                    quem cuidará do grupo durante viagens e imprevistos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Mordidas são possíveis quando há medo</h4>
                  <p>
                    Ratos bem socializados costumam ser dóceis, mas qualquer animal pode morder se
                    for surpreendido, encurralado, estiver com dor ou confundir dedos com comida.
                    Isso não deve ser tratado como “maldade”. Afaste-se com calma, deixe o rato em
                    segurança e revise o que aconteceu; mudanças repentinas de comportamento merecem
                    avaliação veterinária.
                  </p>
                </div>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">O luto também faz parte</span>
                <p>
                  Não substitua um rato imediatamente apenas para evitar uma conversa difícil.
                  Acolha a tristeza, explique que ela demonstra afeto e lembre que o companheiro
                  sobrevivente também precisa de atenção. Decisões sobre o grupo devem considerar
                  idade, temperamento, introduções adequadas e orientação profissional.
                </p>
              </div>
            </section>

            <section className="g-section" id="seguranca">
              <span className="g-label">04 — Convivência protegida</span>
              <h2>Regras de segurança para crianças</h2>
              <p className="g-intro">
                Repita as regras antes de cada interação e demonstre como agir. Um cartaz simples
                perto da gaiola pode ajudar, mas não substitui a presença de um adulto atento,
                sem celular ou outras distrações.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Sempre com supervisão de um adulto</h4>
                    <p>
                      Abrir a gaiola, oferecer petiscos e manusear exigem acompanhamento. Escolha
                      um momento calmo, afaste cães, gatos e outras crianças agitadas e mantenha
                      portas e janelas fechadas. Não deixe o rato solto no chão sem um espaço
                      previamente protegido.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Segure com apoio para o corpo inteiro</h4>
                    <p>
                      O adulto deve ensinar a recolher o rato delicadamente com as duas mãos,
                      apoiando peito, traseiro e patas, sem apertar. Fique sentado e mantenha o
                      animal próximo ao colo ou a uma superfície segura. Não o levante pelo dorso,
                      não o sacuda e não permita que fique pendurado.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Nunca pegue pela cauda</h4>
                    <p>
                      A cauda ajuda no equilíbrio e na regulação da temperatura; ela não é uma alça.
                      Puxá-la pode causar dor, lesões e até perda de parte do revestimento da pele.
                      Também não segure pelas patas, pela cabeça ou pela pele do pescoço.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Lave as mãos antes e depois</h4>
                    <p>
                      Use água e sabonete antes do contato para retirar cheiros de comida e resíduos
                      que possam irritar o animal, e depois de tocar no rato, na gaiola ou nos
                      acessórios. Não coma durante a interação e não use álcool gel como substituto
                      imediato de uma lavagem bem-feita.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Não beije nem aproxime do rosto</h4>
                    <p>
                      Beijos e contato com boca, olhos e nariz aumentam tanto o risco de assustar
                      o animal quanto a exposição a microrganismos. Demonstre carinho com voz suave,
                      presença tranquila e um toque aceito pelo rato. Mantenha também comidas e
                      utensíulos da família longe da área de limpeza da gaiola.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Respeite quando ele quiser sair</h4>
                    <p>
                      Tentar fugir, se encolher, congelar, dar patadas, vocalizar ou virar a cabeça
                      são sinais para diminuir o contato. Devolva o rato com calma, sem persegui-lo.
                      Não o acorde para brincar, não o retire da toca à força e não o passe de mão
                      em mão para visitas.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="g-note danger">
                <span className="g-note-label">Se houver mordida ou arranhão</span>
                <p>
                  Um adulto deve lavar o local com água corrente e sabonete e avaliar o ferimento.
                  Procure orientação médica se houver corte profundo, sangramento persistente,
                  sinais de infecção ou condição de saúde que aumente o risco. Não grite nem castigue
                  o rato; interrompa a sessão e observe se existe dor, medo ou outro fator envolvido.
                </p>
              </div>
            </section>

            <section className="g-section" id="idade">
              <span className="g-label">05 — Autonomia com limites</span>
              <h2>Idade recomendada e o papel dos pais</h2>
              <p className="g-intro">
                Não existe uma idade mágica que torne toda criança pronta. Maturidade, capacidade
                de seguir combinados e experiência anterior contam tanto quanto o número no
                calendário. Estas faixas são pontos de partida, não autorizações automáticas.
              </p>

              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Até 5 anos: observar e tocar com ajuda</h4>
                    <p>
                      Prefira observação, leitura de desenhos sobre o animal e um carinho breve
                      enquanto o adulto sustenta o rato. Nada de carregar, abrir portas ou limpar
                      a gaiola. A interação deve ser curta e encerrada ao primeiro sinal de agitação.
                    </p>
                  </div>
                  <span className="meta">Contato assistido</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>De 6 a 9 anos: participar de tarefas simples</h4>
                    <p>
                      Pode ajudar a colocar uma porção medida de ração, preparar enriquecimento e
                      oferecer petiscos na palma, sempre com supervisão. O manuseio depende da
                      coordenação da criança e da confiança do rato; ainda não é hora de delegar
                      responsabilidade exclusiva.
                    </p>
                  </div>
                  <span className="meta">Tarefas guiadas</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>A partir de 10 anos: mais participação, mesma responsabilidade adulta</h4>
                    <p>
                      Algumas crianças conseguem colaborar com registros, limpeza pontual e rotina
                      de alimentação. O adulto revisa o trabalho, organiza a limpeza completa, paga
                      e agenda consultas, observa saúde e intervém quando algo não é feito.
                    </p>
                  </div>
                  <span className="meta">Autonomia gradual</span>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Responsabilidade dos pais e responsáveis</span>
                <p>
                  O adulto garante diariamente água, alimentação, companhia, ambiente seguro,
                  limpeza, exercício e observação de comportamento. Também providencia atendimento
                  veterinário, inclusive em emergências, e mantém um plano para férias. Ensinar
                  responsabilidade é acompanhar a tarefa — não terceirizar o bem-estar do animal.
                </p>
              </div>
            </section>

            <section className="g-section" id="apresentacao">
              <span className="g-label">06 — Primeiros encontros</span>
              <h2>Como apresentar o rato à criança</h2>
              <p className="g-intro">
                A apresentação começa antes do primeiro toque. Dê tempo para os ratos reconhecerem
                a nova casa e explique que conquistar confiança é diferente de conseguir pegar.
                Se um animal ainda está muito assustado, a melhor atividade é apenas observar.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Respeite os primeiros dias</h4>
                    <p>
                      Deixe a gaiola pronta, reduza barulho e visitas e permita que os ratos
                      explorem, comam e descansem sem serem retirados. A criança pode ajudar a
                      manter o ambiente tranquilo e observar de certa distância, sem bater nas
                      grades ou enfiar os dedos entre elas.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Use voz calma e movimentos previsíveis</h4>
                    <p>
                      Sente-se perto da gaiola e converse baixo. Apresente uma mão parada, sem
                      perseguir nem fechar os dedos de repente. Ensine a criança a esperar a
                      aproximação voluntária e a reconhecer quando o rato prefere permanecer na toca.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Ofereça um petisco seguro na mão</h4>
                    <p>
                      Com orientação do adulto, coloque uma porção pequena na palma aberta e mantenha
                      os dedos parados. Não use o alimento para arrastar o animal para fora nem o
                      entregue pelas grades. Se houver receio, deixe o petisco próximo e tente outro
                      dia, sem insistência.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Faça sessões curtas e termine bem</h4>
                    <p>
                      Comece com poucos minutos e encerre enquanto todos ainda estão tranquilos.
                      Aumente o tempo gradualmente, respeitando o rato mais tímido do grupo. O
                      manuseio no colo só entra depois de haver aproximação confortável e sempre
                      com apoio corporal e supervisão.
                    </p>
                  </div>
                </li>
              </ol>

              <p>
                Para um plano mais detalhado de adaptação, alimentação e observação, consulte o
                checklist dos <Link to="/artigos/primeiros-dias">primeiros dias com seu Rato Twister</Link>.
                Cada pequeno sinal de confiança conta mais do que cumprir um cronograma.
              </p>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Dúvidas comuns das famílias</h2>

              <h3>Rato Twister morde criança?</h3>
              <p>
                Pode, como qualquer animal, mas mordidas não são o comportamento esperado em todo
                contato. Ratos socializados e respeitados costumam interagir com docilidade. Medo,
                dor, cheiro de comida nos dedos e captura repentina aumentam o risco. Supervisão,
                mãos limpas, abordagem lenta e liberdade para se afastar são as melhores medidas
                preventivas; nunca peça à criança que segure um rato que está tentando escapar.
              </p>

              <h3>Qual a melhor idade para começar?</h3>
              <p>
                Mais importante que a idade da criança é a disponibilidade do adulto. Famílias com
                crianças pequenas podem ter ratos quando todo contato é conduzido por um responsável.
                Participação mais independente costuma ficar mais segura a partir dos 10 anos, mas
                varia conforme maturidade e coordenação. Nenhuma faixa etária dispensa supervisão
                e responsabilidade parental.
              </p>

              <h3>Rato transmite doença para crianças?</h3>
              <p>
                Zoonoses associadas a roedores domésticos saudáveis e bem cuidados são raras, mas
                o risco não é zero. Adote de fonte responsável, mantenha acompanhamento veterinário,
                lave as mãos após contato com animais e gaiola, evite beijos e não prepare alimentos
                na área de limpeza. Pessoas com imunidade reduzida devem conversar com profissionais
                de saúde sobre cuidados adicionais. Conheça também os sinais de{' '}
                <Link to="/artigos/doencas-comuns">doenças comuns em ratos Twister</Link>.
              </p>

              <h3>Posso deixar meu filho limpar a gaiola?</h3>
              <p>
                Ele pode ajudar conforme a idade, usando luvas quando apropriado e com um adulto
                conduzindo a tarefa, mas não deve ser o único responsável. Evite poeira, aerossóis
                e produtos inadequados, mantenha os ratos em local seguro durante a limpeza e lave
                bem as mãos ao final. O adulto precisa escolher os produtos, garantir enxágue e
                secagem e conferir se o ambiente ficou completo e funcional.
              </p>

              <h3>Rato é melhor que hamster para crianças?</h3>
              <p>
                Depende da família e de cada animal. Ratos costumam ser muito sociais com pessoas
                e muitos apreciam interação quando bem socializados, mas precisam viver em grupo e
                exigem espaço, estímulo e cuidado diário. Hamsters têm outras necessidades e também
                não são brinquedos de fácil manuseio. Compare rotina, horários, espaço e expectativas
                no artigo <Link to="/artigos/twister-vs-hamster">Rato Twister ou hamster</Link>{' '}
                antes de decidir.
              </p>

              <div className="g-note good">
                <span className="g-note-label">Uma boa experiência é construída</span>
                <p>
                  Quando os adultos sustentam a rotina e as crianças aprendem a respeitar limites,
                  os ratos deixam de ser “o pet do filho” e passam a ser integrantes da família.
                  Gentileza, previsibilidade e escolha voluntária criam a base para uma convivência
                  segura e afetuosa.
                </p>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo10
