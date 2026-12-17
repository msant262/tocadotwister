import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import Card from '../../components/Card/Card'
import HighlightBox from '../../components/HighlightBox/HighlightBox'
import './Artigos.css'
const Artigo8 = () => {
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
            <div className="artigo-category">Cuidados Básicos</div>
            <h1 className="artigo-hero-title">Primeiros dias com seu Rato Twister: checklist completo do novo tutor</h1>
            <p className="artigo-hero-meta">
              Publicado em: 17/12/2026 | 
              Tempo de leitura: 8 minutos
            </p>
          </div>
        </Container>
      </section>
      <Container>
        <article className="artigo">
          <div className="artigo-content" ref={contentRef}>
            <Card>
              <p className="artigo-intro">
                A chegada de ratos Twister à sua casa é emocionante, mas também é uma grande
                mudança para eles. Um ambiente preparado, uma rotina tranquila e bastante
                paciência ajudam a transformar os primeiros dias em uma experiência segura.
                Este checklist reúne o que comprar, o que fazer na chegada e como construir
                confiança sem apressar seus novos companheiros.
              </p>
              <HighlightBox variant="info" icon="📋">
                <p><strong>Resumo rápido</strong></p>
                <ul>
                  <li>Monte a gaiola completa antes de buscar os ratos e planeje receber pelo menos dois.</li>
                  <li>Ofereça água, a mesma ração já consumida e esconderijos desde o primeiro momento.</li>
                  <li>No dia 1, priorize silêncio, luz suave e exploração livre; evite pegar os ratos.</li>
                  <li>Nos dias seguintes, mantenha horários previsíveis, limpeza pontual e conversas calmas.</li>
                  <li>Use petiscos pequenos para aproximação, mas deixe cada rato decidir quando interagir.</li>
                  <li>Dificuldade para respirar, recusa de comida ou água e prostração exigem avaliação veterinária.</li>
                </ul>
              </HighlightBox>
              <h2>Antes de chegar: o essencial</h2>
              <p>
                O melhor momento para resolver compras e montagem é antes da adoção. Chegar com
                os ratos e só então montar o espaço prolonga o transporte, aumenta o estresse e
                pode levar a improvisos inseguros. Deixe tudo limpo, seco, estável e funcionando.
              </p>
              <div className="checklist">
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-gaiola" />
                  <label htmlFor="essencial-gaiola">
                    <strong>Gaiola adequada:</strong> calcule pelo menos 0,5 m³ por rato, com
                    boa ventilação, portas seguras e espaço vertical aproveitável. Para a dupla
                    mínima, isso significa pelo menos 1 m³ no total.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-companhia" />
                  <label htmlFor="essencial-companhia">
                    <strong>Companhia da mesma espécie:</strong> programe-se para ter no mínimo
                    dois ratos compatíveis. Interação humana não substitui a vida em grupo.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-substrato" />
                  <label htmlFor="essencial-substrato">
                    <strong>Substrato seguro e com pouca poeira:</strong> prefira opções à base
                    de celulose ou papel apropriadas para roedores. Não use pinho ou cedro,
                    nem produtos perfumados.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-racao" />
                  <label htmlFor="essencial-racao">
                    <strong>Ração extrusada de qualidade:</strong> escolha uma formulação própria
                    para ratos e peça ao criador ou resgate uma pequena quantidade da ração atual.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-agua" />
                  <label htmlFor="essencial-agua">
                    <strong>Bebedouro testado e comedouro pesado:</strong> confira se a válvula
                    libera água e se os ratos conseguem alcançá-la. Um segundo ponto de água é útil.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-tocas" />
                  <label htmlFor="essencial-tocas">
                    <strong>Esconderijos e tocas:</strong> ofereça mais de uma opção, com espaço
                    para os companheiros descansarem juntos ou separados quando quiserem.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-roer" />
                  <label htmlFor="essencial-roer">
                    <strong>Brinquedos seguros para roer:</strong> madeira própria para roedores,
                    papelão sem tinta ou cola excessiva e itens comerciais seguros ajudam no desgaste
                    natural dos dentes e no enriquecimento.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-transporte" />
                  <label htmlFor="essencial-transporte">
                    <strong>Caixa de transporte:</strong> escura por dentro, ventilada, bem fechada
                    e forrada com material absorvente seguro, sem objetos soltos que possam machucar.
                  </label>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" id="essencial-veterinario" />
                  <label htmlFor="essencial-veterinario">
                    <strong>Contato veterinário:</strong> localize previamente um profissional que
                    atenda animais exóticos e confirme os horários de emergência.
                  </label>
                </div>
              </div>
              <HighlightBox variant="warning" icon="🏠">
                <p>
                  <strong>Não confunda tamanho com quantidade de acessórios.</strong> Uma gaiola
                  pequena continua inadequada mesmo cheia de plataformas. Posicione-a em local
                  ventilado, sem sol direto, correntes de ar fortes, fumaça, aromatizadores ou
                  acesso de outros animais da casa.
                </p>
              </HighlightBox>
              <h2>Checklist de compras</h2>
              <p>
                Os itens essenciais garantem segurança e conforto imediatos. Os opcionais podem
                entrar aos poucos, depois que você conhecer as preferências do grupo. Disponibilidade
                e preços variam bastante entre regiões, por isso compare pet shops físicos, lojas
                especializadas em roedores e marketplaces com vendedores bem avaliados.
              </p>
              <div className="comparison-table">
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Prioridade</th>
                      <th>O que verificar</th>
                      <th>Onde encontrar no Brasil</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Gaiola grande e ventilada</strong></td>
                      <td>Essencial</td>
                      <td>0,5 m³ por rato, grades firmes, travessões e plataformas seguros</td>
                      <td>Lojas especializadas, marketplaces e fabricantes artesanais; confira medidas reais</td>
                    </tr>
                    <tr>
                      <td><strong>Substrato de celulose ou papel</strong></td>
                      <td>Essencial</td>
                      <td>Baixa poeira, sem perfume e sem pinho ou cedro</td>
                      <td>Pet shops, agropecuárias e lojas on-line; leia a composição da embalagem</td>
                    </tr>
                    <tr>
                      <td><strong>Ração extrusada para ratos</strong></td>
                      <td>Essencial</td>
                      <td>Formulação adequada à espécie, validade e armazenamento correto</td>
                      <td>Lojas especializadas e importadores; peça orientação ao resgate ou veterinário</td>
                    </tr>
                    <tr>
                      <td><strong>Bebedouro e comedouro</strong></td>
                      <td>Essencial</td>
                      <td>Válvula sem vazamento, fácil higienização e pote difícil de virar</td>
                      <td>Pet shops físicos e on-line; vidro ou cerâmica costumam facilitar a limpeza</td>
                    </tr>
                    <tr>
                      <td><strong>Tocas e camas</strong></td>
                      <td>Essencial</td>
                      <td>Sem fios soltos, peças pequenas destacáveis ou tintas inadequadas</td>
                      <td>Pet shops, artesãos de itens para ratos ou papelão limpo feito em casa</td>
                    </tr>
                    <tr>
                      <td><strong>Caixa de transporte</strong></td>
                      <td>Essencial</td>
                      <td>Ventilação, trava confiável, interior protegido da luz intensa</td>
                      <td>Pet shops e marketplaces; escolha tamanho compatível com uma viagem curta</td>
                    </tr>
                    <tr>
                      <td><strong>Brinquedos de roer</strong></td>
                      <td>Essencial</td>
                      <td>Materiais não tóxicos, sem verniz, lascas perigosas ou tratamento químico</td>
                      <td>Lojas para roedores e opções caseiras de papelão sem impressão excessiva</td>
                    </tr>
                    <tr>
                      <td><strong>Redes e cordas de escalada</strong></td>
                      <td>Opcional no início</td>
                      <td>Fixação firme, tramas que não prendam dedos e altura com queda protegida</td>
                      <td>Artesãos especializados e lojas on-line; instale sem bloquear acessos</td>
                    </tr>
                    <tr>
                      <td><strong>Brinquedos de forrageamento</strong></td>
                      <td>Opcional no início</td>
                      <td>Fáceis de limpar e sem aberturas que prendam cabeça ou patas</td>
                      <td>Lojas especializadas ou versões caseiras com rolos e caixas de papelão</td>
                    </tr>
                    <tr>
                      <td><strong>Bebedouro reserva</strong></td>
                      <td>Opcional recomendado</td>
                      <td>Funcionamento independente do primeiro bebedouro</td>
                      <td>Pet shops; útil caso uma válvula falhe ou um rato monopolize o recurso</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Não é necessário comprar todos os enfeites de uma vez. Alguns itens simples, como
                caixas de papelão limpas, já oferecem exploração e abrigo. Reserve parte do orçamento
                para substrato, alimentação e atendimento veterinário, que são despesas contínuas.
              </p>
              <h2>Dia 1: a chegada</h2>
              <p>
                Durante o transporte e nas primeiras horas, menos estímulo é mais. Os ratos acabaram
                de deixar cheiros, sons e companheiros conhecidos. O objetivo deste dia não é criar
                intimidade com você, mas permitir que eles reconheçam o novo espaço como seguro.
              </p>
              <div className="emergency-steps">
                <div className="emergency-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Transporte com estabilidade</h3>
                    <p>
                      Use a caixa escura e ventilada, apoiada em superfície estável e protegida de
                      sol direto, calor, frio e ruídos intensos. Não a abra durante o trajeto para
                      mostrar os ratos nem ofereça alimentos soltos que possam rolar e assustá-los.
                    </p>
                  </div>
                </div>
                <div className="emergency-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Leve a caixa até a gaiola pronta</h3>
                    <p>
                      Confirme antes que portas, bandejas, bebedouro, comida, substrato e tocas estão
                      no lugar. Abra a caixa junto à entrada ou dentro da gaiola e deixe os ratos
                      saírem no próprio ritmo, sem sacudir nem despejá-los.
                    </p>
                  </div>
                </div>
                <div className="emergency-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Permita exploração em silêncio</h3>
                    <p>
                      Afaste visitas, reduza a movimentação e mantenha cães, gatos e crianças longe.
                      Fale baixo apenas quando necessário. Alguns ratos exploram imediatamente;
                      outros procuram abrigo e permanecem imóveis. As duas reações podem ser normais.
                    </p>
                  </div>
                </div>
                <div className="emergency-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Evite pegar ou perseguir</h3>
                    <p>
                      Mesmo com boa intenção, retirar um rato da toca no primeiro dia pode reforçar
                      o medo. Não tente colocá-lo no colo, beijar ou passar de mão em mão. Observe
                      de fora e deixe o contato para quando houver mais segurança.
                    </p>
                  </div>
                </div>
                <div className="emergency-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h3>Mantenha conforto e recursos disponíveis</h3>
                    <p>
                      Use luz ambiente suave, sem escuridão total permanente nem claridade direta.
                      Deixe água fresca e a alimentação habitual acessíveis. Verifique discretamente
                      se todos conseguem chegar aos recursos e se o bebedouro funciona.
                    </p>
                  </div>
                </div>
              </div>
              <HighlightBox variant="info" icon="🌙">
                <p>
                  <strong>Esconder-se não é rejeição pessoal.</strong> É uma estratégia natural de
                  proteção. Dê tempo para que os ratos observem sua voz, seus movimentos e a rotina
                  da casa sem precisar corresponder a nenhuma expectativa.
                </p>
              </HighlightBox>
              <h2>Dias 2 a 7: criando rotina</h2>
              <p>
                Previsibilidade reduz incertezas. Não é preciso seguir um cronograma rígido ao
                minuto, mas repetir cuidados em horários semelhantes ajuda os ratos a entender o
                que acontecerá. Reserve alguns momentos por dia para observar sem interferir.
              </p>
              <div className="phases-timeline">
                <div className="phase-card">
                  <div className="phase-header">
                    <div className="phase-number">1</div>
                    <div className="phase-title">
                      <h3>Alimentação e água</h3>
                      <span className="phase-duration">Todos os dias</span>
                    </div>
                  </div>
                  <div className="phase-content">
                    <p>
                      Ofereça a ração nos horários escolhidos e renove a água diariamente. No início,
                      mantenha a dieta anterior enquanto faz qualquer troca gradual. Retire restos de
                      alimentos frescos antes que estraguem e lave o comedouro regularmente.
                    </p>
                    <div className="phase-tip">
                      <strong>Observe o consumo:</strong> ratos podem estocar comida, portanto olhe
                      também dentro das tocas antes de concluir que não comeram nada.
                    </div>
                  </div>
                </div>
                <div className="phase-card">
                  <div className="phase-header">
                    <div className="phase-number">2</div>
                    <div className="phase-title">
                      <h3>Observação tranquila</h3>
                      <span className="phase-duration">Alguns minutos</span>
                    </div>
                  </div>
                  <div className="phase-content">
                    <p>
                      Veja postura, locomoção, pelagem, respiração, apetite, fezes e interação entre
                      companheiros. Permanecer escondido durante parte dos primeiros dias é esperado,
                      especialmente quando há movimento no cômodo. Com o tempo, devem surgir períodos
                      de exploração, higiene, alimentação e descanso junto ao grupo.
                    </p>
                    <div className="phase-warning">
                      <strong>Atenção:</strong> isolamento acompanhado de prostração, falta de apetite,
                      respiração alterada ou pouca reação não deve ser atribuído apenas à timidez.
                    </div>
                  </div>
                </div>
                <div className="phase-card">
                  <div className="phase-header">
                    <div className="phase-number">3</div>
                    <div className="phase-title">
                      <h3>Limpeza pontual</h3>
                      <span className="phase-duration">Conforme necessário</span>
                    </div>
                  </div>
                  <div className="phase-content">
                    <p>
                      Remova substrato molhado, restos perecíveis e sujeira concentrada sem desmontar
                      toda a gaiola diariamente. Uma limpeza completa logo na chegada pode eliminar
                      cheiros que já começavam a trazer familiaridade e gerar agitação desnecessária.
                    </p>
                    <div className="phase-tip">
                      <strong>Equilíbrio:</strong> mantenha o ambiente higiênico, mas preserve itens
                      limpos e secos com o cheiro do grupo quando possível.
                    </div>
                  </div>
                </div>
                <div className="phase-card">
                  <div className="phase-header">
                    <div className="phase-number">4</div>
                    <div className="phase-title">
                      <h3>Conversa e presença</h3>
                      <span className="phase-duration">Sessões curtas</span>
                    </div>
                  </div>
                  <div className="phase-content">
                    <p>
                      Sente-se perto da gaiola e converse com voz baixa e constante. Evite tocar nas
                      grades ou colocar o rosto muito perto. Ler em voz baixa funciona bem: os ratos
                      associam sua presença a momentos calmos, sem obrigação de contato.
                    </p>
                  </div>
                </div>
              </div>
              <h2>Socialização gradual</h2>
              <p>
                A confiança é construída por escolhas repetidas, não pela insistência. Comece quando
                os ratos estiverem comendo, bebendo e explorando com alguma tranquilidade. Um indivíduo
                pode aceitar sua mão no segundo dia enquanto o companheiro precisa de semanas; respeitar
                essa diferença evita que o mais tímido retroceda.
              </p>
              <div className="preparation-steps">
                <div className="prep-card">
                  <div className="prep-number">1</div>
                  <div className="prep-content">
                    <h3>Aproxime a mão sem cobrar contato</h3>
                    <div className="prep-details">
                      <p>
                        Apoie a mão parada perto da porta aberta ou dentro da gaiola por poucos
                        minutos, se isso não provocar fuga. Deixe os ratos cheirarem e afastarem-se
                        quando quiserem. Não mova os dedos atrás deles.
                      </p>
                      <div className="prep-why">
                        <strong>Objetivo:</strong> mostrar que sua mão não captura, encurrala nem
                        retira o rato de seu abrigo.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="prep-card">
                  <div className="prep-number">2</div>
                  <div className="prep-content">
                    <h3>Ofereça petiscos pequenos</h3>
                    <div className="prep-details">
                      <p>
                        Use um alimento seguro que o grupo já conheça. Primeiro deixe o petisco perto
                        da mão; depois ofereça na palma aberta. Não feche os dedos quando o rato se
                        aproximar e não use comida para arrastá-lo para fora da toca.
                      </p>
                      <div className="prep-checklist">
                        <strong>Progressão possível:</strong>
                        <ul>
                          <li>Petisco no chão enquanto sua mão permanece próxima.</li>
                          <li>Petisco na palma, sem tentar acariciar ao mesmo tempo.</li>
                          <li>Toque breve somente se o rato estiver relaxado e aceitar.</li>
                          <li>Contato um pouco mais longo quando ele procurar sua mão espontaneamente.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="prep-card">
                  <div className="prep-number">3</div>
                  <div className="prep-content">
                    <h3>Faça sessões curtas e positivas</h3>
                    <div className="prep-details">
                      <p>
                        Comece com poucos minutos, uma ou duas vezes ao dia, e termine antes de o rato
                        ficar sobrecarregado. O melhor final é uma interação tranquila, não o momento
                        em que ele finalmente consegue escapar.
                      </p>
                      <div className="prep-warning">
                        <strong>Não force colo ou contenção.</strong> Ensinar manuseio para consultas
                        será importante depois, mas deve ser treinado gradualmente e com apoio corporal.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <h3>Sinais de medo e de confiança</h3>
              <div className="behaviors-grid">
                <div className="behavior-card">
                  <div className="behavior-icon">😟</div>
                  <h3>Dê mais espaço se houver</h3>
                  <ul>
                    <li>Fuga rápida, tentativa de se esconder ou congelamento prolongado.</li>
                    <li>Corpo tenso, pelos arrepiados, respiração muito acelerada ou olhos arregalados.</li>
                    <li>Vocalizações de protesto, investidas defensivas ou tentativa de morder.</li>
                    <li>Recusa repetida de petiscos que normalmente seriam aceitos.</li>
                  </ul>
                  <div className="behavior-note">
                    <strong>O que fazer:</strong> interrompa a sessão, volte a uma etapa mais fácil e
                    avalie se existe dor ou doença quando a reação for intensa ou repentina.
                  </div>
                </div>
                <div className="behavior-card">
                  <div className="behavior-icon">🤝</div>
                  <h3>Avance devagar quando houver</h3>
                  <ul>
                    <li>Aproximação voluntária para cheirar mãos, roupas ou a porta da gaiola.</li>
                    <li>Corpo relaxado, exploração, higiene e alimentação na sua presença.</li>
                    <li>Aceitação suave do petisco e retorno para pedir outro.</li>
                    <li>Curiosidade crescente, sem tentativa imediata de fuga.</li>
                  </ul>
                  <div className="behavior-note">
                    <strong>Bom sinal não é pressa:</strong> mantenha sessões previsíveis e continue
                    permitindo que o rato possa se afastar.
                  </div>
                </div>
              </div>
              <h2>Erros comuns do tutor iniciante</h2>
              <p>
                Muitos problemas da primeira semana nascem da ansiedade de fazer tudo perfeito.
                Ajustes simples costumam ser mais eficazes que mudanças constantes. Evite estes deslizes:
              </p>
              <div className="problems-grid">
                <div className="problem-card">
                  <div className="problem-icon">✋</div>
                  <h3>Pegar no primeiro dia</h3>
                  <div className="problem-solution">
                    <p>
                      Retirar o rato da gaiola para acelerar o vínculo pode ensinar que mãos humanas
                      são uma ameaça. Primeiro deixe que ele reconheça o território e se aproxime por
                      vontade própria.
                    </p>
                  </div>
                </div>
                <div className="problem-card">
                  <div className="problem-icon">🥣</div>
                  <h3>Mudar a dieta de repente</h3>
                  <div className="problem-solution">
                    <p>
                      Uma troca abrupta pode causar recusa alimentar e desconforto digestivo. Misture
                      a ração nova à anterior ao longo de <strong>7 a 10 dias</strong>, aumentando
                      gradualmente a proporção da nova e observando apetite e fezes.
                    </p>
                  </div>
                </div>
                <div className="problem-card">
                  <div className="problem-icon">📏</div>
                  <h3>Escolher uma gaiola pequena</h3>
                  <div className="problem-solution">
                    <p>
                      Gaiolas vendidas como adequadas nem sempre oferecem o espaço necessário. Confira
                      o volume real, a ventilação e a possibilidade de exercício antes da compra; não
                      planeje uma substituição urgente para depois da chegada.
                    </p>
                  </div>
                </div>
                <div className="problem-card">
                  <div className="problem-icon">💔</div>
                  <h3>Deixar um rato sozinho</h3>
                  <div className="problem-solution">
                    <p>
                      Ratos precisam de companhia da mesma espécie. Se você recebeu apenas um, converse
                      imediatamente com um resgate ou criador responsável sobre como formar um grupo
                      adequado e faça apresentações de forma segura, não simplesmente juntando desconhecidos.
                    </p>
                  </div>
                </div>
                <div className="problem-card">
                  <div className="problem-icon">🧴</div>
                  <h3>Limpar tudo com produto perfumado</h3>
                  <div className="problem-solution">
                    <p>
                      Fragrâncias, aerosóis e desinfetantes inadequados podem irritar vias respiratórias.
                      Prefira métodos e produtos seguros para roedores, enxágue e seque bem, e nunca
                      borrife perfume na gaiola, no substrato ou nos animais.
                    </p>
                  </div>
                </div>
                <div className="problem-card">
                  <div className="problem-icon">🔄</div>
                  <h3>Reorganizar o ambiente todos os dias</h3>
                  <div className="problem-solution">
                    <p>
                      Trocar tocas de lugar, lavar todos os tecidos e mudar a rotina constantemente
                      impede a formação de referências familiares. Faça alterações pequenas e observe
                      como o grupo responde antes de introduzir outra novidade.
                    </p>
                  </div>
                </div>
              </div>
              <h2>Quando observar o veterinário</h2>
              <p>
                Agende uma avaliação inicial com um veterinário de animais exóticos para revisar
                alimentação, alojamento e histórico, mesmo quando tudo parece bem. Além disso, observe
                diariamente sem manusear em excesso. Ratos podem esconder sinais de doença até estarem
                bastante debilitados, portanto mudanças persistentes merecem atenção.
              </p>
              <div className="symptoms-grid">
                <div className="symptom-card severe">
                  <div className="symptom-icon">🚨</div>
                  <h3>Procure atendimento imediato</h3>
                  <ul>
                    <li>Respiração ofegante, com esforço, boca aberta ou ruídos fortes.</li>
                    <li>Prostração extrema, pouca resposta, fraqueza ou dificuldade para se manter em pé.</li>
                    <li>Sangramento, ferimento importante, inchaço rápido ou suspeita de fratura.</li>
                    <li>Convulsão, inclinação acentuada da cabeça ou perda de equilíbrio.</li>
                    <li>Recusa de água acompanhada de apatia ou sinais de desidratação.</li>
                  </ul>
                </div>
                <div className="symptom-card moderate">
                  <div className="symptom-icon">⚠️</div>
                  <h3>Entre em contato sem esperar piorar</h3>
                  <ul>
                    <li>Não comer ou comer muito pouco, especialmente se persistir após a chegada.</li>
                    <li>Espirros frequentes, secreção nasal, porfirina excessiva ao redor de olhos e nariz.</li>
                    <li>Diarreia, fezes muito alteradas, abdome distendido ou dificuldade para urinar.</li>
                    <li>Coceira intensa, feridas, perda de pelos anormal ou parasitas visíveis.</li>
                    <li>Isolamento contínuo com perda de interesse, peso ou condição corporal.</li>
                  </ul>
                </div>
                <div className="symptom-card mild">
                  <div className="symptom-icon">📝</div>
                  <h3>Registre para a consulta</h3>
                  <ul>
                    <li>Horário da chegada e mudanças de comportamento em cada dia.</li>
                    <li>Ração oferecida, quantidade aproximada consumida e funcionamento do bebedouro.</li>
                    <li>Aparência das fezes e qualquer episódio de espirro ou secreção.</li>
                    <li>Produtos usados na limpeza e novos alimentos ou acessórios introduzidos.</li>
                  </ul>
                </div>
              </div>
              <HighlightBox variant="danger" icon="🏥">
                <p>
                  <strong>Não medique por conta própria.</strong> Remédios para humanos, cães ou gatos
                  podem ser perigosos para ratos. Em caso de dificuldade respiratória ou prostração,
                  mantenha o animal em transporte seguro, calmo e aquecido sem superaquecer, e siga
                  diretamente para atendimento.
                </p>
              </HighlightBox>
              <h2>Perguntas frequentes</h2>
              <h3>Quanto tempo meu rato leva para se adaptar?</h3>
              <p>
                Alguns ratos exploram e aceitam interação em poucos dias; outros precisam de várias
                semanas. Idade, experiências anteriores e temperamento influenciam bastante. Compare
                o progresso com o comportamento do próprio rato, não com um prazo rígido: pequenos
                avanços consistentes são um ótimo sinal.
              </p>
              <h3>Meu rato só fica escondido, é normal?</h3>
              <p>
                Nos primeiros dias, sim, desde que ele também coma, beba, faça higiene e explore em
                alguns momentos, mesmo durante a noite. Mantenha tocas disponíveis e não o retire à
                força. Se o isolamento vier acompanhado de prostração, perda de apetite, respiração
                alterada ou piora progressiva, procure o veterinário.
              </p>
              <h3>Posso pegar meu rato no colo no primeiro dia?</h3>
              <p>
                O ideal é evitar. Ele ainda não conhece sua voz, seu cheiro nem o ambiente, e a captura
                pode aumentar o medo. Comece com presença calma, mão parada e petiscos. Quando houver
                aproximação voluntária, introduza toques breves e, posteriormente, manuseio com apoio
                completo do corpo.
              </p>
              <h3>Quantos ratos devo adotar de uma vez?</h3>
              <p>
                No mínimo dois companheiros compatíveis, pois ratos são animais sociais. Uma dupla já
                formada costuma facilitar a chegada. Grupos de três ou quatro também podem funcionar
                muito bem quando há espaço, recursos e orçamento suficientes para todos. Evite misturar
                machos e fêmeas férteis.
              </p>
              <h3>Preciso dar petisco todo dia?</h3>
              <p>
                Não. Petiscos são ferramentas de socialização e enriquecimento, não a base da dieta.
                Use porções muito pequenas de alimentos seguros e desconte excessos da alimentação
                complementar. Se preferir, reserve alguns grãos da própria ração extrusada para as
                sessões e evite produtos açucarados ou ultraprocessados.
              </p>
              <h3>Posso trocar a ração assim que chegar em casa?</h3>
              <p>
                Evite a troca imediata. Mantenha a ração anterior e faça a transição para a nova ao
                longo de 7 a 10 dias, misturando quantidades crescentes do novo alimento. Se o rato
                parar de comer, apresentar diarreia ou recusar completamente a mistura, interrompa o
                avanço e busque orientação veterinária.
              </p>
              <h2>Conclusão</h2>
              <p>
                Os primeiros dias pedem preparo, observação e gentileza, não pressa. Com uma gaiola
                adequada, companhia da mesma espécie, alimentação familiar e uma rotina previsível,
                seus ratos terão condições de transformar a nova casa em um lugar seguro.
              </p>
              <p>
                Celebre os pequenos sinais: uma saída da toca, um petisco aceito, uma breve cheirada
                na mão. Cada rato constrói confiança em seu próprio tempo. Respeitar esse tempo é
                uma das formas mais importantes de cuidar.
              </p>
              <div className="related-resources">
                <h3>Continue aprendendo</h3>
                <ul>
                  <li><Link to="/basico">Cuidados básicos para ratos Twister</Link></li>
                  <li><Link to="/habitacao">Como montar uma habitação adequada</Link></li>
                  <li><Link to="/alimentacao">Alimentação e nutrição</Link></li>
                  <li><Link to="/enriquecimento">Enriquecimento ambiental e brincadeiras</Link></li>
                  <li><Link to="/artigos/nao-ter-apenas-um">Por que não ter apenas um rato?</Link></li>
                  <li><Link to="/artigos/doencas-comuns">Doenças comuns e sinais de alerta</Link></li>
                </ul>
              </div>
            </Card>
          </div>
        </article>
      </Container>
    </div>
  )
}
export default Artigo8
