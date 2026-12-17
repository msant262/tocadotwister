import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import Card from '../../components/Card/Card'
import HighlightBox from '../../components/HighlightBox/HighlightBox'
import './Artigos.css'

const Artigo7 = () => {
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
    }
  }, [])

  return (
    <div className="page-artigo">
      <section className="artigo-hero" ref={heroRef}>
        <Container>
          <div className="artigo-hero-content">
            <div className="artigo-category">Saúde</div>
            <h1 className="artigo-hero-title">Doenças comuns em Ratos Twister: sinais, prevenção e quando ir ao veterinário</h1>
            <p className="artigo-hero-meta">
              Publicado em: 17/12/2026 | 
              Tempo de leitura: 10 minutos
            </p>
          </div>
        </Container>
      </section>
      <Container>
        <article className="artigo">
          <div className="artigo-content" ref={contentRef}>
            <Card>
              <p className="artigo-intro">
                Reconhecer cedo uma mudança de comportamento, apetite ou respiração faz 
                diferença no cuidado de ratos Twister. Eles podem disfarçar desconforto, 
                e alguns sinais aparentemente discretos merecem avaliação. Este guia reúne 
                problemas comuns, cuidados preventivos e critérios claros para buscar ajuda.
              </p>

              <h2>Resumo rápido</h2>
              <HighlightBox variant="info" icon="📋">
                <ul>
                  <li>Observe diariamente respiração, apetite, fezes, pelagem, patas e comportamento.</li>
                  <li>Espirros frequentes, chiado e excesso de porfirina pedem atenção, mas não definem um diagnóstico sozinhos.</li>
                  <li>Caroços devem ser examinados precocemente; nem todo caroço é câncer.</li>
                  <li>Respiração de boca aberta, letargia extrema, convulsão ou sangramento são emergências.</li>
                  <li>Ambiente ventilado, substrato sem poeira, boa alimentação e quarentena ajudam a prevenir problemas.</li>
                  <li>Não medique por conta própria: procure um veterinário de animais exóticos ou pequenos mamíferos.</li>
                </ul>
              </HighlightBox>

              <HighlightBox variant="warning" icon="⚠️">
                <p>
                  <strong>IMPORTANTE:</strong> este guia é informativo e não substitui avaliação 
                  veterinária. Somente um profissional pode examinar seu rato, investigar a causa 
                  e indicar tratamento. Prefira um veterinário de animais exóticos ou pequenos 
                  mamíferos com experiência em ratos. Não use medicamentos humanos, sobras de 
                  prescrições ou produtos de outros animais sem orientação profissional.
                </p>
              </HighlightBox>

              <h2>Como perceber que algo mudou?</h2>
              <p>
                O ponto de comparação mais útil é o padrão habitual do seu rato. Um animal que 
                sempre foi ativo e passa a ficar encolhido, deixa de aceitar petiscos ou apresenta 
                pelagem arrepiada merece observação cuidadosa. Alterações discretas podem aparecer 
                antes de sinais mais evidentes.
              </p>
              <p>
                Reserve alguns minutos por dia para observar cada rato sem perturbá-lo e, depois, 
                durante a interação. Anotar mudanças ajuda a perceber evolução e fornece informações 
                objetivas ao veterinário.
              </p>

              <div className="comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th>O que observar</th>
                      <th>Como acompanhar</th>
                      <th>O que merece atenção</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Respiração</strong></td>
                      <td>Observe em repouso, sem assustar o rato</td>
                      <td>Chiado, esforço, frequência muito alta ou boca aberta</td>
                    </tr>
                    <tr>
                      <td><strong>Comportamento</strong></td>
                      <td>Compare atividade e interação com o habitual</td>
                      <td>Isolamento, apatia, cambalear ou falta de resposta</td>
                    </tr>
                    <tr>
                      <td><strong>Alimentação</strong></td>
                      <td>Veja se come, bebe e consegue segurar alimentos</td>
                      <td>Recusa, dificuldade para mastigar ou perda de peso</td>
                    </tr>
                    <tr>
                      <td><strong>Corpo e pelagem</strong></td>
                      <td>Apalpe suavemente durante o manejo habitual</td>
                      <td>Caroços, feridas, crostas, coceira ou pelos arrepiados</td>
                    </tr>
                    <tr>
                      <td><strong>Fezes e urina</strong></td>
                      <td>Observe a bandeja e o substrato na limpeza</td>
                      <td>Diarreia, sangue, ausência de fezes ou mudança persistente</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Doenças e problemas de saúde mais comuns</h2>
              <p>
                Os sinais abaixo ajudam a organizar a observação, mas diferentes doenças podem 
                se parecer. Evite concluir a causa apenas pela aparência: o exame veterinário é 
                o que orienta os próximos passos.
              </p>

              <div className="problem-signs">
                <div className="problem-card">
                  <div className="problem-icon">🫁</div>
                  <h3>Problemas respiratórios</h3>
                  <p>
                    Doenças respiratórias estão entre os motivos mais comuns de consulta em ratos. 
                    O micoplasma é frequente nessa espécie e pode participar de quadros respiratórios, 
                    mas outros agentes e irritantes ambientais também podem estar envolvidos.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Espirros frequentes ou persistentes</li>
                      <li>Porfirina em excesso: secreção avermelhada ao redor dos olhos ou do nariz, que não é sangue</li>
                      <li>Chiado, estalos, respiração rápida ou ofegante</li>
                      <li>Pelagem arrepiada, apatia ou redução do apetite</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> retire fontes de poeira e odores fortes, verifique 
                    ventilação e limpeza e agende avaliação se os sinais forem frequentes ou persistentes. 
                    Estresse, superlotação e higiene inadequada podem favorecer piora. Respiração ofegante 
                    ou de boca aberta exige atendimento urgente.
                  </div>
                </div>

                <div className="problem-card">
                  <div className="problem-icon">🔎</div>
                  <h3>Tumores e outros caroços</h3>
                  <p>
                    Massas sob a pele são comuns, especialmente em ratos mais velhos. Tumores 
                    mamários ocorrem com frequência em fêmeas, embora caroços também possam surgir 
                    em machos e tenham outras causas, como abscessos ou cistos.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Caroço novo, aumento de volume ou mudança de textura</li>
                      <li>Massa na região das mamas, axilas, abdômen ou outras partes do corpo</li>
                      <li>Ferida sobre o caroço, desconforto ou dificuldade de locomoção</li>
                      <li>Perda de peso ou mudança de comportamento, que também merecem investigação</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> fotografe com uma referência de tamanho, registre 
                    quando percebeu e procure avaliação precoce. Não aperte, fure ou tente drenar. 
                    Quanto antes a massa for examinada, mais opções poderão ser discutidas, conforme 
                    idade, localização e condição geral do rato.
                  </div>
                </div>

                <div className="problem-card">
                  <div className="problem-icon">🪲</div>
                  <h3>Ácaros e outros ectoparasitas</h3>
                  <p>
                    Parasitas externos, como ácaros e piolhos, podem causar irritação intensa. 
                    Nem sempre são visíveis a olho nu, e coceira também pode ter outras origens.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Coceira frequente e pequenas feridas ou crostas</li>
                      <li>Lesões especialmente no pescoço, ombros, costas ou cabeça</li>
                      <li>Queda localizada de pelos e pele irritada</li>
                      <li>Inquietação ou piora das lesões pelo próprio coçar</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> procure o veterinário para identificar a causa e 
                    orientar o manejo do animal e do ambiente. Não aplique produtos antipulgas de 
                    cães ou gatos, inseticidas domésticos ou receitas caseiras. Enquanto aguarda, 
                    mantenha o ambiente limpo e evite compartilhar tecidos e acessórios entre grupos.
                  </div>
                </div>

                <div className="problem-card">
                  <div className="problem-icon">🐾</div>
                  <h3>Pododermatite</h3>
                  <p>
                    A pododermatite é uma inflamação nas patas que pode evoluir para feridas e 
                    infecção. Superfícies ásperas, pisos de grade, umidade, sujeira, atrito e 
                    excesso de peso podem contribuir para o problema.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Vermelhidão, inchaço ou calosidades nas solas</li>
                      <li>Crostas, feridas abertas ou secreção</li>
                      <li>Relutância para andar, apoiar uma pata ou escalar</li>
                      <li>Dor aparente ao toque e lambedura excessiva</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> ofereça imediatamente superfícies lisas, secas, 
                    macias e fáceis de limpar, sem deixar o rato sobre substrato úmido. Solicite 
                    avaliação veterinária, principalmente se houver ferida, inchaço ou dificuldade 
                    para andar. Não estoure crostas nem use pomadas sem orientação.
                  </div>
                </div>

                <div className="problem-card">
                  <div className="problem-icon">🦷</div>
                  <h3>Problemas dentários</h3>
                  <p>
                    Os incisivos dos ratos crescem continuamente e precisam de desgaste. Alinhamento 
                    inadequado, lesões e outras alterações podem causar crescimento excessivo; apenas 
                    oferecer algo para roer não corrige todo problema dentário.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Dificuldade para comer, deixar alimentos cair ou demorar muito para mastigar</li>
                      <li>Incisivos muito longos, quebrados, tortos ou desalinhados</li>
                      <li>Perda de peso, salivação ou sujeira ao redor da boca</li>
                      <li>Preferência repentina apenas por alimentos macios</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> mantenha brinquedos de roer seguros e uma dieta 
                    apropriada, mas procure avaliação diante desses sinais. Não corte os dentes em 
                    casa: há risco de fratura, dor e lesão na boca. O veterinário também verificará 
                    se existe uma causa por trás do desgaste inadequado.
                  </div>
                </div>

                <div className="problem-card">
                  <div className="problem-icon">🥣</div>
                  <h3>Diarreia e problemas digestivos</h3>
                  <p>
                    Mudanças bruscas de alimentação, excesso de petiscos e dieta inadequada podem 
                    alterar as fezes. Infecções, parasitas e outras doenças também são possibilidades, 
                    especialmente quando a diarreia persiste ou vem acompanhada de outros sinais.
                  </p>
                  <div className="problem-details">
                    <strong>Sinais:</strong>
                    <ul>
                      <li>Fezes muito moles ou líquidas, repetidas ou persistentes</li>
                      <li>Sujeira ao redor do ânus e odor diferente do habitual</li>
                      <li>Redução de apetite, apatia, abdômen desconfortável ou perda de peso</li>
                      <li>Sangue nas fezes ou recusa de água, que exigem atendimento imediato</li>
                    </ul>
                  </div>
                  <div className="problem-action">
                    <strong>O que fazer:</strong> mantenha água fresca disponível, suspenda petiscos 
                    e alimentos recém-introduzidos sem trocar abruptamente a base da dieta, e contate 
                    o veterinário. Ratos podem se desidratar rapidamente. Leve uma amostra ou foto 
                    recente das fezes se o profissional orientar; não ofereça antidiarreicos por conta própria.
                  </div>
                </div>
              </div>

              <h2>Sinais de alerta: quando procurar atendimento urgente?</h2>
              <p>
                Não aguarde todos os sinais aparecerem nem espere piorar para pedir orientação. 
                Se houver um atendimento de referência, ligue enquanto se prepara para o transporte 
                e descreva exatamente o que está observando.
              </p>

              <HighlightBox variant="danger" icon="🚨">
                <p>
                  <strong>PROCURE UM VETERINÁRIO IMEDIATAMENTE</strong> se o rato apresentar 
                  respiração ofegante ou com a boca aberta, letargia extrema, não comer ou beber, 
                  sangramento, convulsão ou andar cambaleante. Dificuldade respiratória é sempre urgente.
                </p>
              </HighlightBox>

              <div className="symptoms-grid">
                <div className="symptom-card severe">
                  <div className="symptom-icon">🚨</div>
                  <h3>Emergência</h3>
                  <ul>
                    <li>Respiração ofegante, muito esforçada ou com a boca aberta</li>
                    <li>Letargia extrema, colapso ou pouca resposta ao ambiente</li>
                    <li>Não comer ou beber, principalmente com piora rápida ou outros sinais</li>
                    <li>Sangramento, ferimento extenso ou sangue nas fezes ou urina</li>
                    <li>Convulsão, perda de consciência ou movimentos involuntários intensos</li>
                    <li>Andar cambaleante, cair, girar ou perder o equilíbrio</li>
                  </ul>
                </div>

                <div className="symptom-card moderate">
                  <div className="symptom-icon">⚠️</div>
                  <h3>Não adie a avaliação</h3>
                  <ul>
                    <li>Espirros frequentes, chiado ou porfirina persistente</li>
                    <li>Diarreia repetida, mesmo que o rato ainda esteja ativo</li>
                    <li>Caroço novo ou que esteja crescendo</li>
                    <li>Feridas nas patas, coceira com lesões ou dor para se movimentar</li>
                    <li>Dificuldade para comer ou perda de peso progressiva</li>
                    <li>Mudança de comportamento que persista ou se intensifique</li>
                  </ul>
                </div>
              </div>

              <div className="cleaning-tips">
                <h4>Durante o transporte:</h4>
                <ul>
                  <li>Use uma caixa de transporte segura, ventilada e com material macio e sem fios soltos.</li>
                  <li>Reduza manejo, ruído e movimentos desnecessários, mantendo temperatura confortável.</li>
                  <li>Não force comida ou água se houver dificuldade respiratória, alteração de consciência ou engasgo.</li>
                  <li>Não administre nenhum medicamento para tentar resolver o quadro antes da avaliação.</li>
                </ul>
              </div>

              <h2>Prevenção no dia a dia</h2>
              <p>
                Nem toda doença pode ser evitada, mas bons cuidados reduzem riscos e facilitam a 
                identificação precoce de alterações. Consistência importa mais do que medidas 
                ocasionais ou produtos milagrosos.
              </p>

              <div className="prevention-tips">
                <div className="prevention-card">
                  <div className="prevention-icon">🧹</div>
                  <h3>Rotina de limpeza</h3>
                  <p>
                    Remova diariamente pontos úmidos e sujos e faça limpezas completas com frequência 
                    adequada ao grupo e à gaiola. Acúmulo de urina aumenta a amônia, que irrita as vias 
                    respiratórias. Enxágue produtos de limpeza e deixe tudo secar antes de recolocar os ratos.
                  </p>
                </div>

                <div className="prevention-card">
                  <div className="prevention-icon">🌾</div>
                  <h3>Substrato seguro e sem poeira</h3>
                  <p>
                    Prefira opções absorventes e de baixa poeira, como papel ou celulose adequados 
                    para animais. <strong>Nunca use pinho ou cedro.</strong> Evite também substratos 
                    perfumados, muito empoeirados ou úmidos, e mantenha boa ventilação sem correntes diretas de ar.
                  </p>
                </div>

                <div className="prevention-card">
                  <div className="prevention-icon">🍽️</div>
                  <h3>Alimentação de qualidade</h3>
                  <p>
                    Ofereça alimentação completa apropriada para ratos, água limpa e complementos 
                    seguros com moderação. Introduza mudanças gradualmente e evite excesso de gordura, 
                    açúcar e petiscos, que prejudicam a condição corporal e o equilíbrio digestivo.
                  </p>
                </div>

                <div className="prevention-card">
                  <div className="prevention-icon">🏠</div>
                  <h3>Quarentena de novos ratos</h3>
                  <p>
                    Mantenha todo rato novo separado do grupo por <strong>2 semanas</strong> antes de 
                    iniciar a apresentação, em outro cômodo quando possível. Não compartilhe acessórios, 
                    lave as mãos entre os manejos e observe respiração, fezes, pele e apetite. Sinais de 
                    doença pedem avaliação e podem exigir orientação para ampliar o período.
                  </p>
                </div>

                <div className="prevention-card">
                  <div className="prevention-icon">👀</div>
                  <h3>Observação diária</h3>
                  <p>
                    Veja se todos comem, bebem, se movem e interagem normalmente. Aproveite o contato 
                    habitual para examinar suavemente olhos, nariz, pelagem, patas, dentes visíveis 
                    e possíveis caroços, sem forçar o animal nem transformar a inspeção em uma luta.
                  </p>
                </div>

                <div className="prevention-card">
                  <div className="prevention-icon">⚖️</div>
                  <h3>Pesagem periódica</h3>
                  <p>
                    Pese cada rato regularmente, na mesma balança e em condições semelhantes, e registre 
                    os valores. A tendência ao longo do tempo costuma ser mais informativa que um número 
                    isolado. Perda progressiva, ganho rápido ou mudança acompanhada de outros sinais merece avaliação.
                  </p>
                </div>
              </div>

              <h3>Checklist de prevenção</h3>
              <div className="checklist">
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check1" />
                  <label htmlFor="saude-check1">Removi pontos úmidos e verifiquei água e alimentação hoje</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check2" />
                  <label htmlFor="saude-check2">Observei respiração, atividade, apetite e fezes de cada rato</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check3" />
                  <label htmlFor="saude-check3">O substrato está seco, sem poeira e livre de pinho ou cedro</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check4" />
                  <label htmlFor="saude-check4">As plataformas e áreas de descanso são lisas, limpas e seguras</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check5" />
                  <label htmlFor="saude-check5">Há itens seguros para roer e enriquecimento ambiental</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check6" />
                  <label htmlFor="saude-check6">As pesagens e alterações observadas estão registradas</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check7" />
                  <label htmlFor="saude-check7">Novos ratos cumprirão 2 semanas de quarentena antes da apresentação</label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="saude-check8" />
                  <label htmlFor="saude-check8">Tenho o contato de um veterinário de exóticos e uma caixa de transporte</label>
                </div>
              </div>

              <h2>Como encontrar veterinário de exóticos no Brasil</h2>
              <p>
                O ideal é localizar o profissional antes de uma urgência. Nem toda clínica atende 
                ratos, e disponibilidade varia bastante entre cidades. Ao ligar, confirme explicitamente 
                o atendimento de pequenos mamíferos e pergunte sobre horários de emergência.
              </p>

              <div className="emergency-steps">
                <div className="emergency-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Use termos de busca específicos</h3>
                    <p>
                      Pesquise por <strong>“veterinário de animais exóticos”</strong>, 
                      <strong>“veterinário de pequenos mamíferos”</strong> e “atendimento para ratos”, 
                      incluindo sua cidade. Confirme por telefone se o profissional tem experiência com a espécie.
                    </p>
                  </div>
                </div>

                <div className="emergency-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Consulte redes profissionais</h3>
                    <p>
                      Procure diretórios de sociedades e associações de veterinários de animais selvagens 
                      e exóticos, além de indicação do CRMV regional, hospitais veterinários universitários 
                      e resgates responsáveis. Um encaminhamento local pode ajudar quando não há especialista por perto.
                    </p>
                  </div>
                </div>

                <div className="emergency-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Leve um histórico objetivo</h3>
                    <p>
                      Anote idade aproximada, origem, alimentação, substrato, rotina de limpeza, início 
                      e evolução dos sinais. Informe qualquer produto já utilizado. Fotos de fezes, feridas 
                      ou caroços e vídeos curtos de espirros, respiração ou alteração na marcha podem ajudar.
                    </p>
                  </div>
                </div>

                <div className="emergency-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Planeje o transporte</h3>
                    <p>
                      Separe uma caixa ventilada e escape-proof, forrada com tecido seguro. Evite calor, 
                      frio e sol direto. Se houver mais de um rato, pergunte à clínica se a companhia é 
                      adequada naquele caso, especialmente quando houver ferimentos ou suspeita de contágio.
                    </p>
                  </div>
                </div>
              </div>

              <HighlightBox variant="info" icon="💡">
                <p>
                  <strong>Organização ajuda:</strong> mantenha no celular o contato da clínica, 
                  um resumo do histórico de cada rato e registros de peso. Em uma consulta, peça 
                  instruções claras sobre medicação prescrita, retorno, sinais de piora e cuidados ambientais.
                </p>
              </HighlightBox>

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

              <h2>Conclusão</h2>
              <p>
                Cuidar da saúde de ratos Twister começa por conhecer o comportamento habitual de 
                cada um e manter um ambiente limpo, ventilado e seguro. Observação diária, pesagem 
                periódica e quarentena de novos integrantes tornam o cuidado mais preventivo e menos reativo.
              </p>
              <p>
                Diante de mudanças persistentes, procure um veterinário de animais exóticos ou pequenos 
                mamíferos. Dificuldade respiratória, letargia extrema, recusa de comida e água, sangramento, 
                convulsão ou perda de equilíbrio pedem atendimento urgente. Informação ajuda a reconhecer 
                sinais, mas não substitui exame, diagnóstico e tratamento individualizado.
              </p>

              <div className="related-resources">
                <h3>Recursos Relacionados</h3>
                <ul>
                  <li>
                    <Link to="/habitacao">Habitação: ambiente, ventilação e superfícies seguras</Link>
                  </li>
                  <li>
                    <Link to="/alimentacao">Alimentação e nutrição para ratos Twister</Link>
                  </li>
                  <li>
                    <Link to="/artigos/cheira-mal">Rato Twister cheira mal? Como evitar odores na gaiola</Link>
                  </li>
                  <li>
                    <Link to="/artigos/apresentar-rato">Como apresentar um rato novo para o grupo</Link>
                  </li>
                  <li>
                    <Link to="/artigos/primeiros-dias">Primeiros dias com seu rato Twister</Link>
                  </li>
                  <li>
                    <Link to="/artigos/limpar-gaiola">Como limpar a gaiola com segurança</Link>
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

export default Artigo7
