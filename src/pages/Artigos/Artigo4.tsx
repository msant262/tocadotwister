import { useEffect, useRef } from 'react'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'antes-de-adotar', label: 'Antes de adotar' },
  { id: 'custos-iniciais', label: 'Custos iniciais' },
  { id: 'custos-mensais', label: 'Custos mensais' },
  { id: 'custos-ocasionais', label: 'Saúde e emergências' },
  { id: 'categorias', label: 'Custos por categoria' },
  { id: 'economizar', label: 'Como economizar' },
  { id: 'onde-nao-economizar', label: 'Onde não economizar' },
  { id: 'custo-vida', label: 'Custos ao longo da vida' },
  { id: 'fundo-emergencia', label: 'Fundo de emergência' },
  { id: 'custos-adicionais', label: 'Custos adicionais' },
  { id: 'outros-pets', label: 'Comparação com outros pets' },
  { id: 'planejamento-financeiro', label: 'Planejamento financeiro' },
  { id: 'resumo', label: 'Resumo financeiro' },
  { id: 'conclusao', label: 'Conclusão' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo4 = () => {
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
          <p className="g-kicker">Guia Financeiro</p>
          <h1>Quanto custa ter um rato Twister no Brasil?</h1>
          <p className="g-lede">
            Planeje o investimento inicial, os gastos mensais e as emergências antes de adotar.
            As faixas abaixo reúnem referências do mercado brasileiro para toda a vida dos ratos.
          </p>
          <div className="g-meta">
            <span>Publicado em: 14/01/2026</span>
            <span>Leitura: 6 min</span>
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
            <section className="g-section" id="antes-de-adotar">
              <span className="g-label">01 — Planejamento</span>
              <h2>Antes de olhar os preços</h2>
              <p className="g-intro">
                Ter um Rato Twister envolve custos iniciais e mensais que precisam ser planejados.
                Investir em qualidade desde o início pode economizar dinheiro a longo prazo.
              </p>
              <div className="g-note warn">
                <span className="g-note-label">O mínimo são dois ratos</span>
                <p>
                  Todos os custos devem ser calculados para pelo menos <strong>2 ratos</strong>.
                  Os valores são baseados em pesquisas de mercado na Cobasi, Petz, Amazon e Mercado
                  Livre e podem variar conforme a região e a época do ano.
                </p>
              </div>
            </section>

            <section className="g-section" id="custos-iniciais">
              <span className="g-label">02 — Investimento único</span>
              <h2>Custos iniciais</h2>
              <p className="g-intro">
                Estes são os gastos para montar o habitat e fazer o primeiro atendimento veterinário.
                Eles acontecem uma única vez, embora acessórios possam precisar de reposição.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Econômico</th>
                      <th>Médio</th>
                      <th>Premium</th>
                      <th>Observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gaiola para 2–3 ratos</td>
                      <td className="num">R$ 250</td>
                      <td className="num">R$ 450</td>
                      <td className="num">R$ 900</td>
                      <td>Gaiolas maiores são mais caras, mas duram anos.</td>
                    </tr>
                    <tr>
                      <td>Bebedouros — 2 unidades</td>
                      <td className="num">R$ 35</td>
                      <td className="num">R$ 60</td>
                      <td className="num">R$ 100</td>
                      <td>Bebedouros de vidro duram mais.</td>
                    </tr>
                    <tr>
                      <td>Potes de comida — 2 unidades</td>
                      <td className="num">R$ 25</td>
                      <td className="num">R$ 50</td>
                      <td className="num">R$ 80</td>
                      <td>Potes pesados evitam que virem.</td>
                    </tr>
                    <tr>
                      <td>Brinquedos e enriquecimento inicial</td>
                      <td className="num">R$ 60</td>
                      <td className="num">R$ 180</td>
                      <td className="num">R$ 350</td>
                      <td>Roda, túneis, cordas e brinquedos interativos.</td>
                    </tr>
                    <tr>
                      <td>Tocas e esconderijos</td>
                      <td className="num">R$ 50</td>
                      <td className="num">R$ 120</td>
                      <td className="num">R$ 250</td>
                      <td>Mínimo de 2–3 esconderijos por rato.</td>
                    </tr>
                    <tr>
                      <td>Redes e plataformas</td>
                      <td className="num">R$ 40</td>
                      <td className="num">R$ 100</td>
                      <td className="num">R$ 200</td>
                      <td>Redes de tecido e plataformas de madeira.</td>
                    </tr>
                    <tr>
                      <td>Substrato inicial — 1 mês</td>
                      <td className="num">R$ 40</td>
                      <td className="num">R$ 70</td>
                      <td className="num">R$ 120</td>
                      <td>Celulose, papel reciclado ou maravalha.</td>
                    </tr>
                    <tr>
                      <td>Primeira consulta veterinária</td>
                      <td className="num">R$ 120</td>
                      <td className="num">R$ 250</td>
                      <td className="num">R$ 450</td>
                      <td>Check-up inicial e orientações.</td>
                    </tr>
                    <tr>
                      <td>Kit de limpeza inicial</td>
                      <td className="num">R$ 30</td>
                      <td className="num">R$ 60</td>
                      <td className="num">R$ 100</td>
                      <td>Escovas e produtos de limpeza seguros.</td>
                    </tr>
                    <tr className="total">
                      <td>Total inicial</td>
                      <td className="num">R$ 650</td>
                      <td className="num">R$ 1.340</td>
                      <td className="num">R$ 2.550</td>
                      <td>Investimento único.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3>Três níveis de investimento</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge">Econômica</span>
                    <h4>Estrutura funcional</h4>
                    <p>
                      Para quem precisa economizar sem abrir mão da qualidade: gaiola básica adequada,
                      acessórios essenciais e consulta inicial. Pode exigir upgrades futuros.
                    </p>
                  </div>
                  <span className="meta">R$ 650</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Recomendada</span>
                    <h4>Equilíbrio entre custo e qualidade</h4>
                    <p>
                      Gaiola adequada que durará anos, acessórios de boa qualidade e tudo de que os
                      ratos precisam para serem felizes e saudáveis.
                    </p>
                  </div>
                  <span className="meta">R$ 1.340</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge">Premium</span>
                    <h4>Estrutura de maior duração</h4>
                    <p>
                      Gaiola grande e de alta qualidade, acessórios premium, brinquedos variados e
                      consulta veterinária completa — um investimento para muitos anos.
                    </p>
                  </div>
                  <span className="meta">R$ 2.550</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="custos-mensais">
              <span className="g-label">03 — Rotina</span>
              <h2>Custos mensais recorrentes</h2>
              <p className="g-intro">
                Os valores variam conforme a qualidade dos produtos e a região do Brasil. As faixas
                abaixo consideram as referências de mercado pesquisadas.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Econômico</th>
                      <th>Médio</th>
                      <th>Premium</th>
                      <th>Detalhes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ração para 2 ratos</td>
                      <td className="num">R$ 50</td>
                      <td className="num">R$ 90</td>
                      <td className="num">R$ 160</td>
                      <td>1–2 kg/mês, conforme a qualidade.</td>
                    </tr>
                    <tr>
                      <td>Substrato — celulose ou papel</td>
                      <td className="num">R$ 35</td>
                      <td className="num">R$ 70</td>
                      <td className="num">R$ 120</td>
                      <td>Troca semanal ou conforme o uso.</td>
                    </tr>
                    <tr>
                      <td>Frutas e vegetais frescos</td>
                      <td className="num">R$ 25</td>
                      <td className="num">R$ 50</td>
                      <td className="num">R$ 90</td>
                      <td>Pequenas porções diárias.</td>
                    </tr>
                    <tr>
                      <td>Petiscos e recompensas</td>
                      <td className="num">R$ 15</td>
                      <td className="num">R$ 35</td>
                      <td className="num">R$ 60</td>
                      <td>Petiscos comerciais ou naturais.</td>
                    </tr>
                    <tr>
                      <td>Brinquedos e enriquecimento</td>
                      <td className="num">R$ 15</td>
                      <td className="num">R$ 40</td>
                      <td className="num">R$ 80</td>
                      <td>Novos brinquedos mensais.</td>
                    </tr>
                    <tr>
                      <td>Produtos de limpeza</td>
                      <td className="num">R$ 15</td>
                      <td className="num">R$ 30</td>
                      <td className="num">R$ 50</td>
                      <td>Produtos seguros para roedores.</td>
                    </tr>
                    <tr>
                      <td>Reposição de acessórios</td>
                      <td className="num">R$ 10</td>
                      <td className="num">R$ 25</td>
                      <td className="num">R$ 50</td>
                      <td>Redes, brinquedos quebrados e outros itens.</td>
                    </tr>
                    <tr className="total">
                      <td>Total mensal</td>
                      <td className="num">R$ 165</td>
                      <td className="num">R$ 340</td>
                      <td className="num">R$ 610</td>
                      <td>Custo recorrente.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="g-note good">
                <span className="g-note-label">Compra em quantidade</span>
                <p>
                  Pacotes grandes de ração e substrato podem reduzir o custo mensal em até
                  <strong> 20–30%</strong>. Muitas lojas oferecem descontos para compras em volume.
                </p>
              </div>
              <div className="g-note info">
                <span className="g-note-label">Variação regional</span>
                <p>
                  Grandes centros urbanos tendem a ter preços mais altos. Quando possível, compre
                  online para comparar valores entre regiões e lojas.
                </p>
              </div>
            </section>

            <section className="g-section" id="custos-ocasionais">
              <span className="g-label">04 — Saúde</span>
              <h2>Custos ocasionais e emergências</h2>
              <p className="g-intro">
                Estes custos não são mensais, mas podem surgir a qualquer momento. Esteja preparado
                financeiramente para atendimento veterinário imediato.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Econômico</th>
                      <th>Médio</th>
                      <th>Premium</th>
                      <th>Frequência</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Consulta veterinária regular</td>
                      <td className="num">R$ 120</td>
                      <td className="num">R$ 250</td>
                      <td className="num">R$ 450</td>
                      <td>1–2 vezes/ano, preventiva.</td>
                    </tr>
                    <tr>
                      <td>Medicamentos básicos</td>
                      <td className="num">R$ 60</td>
                      <td className="num">R$ 150</td>
                      <td className="num">R$ 300</td>
                      <td>Conforme a necessidade.</td>
                    </tr>
                    <tr>
                      <td>Antibióticos</td>
                      <td className="num">R$ 80</td>
                      <td className="num">R$ 180</td>
                      <td className="num">R$ 350</td>
                      <td>Em caso de infecção.</td>
                    </tr>
                    <tr>
                      <td>Exames básicos — sangue e fezes</td>
                      <td className="num">R$ 150</td>
                      <td className="num">R$ 300</td>
                      <td className="num">R$ 500</td>
                      <td>Anual ou conforme a necessidade.</td>
                    </tr>
                    <tr>
                      <td>Raio-X</td>
                      <td className="num">R$ 120</td>
                      <td className="num">R$ 250</td>
                      <td className="num">R$ 400</td>
                      <td>Conforme a necessidade.</td>
                    </tr>
                    <tr>
                      <td>Ultrassom</td>
                      <td className="num">R$ 200</td>
                      <td className="num">R$ 400</td>
                      <td className="num">R$ 700</td>
                      <td>Conforme a necessidade.</td>
                    </tr>
                    <tr>
                      <td>Cirurgia simples</td>
                      <td className="num">R$ 600</td>
                      <td className="num">R$ 1.500</td>
                      <td className="num">R$ 3.000</td>
                      <td>Remoção de tumor, entre outros casos.</td>
                    </tr>
                    <tr>
                      <td>Cirurgia complexa</td>
                      <td className="num">R$ 1.200</td>
                      <td className="num">R$ 2.500</td>
                      <td className="num">R$ 5.000</td>
                      <td>Emergências graves.</td>
                    </tr>
                    <tr>
                      <td>Internação — diária</td>
                      <td className="num">R$ 150</td>
                      <td className="num">R$ 300</td>
                      <td className="num">R$ 500</td>
                      <td>Conforme a necessidade.</td>
                    </tr>
                    <tr>
                      <td>Eutanásia, se necessária</td>
                      <td className="num">R$ 100</td>
                      <td className="num">R$ 200</td>
                      <td className="num">R$ 350</td>
                      <td>Quando necessário.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Fundo de emergência indispensável</span>
                <p>
                  Tumores, infecções respiratórias e outras condições são comuns e podem exigir
                  tratamento imediato. Sempre mantenha um fundo de emergência disponível.
                </p>
              </div>
            </section>

            <section className="g-section" id="categorias">
              <span className="g-label">05 — Detalhamento</span>
              <h2>Custos por categoria</h2>
              <p className="g-intro">
                O detalhamento mostra onde o dinheiro será investido e quais escolhas evitam gastos
                maiores no futuro.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Habitação e acessórios</h4>
                  <p>
                    <strong>Gaiola:</strong> R$ 250–900, investimento único que dura anos.{' '}
                    <strong>Bebedouros:</strong> R$ 35–100, duram muito tempo.{' '}
                    <strong>Potes:</strong> R$ 25–80, também duram muito.{' '}
                    <strong>Redes e plataformas:</strong> R$ 40–200, com reposição ocasional.{' '}
                    <strong>Tocas:</strong> R$ 50–250, com boa durabilidade quando são de qualidade.
                  </p>
                  <p>
                    <strong>Dica:</strong> invista em uma gaiola grande desde o início para evitar
                    a necessidade de um upgrade futuro.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Alimentação</h4>
                  <p>
                    <strong>Ração:</strong> R$ 50–160/mês, conforme qualidade e marca.{' '}
                    <strong>Frutas e vegetais:</strong> R$ 25–90/mês; compre produtos da estação
                    para economizar. <strong>Petiscos:</strong> R$ 15–60/mês e podem ser caseiros.
                  </p>
                  <p>
                    <strong>Dica:</strong> ração de qualidade previne problemas de saúde que custam
                    muito mais no veterinário.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Manutenção e limpeza</h4>
                  <p>
                    <strong>Substrato:</strong> R$ 35–120/mês, o maior custo mensal.{' '}
                    <strong>Produtos de limpeza:</strong> R$ 15–50/mês.{' '}
                    <strong>Reposição de acessórios:</strong> R$ 10–50/mês.
                  </p>
                  <p>
                    <strong>Dica:</strong> pacotes grandes de substrato são mais baratos por quilo
                    e duram mais tempo.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Enriquecimento e brinquedos</h4>
                  <p>
                    <strong>Brinquedos iniciais:</strong> R$ 60–350, investimento único.{' '}
                    <strong>Brinquedos mensais:</strong> R$ 15–80/mês.{' '}
                    <strong>DIY:</strong> R$ 0–20/mês em materiais para fazer brinquedos.
                  </p>
                  <p>
                    <strong>Dica:</strong> use papelão, rolos de papel higiênico e outros materiais
                    seguros para criar brinquedos em casa.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Saúde e veterinária</h4>
                  <p>
                    <strong>Consulta preventiva:</strong> R$ 120–450, 1–2 vezes/ano.{' '}
                    <strong>Medicamentos:</strong> R$ 60–350, conforme a necessidade.{' '}
                    <strong>Exames:</strong> R$ 150–500, anuais ou conforme a necessidade.{' '}
                    <strong>Emergências:</strong> R$ 500–5.000+, imprevisíveis.
                  </p>
                  <p>
                    <strong>Dica:</strong> consultas preventivas são mais baratas que tratar doenças;
                    invista em prevenção.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="economizar">
              <span className="g-label">06 — Economia responsável</span>
              <h2>Como economizar sem comprometer a qualidade</h2>
              <p className="g-intro">
                É possível reduzir custos sem comprometer o bem-estar. Compare as estratégias e
                escolha as que cabem na sua rotina.
              </p>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Brinquedos DIY — faça você mesmo</h4>
                    <p>
                      Use rolos de papel higiênico como túneis, caixas de papelão como esconderijos,
                      cordas de algodão para escalada, papel picado para forrageamento e potes de
                      plástico em brinquedos interativos. Ratos adoram brinquedos simples; não é
                      preciso gastar muito.
                    </p>
                  </div>
                  <span className="meta">Economia: R$ 30–80/mês</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Compras em volume</h4>
                    <p>
                      Compre ração em pacotes de 5–10 kg, substrato em sacos grandes e aproveite
                      promoções em pet shops e compras online na Amazon e no Mercado Livre. Armazene
                      a ração em potes herméticos e o substrato em local seco para manter a qualidade.
                    </p>
                  </div>
                  <span className="meta">Economia: 15–30%</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Frutas e vegetais da estação</h4>
                    <p>
                      São mais baratos, frescos e nutritivos e oferecem variedade ao longo do ano.
                      Feiras livres e hortifrútis geralmente têm preços menores que supermercados.
                    </p>
                  </div>
                  <span className="meta">Economia: 30–50%</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza preventiva</h4>
                    <p>
                      Faça uma limpeza rápida diária de 5 minutos, limpeza completa semanal, troca
                      regular do substrato e mantenha ventilação adequada. Prevenção custa menos que
                      tratamento, e uma consulta preventiva custa menos que tratar uma doença.
                    </p>
                  </div>
                  <span className="meta">Evita custos veterinários altos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Comparação de preços</h4>
                    <p>
                      Compare Cobasi, Petz e Amazon, vendedores confiáveis do Mercado Livre e pet
                      shops locais com promoções. Considere compras online com frete grátis e use
                      aplicativos de comparação: a diferença pode ser significativa.
                    </p>
                  </div>
                  <span className="meta">Economia: 10–25%</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Compras em grupo</h4>
                    <p>
                      Organize compras coletivas com outros tutores, divida pacotes grandes, negocie
                      descontos em pet shops e compartilhe o frete. Grupos de tutores nas redes
                      sociais ajudam a organizar essas compras.
                    </p>
                  </div>
                  <span className="meta">Economia: 10–20%</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="onde-nao-economizar">
              <span className="g-label">07 — Prioridades</span>
              <h2>Onde não economizar</h2>
              <p className="g-intro">
                Em itens essenciais, a opção mais barata pode custar muito mais caro a longo prazo.
              </p>
              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Essencial</span>
                  <h4>Veterinário de exóticos</h4>
                  <p>
                    Ratos precisam de veterinário especializado; profissionais de cães e gatos podem
                    não ter conhecimento adequado. Economizar pode resultar em diagnóstico errado,
                    tratamento inadequado e perda do animal. Identifique um veterinário de exóticos
                    <strong> antes</strong> de precisar.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Essencial</span>
                  <h4>Gaiola adequada</h4>
                  <p>
                    Gaiola pequena causa estresse e problemas de comportamento e saúde. A economia
                    pode gerar doenças e um upgrade futuro, fazendo você gastar duas vezes. Invista
                    em uma gaiola adequada desde o início: ela dura anos.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Essencial</span>
                  <h4>Substrato de qualidade</h4>
                  <p>
                    Substratos baratos, como serragem de pinho ou cedro, podem causar problemas
                    respiratórios graves. A economia pode levar a doenças crônicas, altos custos
                    veterinários e sofrimento. Use celulose, papel reciclado ou maravalha de álamo.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Essencial</span>
                  <h4>Ração de qualidade</h4>
                  <p>
                    Ração ruim causa deficiências nutricionais, problemas de saúde e menor expectativa
                    de vida. A longo prazo, aumenta custos veterinários e reduz a qualidade de vida.
                    Invista em boa alimentação: ela é a base da saúde dos ratos.
                  </p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Durabilidade e segurança</span>
                  <h4>Bebedouros de qualidade</h4>
                  <p>
                    Modelos baratos podem vazar, quebrar ou não funcionar, exigindo reposições
                    frequentes e criando risco de desidratação. Bebedouros de vidro ou plástico de
                    qualidade duram muito tempo.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="custo-vida">
              <span className="g-label">08 — Longo prazo</span>
              <h2>Custos ao longo da vida</h2>
              <p className="g-intro">
                Considerando a expectativa de vida média de 2–3 anos, esta projeção calcula o gasto
                de <strong>2 ratos durante 2 anos</strong>.
              </p>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Componente — 2 anos</th>
                      <th>Econômica</th>
                      <th>Recomendada</th>
                      <th>Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Custo inicial</td>
                      <td className="num">R$ 650</td>
                      <td className="num">R$ 1.340</td>
                      <td className="num">R$ 2.550</td>
                    </tr>
                    <tr>
                      <td>Custo mensal — 24 meses</td>
                      <td className="num">R$ 3.960</td>
                      <td className="num">R$ 8.160</td>
                      <td className="num">R$ 14.640</td>
                    </tr>
                    <tr>
                      <td>Consultas preventivas — 4 vezes</td>
                      <td className="num">R$ 480</td>
                      <td className="num">R$ 1.000</td>
                      <td className="num">R$ 1.800</td>
                    </tr>
                    <tr>
                      <td>Emergências estimadas</td>
                      <td className="num">R$ 500</td>
                      <td className="num">R$ 1.000</td>
                      <td className="num">R$ 2.000</td>
                    </tr>
                    <tr className="total">
                      <td>Total em 2 anos</td>
                      <td className="num">R$ 5.590</td>
                      <td className="num">R$ 11.500</td>
                      <td className="num">R$ 20.990</td>
                    </tr>
                    <tr>
                      <td>Custo médio mensal</td>
                      <td className="num">R$ 233</td>
                      <td className="num">R$ 479</td>
                      <td className="num">R$ 875</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="fundo-emergencia">
              <span className="g-label">09 — Reserva</span>
              <h2>Fundo de emergência</h2>
              <p className="g-intro">
                Problemas de saúde podem exigir tratamento imediato. A reserva precisa existir antes
                da chegada dos ratos.
              </p>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge">Mínimo</span>
                    <h4>Consultas, exames e medicamentos simples</h4>
                    <p>
                      Cobre consultas de emergência, exames básicos e medicamentos simples. É adequado
                      para quem pode arcar com custos adicionais se necessário.
                    </p>
                  </div>
                  <span className="meta">R$ 1.000–1.500</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Recomendado</span>
                    <h4>A maioria das emergências</h4>
                    <p>
                      Inclui cirurgias simples, exames e tratamentos, dando tranquilidade para lidar
                      com imprevistos.
                    </p>
                  </div>
                  <span className="meta">R$ 2.000–3.000</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge">Ideal</span>
                    <h4>Máxima segurança financeira</h4>
                    <p>
                      Cobre praticamente qualquer emergência, inclusive cirurgias complexas e
                      tratamentos prolongados.
                    </p>
                  </div>
                  <span className="meta">R$ 3.000–5.000</span>
                </div>
              </div>
              <div className="g-note danger">
                <span className="g-note-label">Disponível antes da adoção</span>
                <p>
                  Emergências veterinárias não esperam. Não adote se não tiver como cobrir esses
                  custos.
                </p>
              </div>
            </section>

            <section className="g-section" id="custos-adicionais">
              <span className="g-label">10 — Imprevistos e extras</span>
              <h2>Custos adicionais a considerar</h2>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Transporte</h4>
                    <p>
                      Transporte para o veterinário, especialmente em emergências. Considere
                      aplicativos ou tenha um plano de transporte próprio.
                    </p>
                  </div>
                  <span className="meta">R$ 20–100/consulta</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Pet sitter e cuidados</h4>
                    <p>
                      Em viagens, você precisará de alguém para cuidar dos ratos. Alguns tutores
                      preferem levá-los; outros contratam pet sitters.
                    </p>
                  </div>
                  <span className="meta">R$ 30–100/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Educação e recursos — opcional</h4>
                    <p>
                      Livros, cursos online e consultas com especialistas não são essenciais, mas
                      podem melhorar muito os cuidados.
                    </p>
                  </div>
                  <span className="meta">R$ 0–200</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Melhorias e upgrades</h4>
                    <p>
                      Novos acessórios, melhorias na gaiola e brinquedos especiais não são
                      obrigatórios, mas melhoram a qualidade de vida.
                    </p>
                  </div>
                  <span className="meta">Custo variável</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="outros-pets">
              <span className="g-label">11 — Contexto</span>
              <h2>Comparação com outros pets</h2>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Pet</th>
                      <th>Custo inicial</th>
                      <th>Custo mensal</th>
                      <th>Observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ratos — 2</td>
                      <td className="num">R$ 650–2.550</td>
                      <td className="num">R$ 165–610</td>
                      <td>Requerem pelo menos 2.</td>
                    </tr>
                    <tr>
                      <td>Hamster</td>
                      <td className="num">R$ 300–800</td>
                      <td className="num">R$ 80–200</td>
                      <td>Pode viver sozinho.</td>
                    </tr>
                    <tr>
                      <td>Porquinho-da-índia — 2</td>
                      <td className="num">R$ 800–2.000</td>
                      <td className="num">R$ 200–500</td>
                      <td>Também requerem pelo menos 2.</td>
                    </tr>
                    <tr>
                      <td>Cão pequeno</td>
                      <td className="num">R$ 1.500–5.000</td>
                      <td className="num">R$ 300–800</td>
                      <td>Maior custo inicial.</td>
                    </tr>
                    <tr>
                      <td>Gato</td>
                      <td className="num">R$ 800–3.000</td>
                      <td className="num">R$ 200–600</td>
                      <td>Custos variam muito.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="g-note info">
                <span className="g-note-label">Custo moderado</span>
                <p>
                  O custo inicial dos ratos pode ser menor que o de cães e gatos, mas os gastos
                  mensais são similares quando consideramos que eles precisam de pelo menos 2.
                </p>
              </div>
            </section>

            <section className="g-section" id="planejamento-financeiro">
              <span className="g-label">12 — Checklist</span>
              <h2>Planejamento financeiro</h2>
              <p className="g-intro">Antes de adotar, faça um planejamento realista:</p>
              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Tenha o investimento inicial</h4>
                    <p>Disponha de pelo menos R$ 1.000–1.500 para a opção recomendada.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Reserve o custo mensal</h4>
                    <p>Separe R$ 300–400/mês para os custos recorrentes na opção recomendada.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Mantenha o fundo de emergência</h4>
                    <p>Deixe R$ 2.000–3.000 disponíveis para emergências veterinárias.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Encontre o veterinário antes de adotar</h4>
                    <p>Identifique um especialista em exóticos e saiba os custos da consulta.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Monte o orçamento anual</h4>
                    <p>Planeje pelo menos R$ 4.000–6.000/ano para 2 ratos, sem emergências.</p>
                  </div>
                </li>
              </ol>
            </section>

            <section className="g-section" id="resumo">
              <span className="g-label">13 — Síntese</span>
              <h2>Resumo financeiro completo</h2>
              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Categoria</th>
                      <th>Econômico</th>
                      <th>Recomendado</th>
                      <th>Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Custo inicial — uma vez</td>
                      <td className="num">R$ 650</td>
                      <td className="num">R$ 1.340</td>
                      <td className="num">R$ 2.550</td>
                    </tr>
                    <tr>
                      <td>Custo mensal recorrente</td>
                      <td className="num">R$ 165</td>
                      <td className="num">R$ 340</td>
                      <td className="num">R$ 610</td>
                    </tr>
                    <tr>
                      <td>Custo anual — sem emergências</td>
                      <td className="num">R$ 1.980</td>
                      <td className="num">R$ 4.080</td>
                      <td className="num">R$ 7.320</td>
                    </tr>
                    <tr className="total">
                      <td>Fundo de emergência recomendado</td>
                      <td className="num">—</td>
                      <td className="num">R$ 2.000–3.000</td>
                      <td className="num">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">14 — Decisão responsável</span>
              <h2>Conclusão</h2>
              <p>
                Ter ratos Twister tem custos significativos, especialmente porque você precisa de
                pelo menos 2. Os valores variam conforme a qualidade dos produtos e a região do Brasil.
              </p>
              <p>
                <strong>Planeje financeiramente antes de adotar</strong> e esteja preparado para
                custos inesperados. O investimento vale a pena pelo amor, companheirismo e alegria
                que esses animais proporcionam.
              </p>
              <p>
                Não adote se não tiver condições financeiras de proporcionar cuidados adequados,
                incluindo emergências veterinárias. O bem-estar dos animais vem sempre em primeiro lugar.
              </p>
              <div className="g-note good">
                <span className="g-note-label">Dica final</span>
                <p>
                  Se você está começando, escolha a opção recomendada: é um bom equilíbrio entre
                  custo e qualidade. Faça upgrades futuros conforme sua situação financeira melhorar.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Quanto devo separar para começar?</h3>
              <p>
                Para a opção recomendada, o investimento inicial é de R$ 1.340. No checklist de
                planejamento, tenha pelo menos R$ 1.000–1.500 disponíveis, além do fundo de emergência.
              </p>

              <h3>Qual é o custo mensal para dois ratos?</h3>
              <p>
                A faixa estimada é de R$ 165–610 por mês, conforme o padrão dos produtos. Na opção
                recomendada, o total é de R$ 340 mensais e o planejamento sugere reservar R$ 300–400.
              </p>

              <h3>De quanto deve ser o fundo de emergência?</h3>
              <p>
                O mínimo sugerido é R$ 1.000–1.500, o recomendado é R$ 2.000–3.000 e o ideal é
                R$ 3.000–5.000. Ele deve estar disponível antes da adoção.
              </p>

              <h3>Posso economizar na gaiola, na ração ou no veterinário?</h3>
              <p>
                Nesses itens, não. Prefira economizar com brinquedos caseiros, compras em volume ou
                em grupo, alimentos da estação, limpeza preventiva e comparação de preços, sem reduzir
                a qualidade dos cuidados essenciais.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo4
