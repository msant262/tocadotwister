import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'preparacao', label: 'Preparação e quarentena' },
  { id: 'territorio-neutro', label: 'Método de território neutro' },
  { id: 'alternativos', label: 'Métodos alternativos' },
  { id: 'problemas', label: 'Problemas comuns' },
  { id: 'sucesso', label: 'Sinais de sucesso' },
  { id: 'dicas', label: 'Dicas práticas' },
  { id: 'ajuda', label: 'Quando procurar ajuda' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo5 = () => {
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
        delay: (_el, i) => i * 80,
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
          <h1>Como apresentar um rato novo para o grupo</h1>
          <p className="g-lede">
            Introduzir um novo rato a um grupo existente exige paciência, técnica e supervisão
            constante. Este protocolo em fases evita brigas, estresse e ferimentos — baseado em
            experiências da comunidade internacional de tutores.
          </p>
          <div className="g-meta">
            <span>Publicado em: 22/01/2026</span>
            <span>Leitura: 10 min</span>
            <span>Quarentena obrigatória</span>
          </div>
        </header>

        <div className="g-layout">
          <nav className="g-toc" aria-label="Neste artigo">
            <p className="g-toc-title">Neste artigo</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
            </ul>
          </nav>

          <div ref={contentRef}>
            <div className="g-note warn">
              <span className="g-note-label">Sem pressa</span>
              <p>
                Introduções podem levar de alguns dias a várias semanas — às vezes meses.
                Uma introdução bem feita é fundamental para o bem-estar de todos os ratos
                envolvidos. Não pule nenhuma fase.
              </p>
            </div>

            <section className="g-section" id="preparacao">
              <span className="g-label">01 — Antes de começar</span>
              <h2>Por que a preparação é decisiva</h2>
              <p className="g-intro">
                Ratos são sociais, mas também territoriais. Um novo rato, sem preparação,
                pode ser lido como invasor — e o grupo reage defendendo território e hierarquia.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Territorialidade</h4>
                  <p>Ratos estabelecem territórios. Um novo membro pode disparar comportamentos defensivos.</p>
                </div>
                <div className="g-row">
                  <h4>Hierarquia social</h4>
                  <p>Grupos têm hierarquias estabelecidas. A integração precisa ser gradual para não desestabilizar a ordem.</p>
                </div>
                <div className="g-row">
                  <h4>Saúde</h4>
                  <p>Um rato novo pode carregar patógenos para os quais o grupo não tem imunidade. Quarentena não é opcional.</p>
                </div>
              </div>

              <h3>Quarentena (obrigatória)</h3>
              <p className="g-intro">
                <strong>Duração:</strong> mínimo de 2–3 semanas (recomendado: 3 semanas).
                Muitas doenças têm incubação de 1–2 semanas. Pular a quarentena pode custar a
                saúde de todo o grupo.
              </p>
              <div className="g-note warn">
                <span className="g-note-label">Checklist de quarentena</span>
                <p>
                  Gaiola separada (em outro cômodo, se possível) · lave as mãos entre interações
                  com cada grupo · roupas diferentes ou troca de roupa · monitore apetite, fezes,
                  respiração e comportamento diariamente · não compartilhe itens entre gaiolas ·
                  consulte o veterinário antes de iniciar a introdução.
                </p>
              </div>

              <h3>Compatibilidade por idade e perfil</h3>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Dificuldade</th><th>Perfis</th></tr>
                  </thead>
                  <tbody>
                    <tr className="is-good">
                      <td>Fácil</td>
                      <td>Filhotes (4–8 semanas), fêmeas jovens, grupos jovens e flexíveis.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Moderado</td>
                      <td>Fêmeas adultas, machos jovens, grupos pequenos (2–3 ratos).</td>
                    </tr>
                    <tr className="is-bad">
                      <td>Difícil</td>
                      <td>Machos adultos e territoriais, ratos idosos, ratos que viveram sozinhos por muito tempo.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Nunca misture machos e fêmeas</span>
                <p>
                  A menos que castrados — resultará em reprodução descontrolada. Machos castrados
                  podem viver com fêmeas, mas a castração deve ser feita por veterinário experiente.
                </p>
              </div>

              <h3>Espaço adequado</h3>
              <p className="g-intro">
                Espaço inadequado aumenta tensão, estresse e brigas. Referências de área de piso
                usadas pela comunidade (some a regra do volume de 0,5 m³ por rato):
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr><th>Grupo</th><th>Área de piso mínima</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>2 ratos</td><td className="num">0,5 m²</td></tr>
                    <tr><td>3 ratos</td><td className="num">0,7 m²</td></tr>
                    <tr><td>4 ratos</td><td className="num">1,0 m²</td></tr>
                    <tr><td>5+ ratos</td><td className="num">+0,2 m² por rato adicional</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="g-intro">
                Use a <Link to="/calculadora">calculadora de gaiola</Link> para verificar se você
                tem espaço suficiente antes de introduzir um novo rato.
              </p>

              <h3>Equipamentos necessários</h3>
              <div className="g-chips">
                <span className="g-chip">Gaiola de quarentena completa</span>
                <span className="g-chip">Gaiola de backup</span>
                <span className="g-chip">Área neutra (banheira, mesa)</span>
                <span className="g-chip">Luvas de proteção</span>
                <span className="g-chip">Toalhas/panos</span>
                <span className="g-chip">Petiscos para associação positiva</span>
              </div>
            </section>

            <section className="g-section" id="territorio-neutro">
              <span className="g-label">02 — Método recomendado</span>
              <h2>Território neutro, fase por fase</h2>
              <p className="g-intro">
                O método mais seguro e com maior taxa de sucesso, especialmente para fêmeas e
                grupos jovens. Não avance para a próxima fase até que a atual esteja totalmente
                bem-sucedida.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Troca de cheiros <span className="meta">2–5 dias</span></h4>
                    <p>
                      Objetivo: acostumar os ratos ao cheiro uns dos outros sem contato direto.
                      Troque diariamente brinquedos, tecidos de cama, substrato levemente usado e
                      papelões entre as gaiolas. Ignore = bom sinal; cheirada intensa = normal;
                      morder ou evitar os itens = espere mais tempo. Esfregar um pano em um rato e
                      colocar na gaiola do outro acelera a familiarização.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Primeira introdução em território neutro <span className="meta">10–15 min</span></h4>
                    <p>
                      Banheira vazia, mesa grande limpa ou box de transporte grande — nunca a gaiola
                      de nenhum dos ratos. Limpe e desinfete o local, coloque brinquedos neutros,
                      petiscos e luvas à mão. Coloque todos juntos ao mesmo tempo e
                      <strong> supervisione sem desviar o olhar</strong>, por 10–15 minutos
                      (ou menos se houver problemas). Separe imediatamente se houver briga séria.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Sessões repetidas <span className="meta">3–10 dias</span></h4>
                    <p>
                      Encontros diários, no mesmo horário: dias 1–2 com 10–15 min; dias 3–4 com
                      20–30 min; dias 5–7 com 30–45 min; a partir do dia 8, até 1 hora — sempre
                      somente se estiver tudo calmo. Avance quando houver interações sem agressão
                      constante e aceitação de hierarquia. Se houver problemas, encurte as sessões
                      ou volte para a Fase 1.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Gaiola limpa (transição final) <span className="meta">Permanente</span></h4>
                    <p>
                      Retire todos os ratos para gaiolas temporárias. Lave barras, plataformas e
                      acessórios com produto seguro (vinagre diluído ou específico para roedores),
                      descarte todo o substrato antigo e reorganize plataformas e acessórios em
                      posições novas — a gaiola deve parecer nova, sem cheiro de nenhum rato.
                      Coloque todos juntos ao mesmo tempo, supervise as primeiras 2–4 horas e
                      monitore de perto as primeiras 24 horas. Dormir e comer juntos são ótimos sinais.
                      Brigas sérias = separe e volte para a Fase 3.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Monitoramento contínuo <span className="meta">2–4 semanas</span></h4>
                    <p>
                      Verifique diariamente: todos comem e bebem normalmente? Há ferimentos? Eles
                      interagem socialmente (dormem juntos, grooming)? Sucesso = pilha de ratos
                      dormindo, grooming mútuo, brincadeiras e refeições sem competição agressiva.
                      Problema = rato sempre isolado, brigas frequentes, rato sem comer ou
                      constantemente aterrorizado.
                    </p>
                  </div>
                </li>
              </ol>

              <h3>Leia os comportamentos corretamente</h3>
              <div className="g-note info">
                <span className="g-note-label">Normal — não separe</span>
                <p>
                  Cheiradas intensas · montagem (estabelecimento de hierarquia) · guinchos
                  (squeaks) de alerta ou protesto · perseguições leves · boxing de pé · grooming
                  forçado.
                </p>
              </div>
              <div className="g-note warn">
                <span className="g-note-label">Alerta — monitore de perto</span>
                <p>
                  Perseguições constantes · um rato completamente imóvel de medo · pelos
                  constantemente arrepiados · gritos frequentes.
                </p>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Perigo — separe imediatamente</span>
                <p>
                  Sangue ou ferimentos visíveis · brigas em bola · perseguição agressiva sem parar
                  com tentativa de mordida · terror extremo · cortes e arranhões profundos.
                </p>
              </div>
            </section>

            <section className="g-section" id="alternativos">
              <span className="g-label">03 — Quando o neutro não funciona</span>
              <h2>Métodos alternativos</h2>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Método carrier</h4>
                  <p>
                    <strong>Quando:</strong> ratos muito agressivos ou rejeição do método neutro.
                    Coloque todos juntos em um transportador pequeno por 15–30 minutos, supervisionando
                    sempre — o espaço confinado reduz a agressão. Se estiver calmo, mova para um carrier
                    maior ou área neutra e aumente o espaço progressivamente. Use apenas por períodos
                    curtos: espaço pequeno demais também estressa.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Método de gaiola dividida</h4>
                  <p>
                    <strong>Quando:</strong> ratos muito tímidos ou sem área neutra disponível.
                    Divida a gaiola final com uma grade (arame ou acrílico com pequenos furos),
                    coloque os ratos em lados opostos e troque os lados diariamente. Quando estiverem
                    calmos, remova a divisória em território neutro (gaiola limpa). Certifique-se de
                    que nenhum rato consegue passar pela divisória.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="problemas">
              <span className="g-label">04 — Resolvendo imprevistos</span>
              <h2>Problemas comuns e soluções</h2>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Brigas constantes</h4>
                  <p>
                    Geralmente fases avançadas rápido demais, incompatibilidade ou espaço insuficiente.
                    Volte imediatamente para a fase anterior, espere mais tempo e reavalie a
                    compatibilidade e o espaço. Introduções podem levar semanas ou meses.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Um rato está sendo perseguido</h4>
                  <p>
                    Hierarquia não estabelecida, timidez extrema ou dominância excessiva.
                    Separe temporariamente e tente novamente em dias ou semanas. Introduzir um
                    terceiro rato pode ajudar; o método carrier permite proximidade controlada.
                    Se persistir, pode ser incompatibilidade permanente.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Rejeição completa</h4>
                  <p>
                    Alguns ratos simplesmente não se dão bem — e isso é normal. Considere gaiolas
                    separadas lado a lado (socialização visual), tente um rato diferente e consulte
                    tutores experientes ou veterinário. Tempo e paciência ajudam, mas nem sempre resolvem.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Um rato está muito estressado</h4>
                  <p>
                    Imóvel e aterrorizado, sem comer ou beber, pelos arrepiados, evitando todos.
                    Separe imediatamente, dê dias ou semanas para se recuperar e tente um método
                    mais gradual (gaiola dividida). Se o estresse persistir, consulte o veterinário.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Introdução está levando muito tempo</h4>
                  <p>
                    Normal: de 1 semana a vários meses; machos adultos podem levar 2–3 meses.
                    Preocupe-se após 3–4 meses sem progresso, com ferimentos constantes ou sofrimento
                    claro. Considere métodos alternativos e, em alguns casos, separação permanente
                    é a melhor opção.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Ferimentos ocorrem</h4>
                  <p>
                    Separe imediatamente, limpe e desinfecte os ferimentos e consulte o veterinário
                    se necessário. Espere 1–2 semanas antes de tentar novamente, analise a causa e
                    mude de método. Se ferimentos graves se repetirem, considere separação permanente.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="sucesso">
              <span className="g-label">05 — Como saber se funcionou</span>
              <h2>Sinais de sucesso</h2>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Excelentes</span>
                  <ul className="g-pros">
                    <li>Ratos dormem juntos em pilha (cuddle puddle)</li>
                    <li>Grooming mútuo e brincadeiras sem agressão</li>
                    <li>Refeições sem competição agressiva</li>
                    <li>Todos relaxados e felizes</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge good">Bons</span>
                  <ul className="g-pros">
                    <li>Proximidade sem brigas</li>
                    <li>Hierarquia estabelecida sem violência</li>
                    <li>Recursos compartilhados (comida, água, brinquedos)</li>
                    <li>Exploração da gaiola em grupo</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge">Aceitáveis</span>
                  <ul className="g-pros">
                    <li>Tolerância mútua e brigas raras sem ferimentos</li>
                    <li>Dormem próximos, mesmo que não juntos</li>
                    <li>Coexistência pacífica, sem terror constante</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="g-section" id="dicas">
              <span className="g-label">06 — Boas práticas</span>
              <h2>Dicas para sucesso</h2>
              <div className="g-rows">
                <div className="g-row split">
                  <div><h4>Paciência é fundamental</h4><p>Introduções podem levar semanas ou meses. Uma introdução bem feita vale a espera.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Nunca force</h4><p>Se não está funcionando, dê mais tempo. Forçar pode resultar em problemas permanentes.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Supervise sempre</h4><p>Nunca deixe ratos não introduzidos sozinhos. Brigas escalam rapidamente.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Tenha backup</h4><p>Sempre uma gaiola de backup pronta para separação de emergência.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Use petiscos positivos</h4><p>Petiscos que todos gostam criam associações positivas durante os encontros.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Limpeza é crítica</h4><p>A gaiola final deve estar completamente limpa e sem cheiros para a Fase 4 funcionar.</p></div>
                </div>
                <div className="g-row split">
                  <div><h4>Documente o processo</h4><p>Anote o que funciona e o que não funciona para ajustar o método — e ajudar outros tutores.</p></div>
                </div>
              </div>
            </section>

            <section className="g-section" id="ajuda">
              <span className="g-label">07 — Quando procurar ajuda</span>
              <h2>Não hesite em pedir ajuda</h2>
              <div className="g-note danger">
                <span className="g-note-label">Ajuda imediata, se</span>
                <p>
                  Brigas resultam em ferimentos sérios ou sangramento · um rato está claramente
                  sofrendo ou aterrorizado · você não sabe separar os ratos com segurança · há
                  sinais de doença ou problemas de saúde.
                </p>
              </div>
              <p className="g-intro">
                Considere procurar ajuda também após várias semanas sem progresso, se ferimentos
                menores se repetem, se um rato vive isolado e estressado, ou se você tentou
                múltiplos métodos sem sucesso.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Grupos de tutores</h4>
                  <p>Facebook, Reddit e fóruns especializados têm experiência com casos específicos.</p>
                </div>
                <div className="g-row">
                  <h4>Veterinário de exóticos</h4>
                  <p>Especializado em pequenos mamíferos e roedores — avaliação individual do grupo.</p>
                </div>
                <div className="g-row">
                  <h4>Resgates</h4>
                  <p>Organizações de resgate costumam ter experiência com introduções difíceis.</p>
                </div>
              </div>
              <div className="g-note info">
                <span className="g-note-label">Cada grupo é único</span>
                <p>
                  O que funciona para alguns pode não funcionar para outros. Adapte o método, mas
                  sempre priorize a segurança dos ratos. Na dúvida, espere mais tempo ou procure
                  ajuda — não há vergonha nisso, é sinal de responsabilidade.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>
              <h3>Quanto tempo leva uma introdução?</h3>
              <p>
                De alguns dias a várias semanas — às vezes meses. Filhotes e fêmeas jovens costumam
                ser mais rápidos; machos adultos podem levar 2–3 meses. A regra é avançar apenas
                quando cada fase estiver completamente bem-sucedida.
              </p>
              <h3>Posso pular a quarentena?</h3>
              <p>
                Nunca. A quarentena de 2–3 semanas é a única forma de garantir que o novo rato não
                transmita doenças ao grupo. Uma doença introduzida custa muito mais caro — em saúde
                e em dinheiro — do que esperar algumas semanas.
              </p>
              <h3>É normal um rato montar no outro durante a introdução?</h3>
              <p>
                Sim. Montagem, grooming forçado e boxing fazem parte do estabelecimento de hierarquia
                e não exigem separação. O que exige ação imediata é sangue, brigas em bola,
                perseguição agressiva contínua e terror extremo.
              </p>
              <h3>Quando devo separar imediatamente?</h3>
              <p>
                Ao primeiro sinal de sangue ou ferimento, briga em bola, perseguição agressiva sem
                parar com tentativa de mordida, ou um rato paralisado de medo. Separe, trate os
                ferimentos e só tente novamente após 1–2 semanas, com um método mais gradual.
              </p>
              <h3>Posso apresentar um filhote para um grupo adulto?</h3>
              <p>
                Sim, e geralmente é o cenário mais fácil: filhotes de 4–8 semanas ainda não têm
                hierarquia forte e costumam ser aceitos rapidamente. Mantenha a quarentena e o
                método de território neutro mesmo assim.
              </p>
              <h3>E se os ratos nunca se aceitarem?</h3>
              <p>
                Algumas combinações simplesmente não funcionam. Tente métodos alternativos
                (carrier, gaiola dividida), gaiolas lado a lado para socialização visual e, se
                necessário, um rato diferente. Separação permanente também pode ser a opção mais
                humana quando há sofrimento contínuo.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Leituras relacionadas</h4>
                  <p>
                    <Link to="/artigos/nao-ter-apenas-um">Por que não posso ter apenas um rato Twister?</Link>
                    {' · '}
                    <Link to="/habitacao">Guia de habitação</Link>
                    {' · '}
                    <Link to="/calculadora">Calculadora de gaiola</Link>
                    {' · '}
                    <Link to="/artigos/primeiros-dias">Primeiros dias com seu Twister</Link>
                    {' · '}
                    <Link to="/artigos/doencas-comuns">Sinais de doenças comuns</Link>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo5