import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'resumo', label: 'Resumo rápido' },
  { id: 'preparo', label: 'Antes de chegar' },
  { id: 'compras', label: 'Checklist de compras' },
  { id: 'chegada', label: 'Dia 1: a chegada' },
  { id: 'rotina', label: 'Dias 2 a 7: criando rotina' },
  { id: 'socializacao', label: 'Socialização gradual' },
  { id: 'erros', label: 'Erros comuns' },
  { id: 'veterinario', label: 'Quando procurar o veterinário' },
  { id: 'conclusao', label: 'Conclusão e recursos' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo8 = () => {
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
          <p className="g-kicker">Artigo · Cuidados Básicos</p>
          <h1>Primeiros dias com seu Rato Twister: checklist completo do novo tutor</h1>
          <p className="g-lede">
            A chegada é uma grande mudança para os ratos. Um ambiente preparado, uma rotina
            tranquila e paciência tornam os primeiros dias mais seguros — das compras à chegada
            e à construção de confiança, sem pressa.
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
              <div className="g-note info">
                <span className="g-note-label">Checklist essencial</span>
                <p>Monte a gaiola completa antes de buscar os ratos e planeje receber pelo menos dois.</p>
                <p>Ofereça água, a mesma ração já consumida e esconderijos desde o primeiro momento.</p>
                <p>No dia 1, priorize silêncio, luz suave e exploração livre; evite pegar os ratos.</p>
                <p>Nos dias seguintes, mantenha horários previsíveis, limpeza pontual e conversas calmas.</p>
                <p>Use petiscos pequenos para aproximação, mas deixe cada rato decidir quando interagir.</p>
                <p>Dificuldade para respirar, recusa de comida ou água e prostração exigem avaliação veterinária.</p>
              </div>
            </section>

            <section className="g-section" id="preparo">
              <span className="g-label">02 — Preparação</span>
              <h2>Antes de chegar: o essencial</h2>
              <p className="g-intro">
                Resolva compras e montagem antes da adoção. Montar o espaço só depois de chegar
                prolonga o transporte, aumenta o estresse e pode levar a improvisos inseguros.
                Deixe tudo limpo, seco, estável e funcionando.
              </p>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Gaiola adequada</h4>
                    <p>Calcule pelo menos 0,5 m³ por rato, com boa ventilação, portas seguras e espaço vertical aproveitável.</p>
                  </div>
                  <span className="meta">Mínimo de 1 m³ para 2 ratos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Companhia da mesma espécie</h4>
                    <p>Programe-se para ter ratos compatíveis. Interação humana não substitui a vida em grupo.</p>
                  </div>
                  <span className="meta">Mínimo: 2 ratos</span>
                </div>
                <div className="g-row">
                  <h4>Substrato seguro e com pouca poeira</h4>
                  <p>Prefira opções à base de celulose ou papel apropriadas para roedores. Não use pinho ou cedro, nem produtos perfumados.</p>
                </div>
                <div className="g-row">
                  <h4>Ração extrusada de qualidade</h4>
                  <p>Escolha uma formulação própria para ratos e peça ao criador ou resgate uma pequena quantidade da ração atual.</p>
                </div>
                <div className="g-row">
                  <h4>Bebedouro testado e comedouro pesado</h4>
                  <p>Confira se a válvula libera água e se os ratos conseguem alcançá-la. Um segundo ponto de água é útil.</p>
                </div>
                <div className="g-row">
                  <h4>Esconderijos e tocas</h4>
                  <p>Ofereça mais de uma opção, com espaço para os companheiros descansarem juntos ou separados quando quiserem.</p>
                </div>
                <div className="g-row">
                  <h4>Brinquedos seguros para roer</h4>
                  <p>Madeira própria para roedores, papelão sem tinta ou cola excessiva e itens comerciais seguros ajudam no desgaste natural dos dentes e no enriquecimento.</p>
                </div>
                <div className="g-row">
                  <h4>Caixa de transporte</h4>
                  <p>Escolha uma caixa escura por dentro, ventilada, bem fechada e forrada com material absorvente seguro, sem objetos soltos que possam machucar.</p>
                </div>
                <div className="g-row">
                  <h4>Contato veterinário</h4>
                  <p>Localize previamente um profissional que atenda animais exóticos e confirme os horários de emergência.</p>
                </div>
              </div>
              <div className="g-note warn">
                <span className="g-note-label">Espaço e localização</span>
                <p>
                  <strong>Não confunda tamanho com quantidade de acessórios.</strong> Uma gaiola
                  pequena continua inadequada mesmo cheia de plataformas. Posicione-a em local
                  ventilado, sem sol direto, correntes de ar fortes, fumaça, aromatizadores ou
                  acesso de outros animais da casa.
                </p>
              </div>
            </section>

            <section className="g-section" id="compras">
              <span className="g-label">03 — Lista de compras</span>
              <h2>Checklist de compras</h2>
              <p className="g-intro">
                Os itens essenciais garantem segurança e conforto imediatos; os opcionais podem
                entrar aos poucos, conforme as preferências do grupo. Disponibilidade e preços variam
                entre regiões: compare pet shops físicos, lojas especializadas em roedores e
                marketplaces com vendedores bem avaliados.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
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
                      <td>Gaiola grande e ventilada</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>0,5 m³ por rato, grades firmes, travessões e plataformas seguros</td>
                      <td>Lojas especializadas, marketplaces e fabricantes artesanais; confira medidas reais</td>
                    </tr>
                    <tr>
                      <td>Substrato de celulose ou papel</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Baixa poeira, sem perfume e sem pinho ou cedro</td>
                      <td>Pet shops, agropecuárias e lojas on-line; leia a composição da embalagem</td>
                    </tr>
                    <tr>
                      <td>Ração extrusada para ratos</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Formulação adequada à espécie, validade e armazenamento correto</td>
                      <td>Lojas especializadas e importadores; peça orientação ao resgate ou veterinário</td>
                    </tr>
                    <tr>
                      <td>Bebedouro e comedouro</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Válvula sem vazamento, fácil higienização e pote difícil de virar</td>
                      <td>Pet shops físicos e on-line; vidro ou cerâmica costumam facilitar a limpeza</td>
                    </tr>
                    <tr>
                      <td>Tocas e camas</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Sem fios soltos, peças pequenas destacáveis ou tintas inadequadas</td>
                      <td>Pet shops, artesãos de itens para ratos ou papelão limpo feito em casa</td>
                    </tr>
                    <tr>
                      <td>Caixa de transporte</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Ventilação, trava confiável, interior protegido da luz intensa</td>
                      <td>Pet shops e marketplaces; escolha tamanho compatível com uma viagem curta</td>
                    </tr>
                    <tr>
                      <td>Brinquedos de roer</td>
                      <td><span className="g-badge good">Essencial</span></td>
                      <td>Materiais não tóxicos, sem verniz, lascas perigosas ou tratamento químico</td>
                      <td>Lojas para roedores e opções caseiras de papelão sem impressão excessiva</td>
                    </tr>
                    <tr>
                      <td>Redes e cordas de escalada</td>
                      <td><span className="g-badge warn">Opcional no início</span></td>
                      <td>Fixação firme, tramas que não prendam dedos e altura com queda protegida</td>
                      <td>Artesãos especializados e lojas on-line; instale sem bloquear acessos</td>
                    </tr>
                    <tr>
                      <td>Brinquedos de forrageamento</td>
                      <td><span className="g-badge warn">Opcional no início</span></td>
                      <td>Fáceis de limpar e sem aberturas que prendam cabeça ou patas</td>
                      <td>Lojas especializadas ou versões caseiras com rolos e caixas de papelão</td>
                    </tr>
                    <tr>
                      <td>Bebedouro reserva</td>
                      <td><span className="g-badge good">Opcional recomendado</span></td>
                      <td>Funcionamento independente do primeiro bebedouro</td>
                      <td>Pet shops; útil caso uma válvula falhe ou um rato monopolize o recurso</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Não é necessário comprar todos os enfeites de uma vez. Caixas de papelão limpas já
                oferecem exploração e abrigo. Reserve parte do orçamento para substrato, alimentação
                e atendimento veterinário, que são despesas contínuas.
              </p>
            </section>

            <section className="g-section" id="chegada">
              <span className="g-label">04 — Protocolo de chegada</span>
              <h2>Dia 1: a chegada</h2>
              <p className="g-intro">
                Durante o transporte e nas primeiras horas, menos estímulo é mais. Os ratos deixaram
                cheiros, sons e companheiros conhecidos. O objetivo não é criar intimidade com você,
                mas permitir que reconheçam o novo espaço como seguro.
              </p>
              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Transporte com estabilidade</h4>
                    <p>
                      Use a caixa escura e ventilada, apoiada em superfície estável e protegida de
                      sol direto, calor, frio e ruídos intensos. Não a abra durante o trajeto para
                      mostrar os ratos nem ofereça alimentos soltos que possam rolar e assustá-los.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Leve a caixa até a gaiola pronta</h4>
                    <p>
                      Confirme antes que portas, bandejas, bebedouro, comida, substrato e tocas estão
                      no lugar. Abra a caixa junto à entrada ou dentro da gaiola e deixe os ratos
                      saírem no próprio ritmo, sem sacudir nem despejá-los.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Permita exploração em silêncio</h4>
                    <p>
                      Afaste visitas, reduza a movimentação e mantenha cães, gatos e crianças longe.
                      Fale baixo apenas quando necessário. Alguns ratos exploram imediatamente;
                      outros procuram abrigo e permanecem imóveis. As duas reações podem ser normais.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Evite pegar ou perseguir</h4>
                    <p>
                      Mesmo com boa intenção, retirar um rato da toca no primeiro dia pode reforçar
                      o medo. Não tente colocá-lo no colo, beijar ou passar de mão em mão. Observe
                      de fora e deixe o contato para quando houver mais segurança.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Mantenha conforto e recursos disponíveis</h4>
                    <p>
                      Use luz ambiente suave, sem escuridão total permanente nem claridade direta.
                      Deixe água fresca e a alimentação habitual acessíveis. Verifique discretamente
                      se todos conseguem chegar aos recursos e se o bebedouro funciona.
                    </p>
                  </div>
                </li>
              </ol>
              <div className="g-note info">
                <span className="g-note-label">Tempo de adaptação</span>
                <p>
                  <strong>Esconder-se não é rejeição pessoal.</strong> É uma estratégia natural de
                  proteção. Dê tempo para que os ratos observem sua voz, seus movimentos e a rotina
                  da casa sem precisar corresponder a nenhuma expectativa.
                </p>
              </div>
            </section>

            <section className="g-section" id="rotina">
              <span className="g-label">05 — Primeira semana</span>
              <h2>Dias 2 a 7: criando rotina</h2>
              <p className="g-intro">
                Previsibilidade reduz incertezas. Não é preciso seguir um cronograma rígido ao
                minuto, mas repetir cuidados em horários semelhantes ajuda os ratos a entender o
                que acontecerá. Reserve alguns momentos por dia para observar sem interferir.
              </p>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Alimentação e água</h4>
                    <p>
                      Ofereça a ração nos horários escolhidos e renove a água diariamente. No início,
                      mantenha a dieta anterior enquanto faz qualquer troca gradual. Retire restos de
                      alimentos frescos antes que estraguem e lave o comedouro regularmente.
                    </p>
                    <p><strong>Observe o consumo:</strong> ratos podem estocar comida, portanto olhe também dentro das tocas antes de concluir que não comeram nada.</p>
                  </div>
                  <span className="meta">Todos os dias</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Observação tranquila</h4>
                    <p>
                      Veja postura, locomoção, pelagem, respiração, apetite, fezes e interação entre
                      companheiros. Permanecer escondido durante parte dos primeiros dias é esperado,
                      especialmente quando há movimento no cômodo. Com o tempo, devem surgir períodos
                      de exploração, higiene, alimentação e descanso junto ao grupo.
                    </p>
                    <p><strong>Atenção:</strong> isolamento acompanhado de prostração, falta de apetite, respiração alterada ou pouca reação não deve ser atribuído apenas à timidez.</p>
                  </div>
                  <span className="meta">Alguns minutos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza pontual</h4>
                    <p>
                      Remova substrato molhado, restos perecíveis e sujeira concentrada sem desmontar
                      toda a gaiola diariamente. Uma limpeza completa logo na chegada pode eliminar
                      cheiros que já começavam a trazer familiaridade e gerar agitação desnecessária.
                    </p>
                    <p><strong>Equilíbrio:</strong> mantenha o ambiente higiênico, mas preserve itens limpos e secos com o cheiro do grupo quando possível.</p>
                  </div>
                  <span className="meta">Conforme necessário</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Conversa e presença</h4>
                    <p>
                      Sente-se perto da gaiola e converse com voz baixa e constante. Evite tocar nas
                      grades ou colocar o rosto muito perto. Ler em voz baixa funciona bem: os ratos
                      associam sua presença a momentos calmos, sem obrigação de contato.
                    </p>
                  </div>
                  <span className="meta">Sessões curtas</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="socializacao">
              <span className="g-label">06 — Construção de confiança</span>
              <h2>Socialização gradual</h2>
              <p className="g-intro">
                A confiança é construída por escolhas repetidas, não pela insistência. Comece quando
                os ratos estiverem comendo, bebendo e explorando com tranquilidade. Um indivíduo pode
                aceitar sua mão no segundo dia enquanto o companheiro precisa de semanas; respeitar
                essa diferença evita que o mais tímido retroceda.
              </p>
              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Aproxime a mão sem cobrar contato</h4>
                    <p>
                      Apoie a mão parada perto da porta aberta ou dentro da gaiola por poucos
                      minutos, se isso não provocar fuga. Deixe os ratos cheirarem e afastarem-se
                      quando quiserem. Não mova os dedos atrás deles.
                    </p>
                    <p><strong>Objetivo:</strong> mostrar que sua mão não captura, encurrala nem retira o rato de seu abrigo.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Ofereça petiscos pequenos</h4>
                    <p>
                      Use um alimento seguro que o grupo já conheça. Primeiro deixe o petisco perto
                      da mão; depois ofereça na palma aberta. Não feche os dedos quando o rato se
                      aproximar e não use comida para arrastá-lo para fora da toca.
                    </p>
                    <p><strong>Progressão possível:</strong></p>
                    <ul className="g-pros">
                      <li>Petisco no chão enquanto sua mão permanece próxima.</li>
                      <li>Petisco na palma, sem tentar acariciar ao mesmo tempo.</li>
                      <li>Toque breve somente se o rato estiver relaxado e aceitar.</li>
                      <li>Contato um pouco mais longo quando ele procurar sua mão espontaneamente.</li>
                    </ul>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Faça sessões curtas e positivas</h4>
                    <p>
                      Comece com poucos minutos, uma ou duas vezes ao dia, e termine antes de o rato
                      ficar sobrecarregado. O melhor final é uma interação tranquila, não o momento
                      em que ele finalmente consegue escapar.
                    </p>
                    <p><strong>Não force colo ou contenção.</strong> Ensinar manuseio para consultas será importante depois, mas deve ser treinado gradualmente e com apoio corporal.</p>
                  </div>
                </li>
              </ol>

              <h3>Sinais de medo e de confiança</h3>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge warn">Dê mais espaço</span>
                  <h4>Sinais de medo</h4>
                  <ul className="g-cons">
                    <li>Fuga rápida, tentativa de se esconder ou congelamento prolongado.</li>
                    <li>Corpo tenso, pelos arrepiados, respiração muito acelerada ou olhos arregalados.</li>
                    <li>Vocalizações de protesto, investidas defensivas ou tentativa de morder.</li>
                    <li>Recusa repetida de petiscos que normalmente seriam aceitos.</li>
                  </ul>
                  <p><strong>O que fazer:</strong> interrompa a sessão, volte a uma etapa mais fácil e avalie se existe dor ou doença quando a reação for intensa ou repentina.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Avance devagar</span>
                  <h4>Sinais de confiança</h4>
                  <ul className="g-pros">
                    <li>Aproximação voluntária para cheirar mãos, roupas ou a porta da gaiola.</li>
                    <li>Corpo relaxado, exploração, higiene e alimentação na sua presença.</li>
                    <li>Aceitação suave do petisco e retorno para pedir outro.</li>
                    <li>Curiosidade crescente, sem tentativa imediata de fuga.</li>
                  </ul>
                  <p><strong>Bom sinal não é pressa:</strong> mantenha sessões previsíveis e continue permitindo que o rato possa se afastar.</p>
                </div>
              </div>
            </section>

            <section className="g-section" id="erros">
              <span className="g-label">07 — O que evitar</span>
              <h2>Erros comuns do tutor iniciante</h2>
              <p className="g-intro">
                Muitos problemas da primeira semana nascem da ansiedade de fazer tudo perfeito.
                Ajustes simples costumam ser mais eficazes que mudanças constantes. Evite estes deslizes:
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Pegar no primeiro dia</h4>
                  <p>Retirar o rato da gaiola para acelerar o vínculo pode ensinar que mãos humanas são uma ameaça. Primeiro deixe que ele reconheça o território e se aproxime por vontade própria.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Mudar a dieta de repente</h4>
                  <p>Uma troca abrupta pode causar recusa alimentar e desconforto digestivo. Misture a ração nova à anterior ao longo de <strong>7 a 10 dias</strong>, aumentando gradualmente a proporção da nova e observando apetite e fezes.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Escolher uma gaiola pequena</h4>
                  <p>Gaiolas vendidas como adequadas nem sempre oferecem o espaço necessário. Confira o volume real, a ventilação e a possibilidade de exercício antes da compra; não planeje uma substituição urgente para depois da chegada.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Deixar um rato sozinho</h4>
                  <p>Ratos precisam de companhia da mesma espécie. Se você recebeu apenas um, converse imediatamente com um resgate ou criador responsável sobre como formar um grupo adequado e faça apresentações de forma segura, não simplesmente juntando desconhecidos.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Limpar tudo com produto perfumado</h4>
                  <p>Fragrâncias, aerosóis e desinfetantes inadequados podem irritar vias respiratórias. Prefira métodos e produtos seguros para roedores, enxágue e seque bem, e nunca borrife perfume na gaiola, no substrato ou nos animais.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Evitar</span>
                  <h4>Reorganizar o ambiente todos os dias</h4>
                  <p>Trocar tocas de lugar, lavar todos os tecidos e mudar a rotina constantemente impede a formação de referências familiares. Faça alterações pequenas e observe como o grupo responde antes de introduzir outra novidade.</p>
                </div>
              </div>
            </section>

            <section className="g-section" id="veterinario">
              <span className="g-label">08 — Saúde</span>
              <h2>Quando observar o veterinário</h2>
              <p className="g-intro">
                Agende uma avaliação inicial com um veterinário de animais exóticos para revisar
                alimentação, alojamento e histórico, mesmo quando tudo parece bem. Observe diariamente
                sem manusear em excesso: ratos podem esconder sinais de doença até estarem bastante
                debilitados, portanto mudanças persistentes merecem atenção.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Emergência</span>
                  <h4>Procure atendimento imediato</h4>
                  <ul className="g-cons">
                    <li>Respiração ofegante, com esforço, boca aberta ou ruídos fortes.</li>
                    <li>Prostração extrema, pouca resposta, fraqueza ou dificuldade para se manter em pé.</li>
                    <li>Sangramento, ferimento importante, inchaço rápido ou suspeita de fratura.</li>
                    <li>Convulsão, inclinação acentuada da cabeça ou perda de equilíbrio.</li>
                    <li>Recusa de água acompanhada de apatia ou sinais de desidratação.</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Não espere piorar</span>
                  <h4>Entre em contato com o veterinário</h4>
                  <ul className="g-cons">
                    <li>Não comer ou comer muito pouco, especialmente se persistir após a chegada.</li>
                    <li>Espirros frequentes, secreção nasal, porfirina excessiva ao redor de olhos e nariz.</li>
                    <li>Diarreia, fezes muito alteradas, abdome distendido ou dificuldade para urinar.</li>
                    <li>Coceira intensa, feridas, perda de pelos anormal ou parasitas visíveis.</li>
                    <li>Isolamento contínuo com perda de interesse, peso ou condição corporal.</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Histórico</span>
                  <h4>Registre para a consulta</h4>
                  <ul className="g-pros">
                    <li>Horário da chegada e mudanças de comportamento em cada dia.</li>
                    <li>Ração oferecida, quantidade aproximada consumida e funcionamento do bebedouro.</li>
                    <li>Aparência das fezes e qualquer episódio de espirro ou secreção.</li>
                    <li>Produtos usados na limpeza e novos alimentos ou acessórios introduzidos.</li>
                  </ul>
                </div>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Não medique por conta própria</span>
                <p>
                  Remédios para humanos, cães ou gatos podem ser perigosos para ratos. Em caso de
                  dificuldade respiratória ou prostração, mantenha o animal em transporte seguro,
                  calmo e aquecido sem superaquecer, e siga diretamente para atendimento.
                </p>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">09 — Adaptação respeitosa</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                Os primeiros dias pedem preparo, observação e gentileza, não pressa. Com uma gaiola
                adequada, companhia da mesma espécie, alimentação familiar e uma rotina previsível,
                seus ratos terão condições de transformar a nova casa em um lugar seguro.
              </p>
              <p>
                Celebre os pequenos sinais: uma saída da toca, um petisco aceito, uma breve cheirada
                na mão. Cada rato constrói confiança em seu próprio tempo. Respeitar esse tempo é
                uma das formas mais importantes de cuidar.
              </p>
              <h3>Continue aprendendo</h3>
              <div className="g-chips">
                <Link className="g-chip" to="/basico">Cuidados básicos para ratos Twister</Link>
                <Link className="g-chip" to="/habitacao">Como montar uma habitação adequada</Link>
                <Link className="g-chip" to="/alimentacao">Alimentação e nutrição</Link>
                <Link className="g-chip" to="/enriquecimento">Enriquecimento ambiental e brincadeiras</Link>
                <Link className="g-chip" to="/artigos/nao-ter-apenas-um">Por que não ter apenas um rato?</Link>
                <Link className="g-chip" to="/artigos/doencas-comuns">Doenças comuns e sinais de alerta</Link>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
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
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo8
