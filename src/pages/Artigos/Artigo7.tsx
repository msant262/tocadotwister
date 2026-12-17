import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo e cuidado responsável' },
  { id: 'observacao', label: 'Como perceber mudanças' },
  { id: 'doencas', label: 'Doenças e problemas comuns' },
  { id: 'urgencia', label: 'Sinais de alerta' },
  { id: 'prevencao', label: 'Prevenção no dia a dia' },
  { id: 'veterinario', label: 'Encontrar um veterinário' },
  { id: 'conclusao', label: 'Conclusão e recursos' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo7 = () => {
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
          <p className="g-kicker">Artigo · Saúde</p>
          <h1>Doenças comuns em Ratos Twister: sinais, prevenção e quando ir ao veterinário</h1>
          <p className="g-lede">
            Reconhecer cedo mudanças de comportamento, apetite ou respiração faz diferença:
            ratos Twister podem disfarçar desconforto. Conheça os problemas comuns, os cuidados
            preventivos e os critérios para buscar ajuda.
          </p>
          <div className="g-meta">
            <span>Publicado em: 17/12/2026</span>
            <span>Leitura: 10 min</span>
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
              <h2>Resumo e cuidado responsável</h2>
              <div className="g-note info">
                <span className="g-note-label">Resumo rápido</span>
                <p>Observe diariamente respiração, apetite, fezes, pelagem, patas e comportamento.</p>
                <p>Espirros frequentes, chiado e excesso de porfirina pedem atenção, mas não definem um diagnóstico sozinhos.</p>
                <p>Caroços devem ser examinados precocemente; nem todo caroço é câncer.</p>
                <p>Respiração de boca aberta, letargia extrema, convulsão ou sangramento são emergências.</p>
                <p>Ambiente ventilado, substrato sem poeira, boa alimentação e quarentena ajudam a prevenir problemas.</p>
                <p>Não medique por conta própria: procure um veterinário de animais exóticos ou pequenos mamíferos.</p>
              </div>
              <div className="g-note warn">
                <span className="g-note-label">Importante</span>
                <p>
                  <strong>IMPORTANTE:</strong> este guia é informativo e não substitui avaliação
                  veterinária. Somente um profissional pode examinar seu rato, investigar a causa
                  e indicar tratamento. Prefira um veterinário de animais exóticos ou pequenos
                  mamíferos com experiência em ratos. Não use medicamentos humanos, sobras de
                  prescrições ou produtos de outros animais sem orientação profissional.
                </p>
              </div>
            </section>

            <section className="g-section" id="observacao">
              <span className="g-label">02 — Observação diária</span>
              <h2>Como perceber que algo mudou?</h2>
              <p className="g-intro">
                O ponto de comparação mais útil é o padrão habitual do seu rato. Um animal ativo
                que passa a ficar encolhido, deixa de aceitar petiscos ou apresenta pelagem
                arrepiada merece observação cuidadosa: alterações discretas podem preceder sinais
                mais evidentes.
              </p>
              <p>
                Reserve alguns minutos por dia para observar cada rato sem perturbá-lo e, depois,
                durante a interação. Anotar mudanças ajuda a perceber a evolução e fornece
                informações objetivas ao veterinário.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>O que observar</th>
                      <th>Como acompanhar</th>
                      <th>O que merece atenção</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Respiração</td>
                      <td>Observe em repouso, sem assustar o rato</td>
                      <td>Chiado, esforço, frequência muito alta ou boca aberta</td>
                    </tr>
                    <tr>
                      <td>Comportamento</td>
                      <td>Compare atividade e interação com o habitual</td>
                      <td>Isolamento, apatia, cambalear ou falta de resposta</td>
                    </tr>
                    <tr>
                      <td>Alimentação</td>
                      <td>Veja se come, bebe e consegue segurar alimentos</td>
                      <td>Recusa, dificuldade para mastigar ou perda de peso</td>
                    </tr>
                    <tr>
                      <td>Corpo e pelagem</td>
                      <td>Apalpe suavemente durante o manejo habitual</td>
                      <td>Caroços, feridas, crostas, coceira ou pelos arrepiados</td>
                    </tr>
                    <tr>
                      <td>Fezes e urina</td>
                      <td>Observe a bandeja e o substrato na limpeza</td>
                      <td>Diarreia, sangue, ausência de fezes ou mudança persistente</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="doencas">
              <span className="g-label">03 — Problemas de saúde</span>
              <h2>Doenças e problemas de saúde mais comuns</h2>
              <p className="g-intro">
                Os sinais abaixo ajudam a organizar a observação, mas diferentes doenças podem se
                parecer. Evite concluir a causa apenas pela aparência: o exame veterinário orienta
                os próximos passos.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge warn">Atenção respiratória</span>
                  <h4>Problemas respiratórios</h4>
                  <p>
                    Doenças respiratórias estão entre os motivos mais comuns de consulta. O
                    micoplasma é frequente nessa espécie e pode participar dos quadros, mas outros
                    agentes e irritantes ambientais também podem estar envolvidos.
                  </p>
                  <p>
                    <strong>Sinais:</strong> espirros frequentes ou persistentes; porfirina em
                    excesso — secreção avermelhada ao redor dos olhos ou do nariz, que não é sangue;
                    chiado, estalos, respiração rápida ou ofegante; pelagem arrepiada, apatia ou
                    redução do apetite.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> retire fontes de poeira e odores fortes, verifique
                    ventilação e limpeza e agende avaliação se os sinais forem frequentes ou
                    persistentes. Estresse, superlotação e higiene inadequada podem favorecer piora.
                    Respiração ofegante ou de boca aberta exige atendimento urgente.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Avaliação precoce</span>
                  <h4>Tumores e outros caroços</h4>
                  <p>
                    Massas sob a pele são comuns, especialmente em ratos mais velhos. Tumores
                    mamários ocorrem com frequência em fêmeas, embora caroços também possam surgir
                    em machos e ter outras causas, como abscessos ou cistos.
                  </p>
                  <p>
                    <strong>Sinais:</strong> caroço novo, aumento de volume ou mudança de textura;
                    massa nas mamas, axilas, abdômen ou outras partes do corpo; ferida sobre o
                    caroço, desconforto ou dificuldade de locomoção; perda de peso ou mudança de
                    comportamento, que também merecem investigação.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> fotografe com uma referência de tamanho, registre
                    quando percebeu e procure avaliação precoce. Não aperte, fure ou tente drenar.
                    Quanto antes a massa for examinada, mais opções poderão ser discutidas conforme
                    idade, localização e condição geral do rato.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Não use inseticidas</span>
                  <h4>Ácaros e outros ectoparasitas</h4>
                  <p>
                    Parasitas externos, como ácaros e piolhos, podem causar irritação intensa. Nem
                    sempre são visíveis a olho nu, e coceira também pode ter outras origens.
                  </p>
                  <p>
                    <strong>Sinais:</strong> coceira frequente e pequenas feridas ou crostas;
                    lesões especialmente no pescoço, ombros, costas ou cabeça; queda localizada de
                    pelos e pele irritada; inquietação ou piora das lesões pelo próprio coçar.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> procure o veterinário para identificar a causa e
                    orientar o manejo do animal e do ambiente. Não aplique produtos antipulgas de
                    cães ou gatos, inseticidas domésticos ou receitas caseiras. Enquanto aguarda,
                    mantenha o ambiente limpo e evite compartilhar tecidos e acessórios entre grupos.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Proteja as patas</span>
                  <h4>Pododermatite</h4>
                  <p>
                    A pododermatite é uma inflamação nas patas que pode evoluir para feridas e
                    infecção. Superfícies ásperas, pisos de grade, umidade, sujeira, atrito e
                    excesso de peso podem contribuir para o problema.
                  </p>
                  <p>
                    <strong>Sinais:</strong> vermelhidão, inchaço ou calosidades nas solas; crostas,
                    feridas abertas ou secreção; relutância para andar, apoiar uma pata ou escalar;
                    dor aparente ao toque e lambedura excessiva.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> ofereça imediatamente superfícies lisas, secas,
                    macias e fáceis de limpar, sem deixar o rato sobre substrato úmido. Solicite
                    avaliação veterinária, principalmente se houver ferida, inchaço ou dificuldade
                    para andar. Não estoure crostas nem use pomadas sem orientação.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Não corte em casa</span>
                  <h4>Problemas dentários</h4>
                  <p>
                    Os incisivos crescem continuamente e precisam de desgaste. Alinhamento
                    inadequado, lesões e outras alterações podem causar crescimento excessivo;
                    apenas oferecer algo para roer não corrige todo problema dentário.
                  </p>
                  <p>
                    <strong>Sinais:</strong> dificuldade para comer, deixar alimentos cair ou demorar
                    muito para mastigar; incisivos muito longos, quebrados, tortos ou desalinhados;
                    perda de peso, salivação ou sujeira ao redor da boca; preferência repentina
                    apenas por alimentos macios.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> mantenha brinquedos de roer seguros e dieta
                    apropriada, mas procure avaliação diante desses sinais. Não corte os dentes em
                    casa: há risco de fratura, dor e lesão na boca. O veterinário também verificará
                    se existe uma causa por trás do desgaste inadequado.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Risco de desidratação</span>
                  <h4>Diarreia e problemas digestivos</h4>
                  <p>
                    Mudanças bruscas de alimentação, excesso de petiscos e dieta inadequada podem
                    alterar as fezes. Infecções, parasitas e outras doenças também são possibilidades,
                    especialmente quando a diarreia persiste ou vem acompanhada de outros sinais.
                  </p>
                  <p>
                    <strong>Sinais:</strong> fezes muito moles ou líquidas, repetidas ou persistentes;
                    sujeira ao redor do ânus e odor diferente do habitual; redução de apetite, apatia,
                    abdômen desconfortável ou perda de peso; sangue nas fezes ou recusa de água, que
                    exigem atendimento imediato.
                  </p>
                  <p>
                    <strong>O que fazer:</strong> mantenha água fresca disponível, suspenda petiscos
                    e alimentos recém-introduzidos sem trocar abruptamente a base da dieta, e contate
                    o veterinário. Ratos podem se desidratar rapidamente. Leve uma amostra ou foto
                    recente das fezes se o profissional orientar; não ofereça antidiarreicos por
                    conta própria.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="urgencia">
              <span className="g-label">04 — Triagem</span>
              <h2>Sinais de alerta: quando procurar atendimento urgente?</h2>
              <p className="g-intro">
                Não aguarde todos os sinais aparecerem nem espere piorar. Se houver um atendimento
                de referência, ligue enquanto se prepara para o transporte e descreva exatamente o
                que está observando.
              </p>
              <div className="g-note danger">
                <span className="g-note-label">Emergência</span>
                <p>
                  <strong>PROCURE UM VETERINÁRIO IMEDIATAMENTE</strong> se o rato apresentar
                  respiração ofegante ou com a boca aberta, letargia extrema, não comer ou beber,
                  sangramento, convulsão ou andar cambaleante. Dificuldade respiratória é sempre urgente.
                </p>
              </div>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Emergência</span>
                  <h4>Atendimento imediato</h4>
                  <ul className="g-cons">
                    <li>Respiração ofegante, muito esforçada ou com a boca aberta</li>
                    <li>Letargia extrema, colapso ou pouca resposta ao ambiente</li>
                    <li>Não comer ou beber, principalmente com piora rápida ou outros sinais</li>
                    <li>Sangramento, ferimento extenso ou sangue nas fezes ou urina</li>
                    <li>Convulsão, perda de consciência ou movimentos involuntários intensos</li>
                    <li>Andar cambaleante, cair, girar ou perder o equilíbrio</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Não adie</span>
                  <h4>Avaliação necessária</h4>
                  <ul className="g-cons">
                    <li>Espirros frequentes, chiado ou porfirina persistente</li>
                    <li>Diarreia repetida, mesmo que o rato ainda esteja ativo</li>
                    <li>Caroço novo ou que esteja crescendo</li>
                    <li>Feridas nas patas, coceira com lesões ou dor para se movimentar</li>
                    <li>Dificuldade para comer ou perda de peso progressiva</li>
                    <li>Mudança de comportamento que persista ou se intensifique</li>
                  </ul>
                </div>
                <div className="g-row">
                  <h4>Durante o transporte</h4>
                  <ul className="g-cons">
                    <li>Use uma caixa de transporte segura, ventilada e com material macio e sem fios soltos.</li>
                    <li>Reduza manejo, ruído e movimentos desnecessários, mantendo temperatura confortável.</li>
                    <li>Não force comida ou água se houver dificuldade respiratória, alteração de consciência ou engasgo.</li>
                    <li>Não administre nenhum medicamento para tentar resolver o quadro antes da avaliação.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="g-section" id="prevencao">
              <span className="g-label">05 — Rotina preventiva</span>
              <h2>Prevenção no dia a dia</h2>
              <p className="g-intro">
                Nem toda doença pode ser evitada, mas bons cuidados reduzem riscos e facilitam a
                identificação precoce. Consistência importa mais que medidas ocasionais ou produtos
                milagrosos.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Rotina de limpeza</h4>
                  <p>
                    Remova diariamente pontos úmidos e sujos e faça limpezas completas com frequência
                    adequada ao grupo e à gaiola. Acúmulo de urina aumenta a amônia, que irrita as vias
                    respiratórias. Enxágue produtos de limpeza e deixe tudo secar antes de recolocar os ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Substrato seguro e sem poeira</h4>
                  <p>
                    Prefira opções absorventes e de baixa poeira, como papel ou celulose adequados
                    para animais. <strong>Nunca use pinho ou cedro.</strong> Evite também substratos
                    perfumados, muito empoeirados ou úmidos, e mantenha boa ventilação sem correntes diretas de ar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Alimentação de qualidade</h4>
                  <p>
                    Ofereça alimentação completa apropriada para ratos, água limpa e complementos
                    seguros com moderação. Introduza mudanças gradualmente e evite excesso de gordura,
                    açúcar e petiscos, que prejudicam a condição corporal e o equilíbrio digestivo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Quarentena de novos ratos</h4>
                  <p>
                    Mantenha todo rato novo separado do grupo por <strong>2 semanas</strong> antes de
                    iniciar a apresentação, em outro cômodo quando possível. Não compartilhe acessórios,
                    lave as mãos entre os manejos e observe respiração, fezes, pele e apetite. Sinais de
                    doença pedem avaliação e podem exigir orientação para ampliar o período.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Observação diária</h4>
                  <p>
                    Veja se todos comem, bebem, se movem e interagem normalmente. Aproveite o contato
                    habitual para examinar suavemente olhos, nariz, pelagem, patas, dentes visíveis
                    e possíveis caroços, sem forçar o animal nem transformar a inspeção em uma luta.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Pesagem periódica</h4>
                  <p>
                    Pese cada rato regularmente, na mesma balança e em condições semelhantes, e registre
                    os valores. A tendência ao longo do tempo costuma ser mais informativa que um número
                    isolado. Perda progressiva, ganho rápido ou mudança acompanhada de outros sinais merece avaliação.
                  </p>
                </div>
              </div>

              <h3>Checklist de prevenção</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Verificação</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Removi pontos úmidos e verifiquei água e alimentação hoje</td></tr>
                    <tr><td>Observei respiração, atividade, apetite e fezes de cada rato</td></tr>
                    <tr><td>O substrato está seco, sem poeira e livre de pinho ou cedro</td></tr>
                    <tr><td>As plataformas e áreas de descanso são lisas, limpas e seguras</td></tr>
                    <tr><td>Há itens seguros para roer e enriquecimento ambiental</td></tr>
                    <tr><td>As pesagens e alterações observadas estão registradas</td></tr>
                    <tr><td>Novos ratos cumprirão 2 semanas de quarentena antes da apresentação</td></tr>
                    <tr><td>Tenho o contato de um veterinário de exóticos e uma caixa de transporte</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="veterinario">
              <span className="g-label">06 — Atendimento</span>
              <h2>Como encontrar veterinário de exóticos no Brasil</h2>
              <p className="g-intro">
                Localize o profissional antes de uma urgência. Nem toda clínica atende ratos, e a
                disponibilidade varia entre cidades. Ao ligar, confirme explicitamente o atendimento
                de pequenos mamíferos e pergunte sobre horários de emergência.
              </p>
              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Use termos de busca específicos</h4>
                    <p>
                      Pesquise por <strong>“veterinário de animais exóticos”</strong>,{' '}
                      <strong>“veterinário de pequenos mamíferos”</strong> e “atendimento para ratos”,
                      incluindo sua cidade. Confirme por telefone se o profissional tem experiência com a espécie.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Consulte redes profissionais</h4>
                    <p>
                      Procure diretórios de sociedades e associações de veterinários de animais selvagens
                      e exóticos, além de indicação do CRMV regional, hospitais veterinários universitários
                      e resgates responsáveis. Um encaminhamento local pode ajudar quando não há especialista por perto.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Leve um histórico objetivo</h4>
                    <p>
                      Anote idade aproximada, origem, alimentação, substrato, rotina de limpeza, início
                      e evolução dos sinais. Informe qualquer produto já utilizado. Fotos de fezes, feridas
                      ou caroços e vídeos curtos de espirros, respiração ou alteração na marcha podem ajudar.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Planeje o transporte</h4>
                    <p>
                      Separe uma caixa ventilada e à prova de fugas, forrada com tecido seguro. Evite calor,
                      frio e sol direto. Se houver mais de um rato, pergunte à clínica se a companhia é
                      adequada naquele caso, especialmente quando houver ferimentos ou suspeita de contágio.
                    </p>
                  </div>
                </li>
              </ol>
              <div className="g-note info">
                <span className="g-note-label">Organização ajuda</span>
                <p>
                  Mantenha no celular o contato da clínica, um resumo do histórico de cada rato e
                  registros de peso. Em uma consulta, peça instruções claras sobre medicação prescrita,
                  retorno, sinais de piora e cuidados ambientais.
                </p>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">07 — Cuidado contínuo</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                Cuidar da saúde começa por conhecer o comportamento habitual de cada rato e manter um
                ambiente limpo, ventilado e seguro. Observação diária, pesagem periódica e quarentena
                de novos integrantes tornam o cuidado mais preventivo e menos reativo.
              </p>
              <p>
                Diante de mudanças persistentes, procure um veterinário de animais exóticos ou pequenos
                mamíferos. Dificuldade respiratória, letargia extrema, recusa de comida e água, sangramento,
                convulsão ou perda de equilíbrio pedem atendimento urgente. Informação ajuda a reconhecer
                sinais, mas não substitui exame, diagnóstico e tratamento individualizado.
              </p>
              <h3>Recursos relacionados</h3>
              <div className="g-chips">
                <Link className="g-chip" to="/habitacao">Habitação: ambiente, ventilação e superfícies seguras</Link>
                <Link className="g-chip" to="/alimentacao">Alimentação e nutrição para ratos Twister</Link>
                <Link className="g-chip" to="/artigos/cheira-mal">Rato Twister cheira mal? Como evitar odores na gaiola</Link>
                <Link className="g-chip" to="/artigos/apresentar-rato">Como apresentar um rato novo para o grupo</Link>
                <Link className="g-chip" to="/artigos/primeiros-dias">Primeiros dias com seu rato Twister</Link>
                <Link className="g-chip" to="/artigos/limpar-gaiola">Como limpar a gaiola com segurança</Link>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Porfirina é sangue?</h3>
              <p>
                Não. A porfirina é uma secreção avermelhada produzida pela glândula harderiana e
                pode aparecer ao redor dos olhos e do nariz, assemelhando-se a sangue. Pequenas
                quantidades podem ser removidas durante a higiene normal. Excesso persistente pode
                acompanhar estresse, irritação ou doença e merece observação; sangramento verdadeiro,
                feridas ou outros sinais exigem avaliação veterinária.
              </p>

              <h3>Rato espirrando é sempre doença?</h3>
              <p>
                Não necessariamente. Um espirro isolado pode ocorrer por poeira ou partículas no
                ambiente. Espirros frequentes, persistentes ou acompanhados de chiado, porfirina em
                excesso, apatia, perda de apetite ou esforço respiratório não devem ser ignorados.
                Corrija irritantes ambientais e procure orientação veterinária; respiração ofegante
                ou de boca aberta é emergência.
              </p>

              <h3>Caroço em rato é sempre câncer?</h3>
              <p>
                Não. Tumores são comuns, sobretudo os mamários em fêmeas e em ratos mais velhos,
                mas abscessos, cistos e outras alterações também podem formar caroços. A aparência
                não permite confirmar a causa. Registre tamanho e evolução e agende avaliação precoce,
                sem apertar ou furar a massa.
              </p>

              <h3>Posso medicar meu rato em casa?</h3>
              <p>
                Você deve administrar apenas o tratamento prescrito para aquele rato, seguindo exatamente
                as orientações do veterinário. Não use medicamentos humanos, produtos de cães ou gatos,
                sobras de outras consultas ou recomendações de fóruns. Peso, espécie, causa do problema
                e condição geral influenciam a escolha e a segurança do tratamento.
              </p>

              <h3>Quanto custa uma consulta de exótico no Brasil?</h3>
              <p>
                Como referência ampla e aproximada, a consulta pode variar de cerca de
                <strong> R$ 150 a R$ 400</strong>, mas há valores fora dessa faixa conforme cidade,
                clínica, experiência do profissional e horário. Plantões, exames, procedimentos e
                internação costumam ser cobrados separadamente. Confirme os valores antes de ir, sem
                adiar uma emergência por falta de informação.
              </p>

              <h3>A quarentena de 2 semanas elimina todo risco de contágio?</h3>
              <p>
                Não elimina todo risco, mas é uma medida importante para observar sinais antes do
                contato com o grupo. Ela precisa ser acompanhada de separação real, higiene entre
                manejos e não compartilhamento de acessórios. Qualquer alteração durante o período
                justifica orientação veterinária antes de avançar para a apresentação.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo7
