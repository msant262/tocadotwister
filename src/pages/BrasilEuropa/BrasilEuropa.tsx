import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './BrasilEuropa.css'

const toc = [
  { id: 'onde-comprar', label: 'Onde comprar' },
  { id: 'tipos-de-gaiolas', label: 'Tipos de gaiolas' },
  { id: 'adaptacoes', label: 'Adaptações criativas' },
  { id: 'alimentacao-substrato', label: 'Alimentação e substrato' },
  { id: 'brinquedos-acessorios', label: 'Brinquedos e acessórios' },
  { id: 'veterinarios', label: 'Veterinários' },
  { id: 'comunidade', label: 'Comunidade e recursos online' },
  { id: 'custos', label: 'Custos no Brasil' },
  { id: 'dicas', label: 'Dicas práticas' },
]

const BrasilEuropa = () => {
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
    <div className="page-brasil">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Guia 05 · Mercado local</p>
          <h1>Recursos no Brasil</h1>
          <p className="g-lede">
            Um guia para encontrar gaiolas, alimentação, substratos, acessórios e atendimento
            veterinário no mercado brasileiro — com faixas de preço, alternativas e adaptações
            que cabem na realidade local.
          </p>
          <div className="g-meta">
            <span>Pet shops</span>
            <span>Lojas online</span>
            <span>Adaptações criativas</span>
          </div>
        </header>

        <div className="g-layout">
          <nav className="g-toc" aria-label="Neste guia">
            <p className="g-toc-title">Neste guia</p>
            <ul>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div ref={contentRef}>
            <section className="g-section" id="onde-comprar">
              <span className="g-label">01 — Compras</span>
              <h2>Onde comprar</h2>
              <p className="g-intro">
                Gaiolas aparecem em redes de pet shops, marketplaces e lojas especializadas.
                Estoque, modelos e preços variam por região e vendedor.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Pet shops físicos</h4>
                  <p>
                    <strong>Petz, Cobasi, Pet Center</strong> e lojas locais especializadas.
                    Comprar presencialmente permite conferir as medidas e a malha antes de levar;
                    a seleção disponível varia por unidade.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Lojas online</h4>
                  <p>
                    <strong>Amazon Brasil, Americanas, Magazine Luiza e Shopee.</strong>{' '}
                    Compare preço, frete e medidas anunciadas; a disponibilidade muda conforme
                    o vendedor e a região.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Mercado Livre</h4>
                  <p>
                    Reúne vendedores e modelos diferentes. Confirme as dimensões, o espaçamento
                    da malha e o frete antes de fechar a compra.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="tipos-de-gaiolas">
              <span className="g-label">02 — Habitação</span>
              <h2>Tipos de gaiolas disponíveis</h2>
              <p className="g-intro">
                O modelo mais fácil de encontrar nem sempre está pronto para ratos. Meça a malha
                e avalie o espaço útil, inclusive quando houver múltiplos níveis.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Tipo</th>
                      <th>Preço médio</th>
                      <th>Observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gaiolas de malha fina</td>
                      <td className="num">R$ 200–600</td>
                      <td>
                        Malha de 0,6–0,8 cm, que pode precisar de adaptação. Há modelos com
                        múltiplos níveis e são fáceis de encontrar.
                      </td>
                    </tr>
                    <tr>
                      <td>Gaiolas para hamsters ou coelhos</td>
                      <td className="num">Preços variados</td>
                      <td>Podem ser adaptadas para ratos; verifique sempre o tamanho da malha.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Atenção à malha</span>
                <p>
                  Ratos podem escapar por malhas maiores que 1 cm. Sempre verifique a medida antes
                  de comprar e, se necessário, reforce a estrutura com tela de arame fino.
                </p>
              </div>
              <p className="g-intro">
                Para avaliar dimensões e enriquecimento do espaço, consulte o guia de{' '}
                <Link to="/habitacao">habitação</Link>.
              </p>
            </section>

            <section className="g-section" id="adaptacoes">
              <span className="g-label">03 — Habitação</span>
              <h2>Adaptações criativas</h2>
              <p className="g-intro">
                Telas, móveis e conexões permitem aproveitar materiais encontrados no Brasil para
                ampliar o habitat sem depender apenas de gaiolas prontas.
              </p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h4>Reforçar a malha</h4>
                    <p>
                      Use <strong>tela de arame fino de 0,5 cm</strong> para reforçar gaiolas com
                      malha grande. <strong>Materiais:</strong> tela e fixadores, disponíveis em
                      lojas de construção. <strong>Custo:</strong> varia conforme a área a cobrir
                      e permite aproveitar a estrutura existente.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Adaptar móveis</h4>
                    <p>
                      Transforme estantes ou armários em gaiolas grandes usando telas.{' '}
                      <strong>Materiais:</strong> móvel, telas e ferramentas. <strong>Custo:</strong>{' '}
                      depende do móvel e dos materiais, mas pode oferecer muito espaço por um preço
                      menor.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Montar gaiolas modulares</h4>
                    <p>
                      Combine múltiplas gaiolas pequenas conectadas com túneis para criar um habitat
                      grande. <strong>Materiais:</strong> gaiolas e túneis. <strong>Custo:</strong>{' '}
                      varia com o número de módulos e conexões.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section className="g-section" id="alimentacao-substrato">
              <span className="g-label">04 — Nutrição e higiene</span>
              <h2>Alimentação e substrato no Brasil</h2>
              <p className="g-intro">
                Pet shops, lojas de ração, feiras e supermercados suprem a maior parte das
                necessidades. A procedência da madeira e a composição dos alimentos merecem atenção.
              </p>

              <h3>Substratos</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <span className="g-badge good">Recomendado</span>
                    <h4>Celulose</h4>
                    <p>
                      Muito absorvente, com bom controle de odor, sem poeira e segura para ratos.
                      Encontrada em pet shops físicos e online; marcas disponíveis incluem{' '}
                      <strong>Chipsi</strong> e <strong>Carefresh</strong> (importado).
                    </p>
                  </div>
                  <span className="meta">R$ 30–80 / pacote</span>
                </div>
                <div className="g-row split">
                  <div>
                    <span className="g-badge warn">Madeira segura</span>
                    <h4>Granulado de madeira</h4>
                    <p>
                      Absorvente, com bom controle de odor e econômico em grandes quantidades.
                      Vendido em pet shops e lojas de ração. Use apenas madeiras seguras: evite
                      pinus, eucalipto e outras madeiras tóxicas.
                    </p>
                  </div>
                  <span className="meta">R$ 20–50 / saco</span>
                </div>
                <div className="g-row">
                  <h4>Maravalha de madeira segura</h4>
                  <p>
                    Disponível em pet shops e econômica. Verifique sempre o tipo de madeira antes
                    de usar.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Papel picado</h4>
                  <p>
                    Alternativa para fazer em casa: use papel sem tinta. É econômico e seguro.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Substratos de papel reciclado</h4>
                  <p>
                    Disponíveis em pet shops, são ecológicos e oferecem boa absorção.
                  </p>
                </div>
              </div>

              <h3>Rações e alimentos</h3>
              <div className="g-rows">
                <div className="g-row">
                  <h4>Rações para hamsters ou coelhos</h4>
                  <p>
                    Podem ser usadas para ratos, mas é preciso verificar a composição e evitar
                    rações com muitos açúcares. Marcas citadas no mercado:{' '}
                    <strong>Nutrópica, Golden e Friskies</strong>.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Rações importadas</h4>
                  <p>
                    <strong>Science Selective</strong> é encontrada em alguns pet shops;{' '}
                    <strong>Oxbow</strong> é rara, mas está disponível online. Os preços costumam
                    ser mais altos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Alimentos frescos</h4>
                  <p>
                    O Brasil oferece grande variedade de frutas e legumes frescos o ano todo.
                    Compre em <strong>feiras livres</strong>, que costumam ter o melhor preço, ou
                    em sacolões, supermercados e hortifrutis.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Frutas e legumes locais</h4>
                  <p>
                    Banana, geralmente muito barata, mamão, abóbora, brócolis, cenoura e muitas
                    outras opções locais podem variar a dieta.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Petiscos comerciais</h4>
                  <p>
                    Disponíveis em pet shops. Verifique os ingredientes e use com moderação.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Petiscos naturais</h4>
                  <p>
                    Nozes e sementes de feiras e supermercados, frutas secas e ovos cozidos são
                    alternativas aos petiscos industrializados.
                  </p>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Complementação</span>
                <p>
                  Como rações específicas para ratos são raras no Brasil, complemente a dieta com
                  alimentos frescos variados. Isso ajuda a suprir lacunas nutricionais e costuma
                  sair muito mais barato.
                </p>
              </div>
              <p className="g-intro">
                Veja como montar uma dieta adequada no guia de{' '}
                <Link to="/alimentacao">alimentação</Link>.
              </p>
            </section>

            <section className="g-section" id="brinquedos-acessorios">
              <span className="g-label">05 — Enriquecimento</span>
              <h2>Brinquedos e acessórios</h2>
              <p className="g-intro">
                É possível comprar itens prontos ou criar enriquecimento com materiais baratos,
                reciclados e encontrados em lojas de bairro.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Pet shops</h4>
                  <p>
                    Procure brinquedos para hamsters e coelhos, redes de descanso, casinhas,
                    escadas e túneis.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Lojas online</h4>
                  <p>
                    Mercado Livre, Shopee, Amazon Brasil e lojas especializadas em pets reúnem
                    brinquedos e acessórios.
                  </p>
                </div>
                <div className="g-row">
                  <h4>DIY: materiais baratos no Brasil</h4>
                  <p>
                    Rolos de papel higiênico são gratuitos; caixas de papelão podem ser conseguidas
                    em supermercados; cordas de algodão, em lojas de tecido; e madeira segura, em
                    lojas de construção.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Onde encontrar materiais</h4>
                  <p>
                    Lojas de R$ 1,99, lojas de construção, lojas de tecido e a reciclagem doméstica
                    são boas fontes para projetos caseiros.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Lojas de artesanato e construção</h4>
                  <p>
                    Lojas de artesanato oferecem materiais para DIY, cordas, tecidos e ferramentas
                    básicas. Lojas de construção fornecem telas de arame, madeira segura e
                    ferramentas.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="veterinarios">
              <span className="g-label">06 — Saúde</span>
              <h2>Veterinários no Brasil</h2>
              <p className="g-intro">
                O atendimento a animais exóticos e pequenos mamíferos exige pesquisa antecipada.
                Nem todo profissional tem experiência com ratos.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge warn">Desafio local</span>
                  <h4>Situação no Brasil</h4>
                  <p>
                    Veterinários de exóticos são raros e estão concentrados em grandes centros
                    urbanos. Muitos profissionais não têm experiência com ratos, pode ser difícil
                    encontrar atendimento qualificado e os custos podem ser altos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Grupos e comunidades</h4>
                  <p>
                    Busque indicações em grupos no Facebook e no WhatsApp, fóruns online e redes
                    sociais de tutores.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Pesquisa online</h4>
                  <p>
                    Pesquise por “veterinário exóticos [sua cidade]”, consulte o CRMV do seu estado
                    e peça recomendações em grupos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Antes de precisar</h4>
                  <p>
                    Identifique um veterinário antes de uma emergência, salve contatos, visite a
                    clínica previamente e pergunte sobre a experiência do profissional com ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Em emergências</h4>
                  <p>
                    Tenha o contato salvo no celular, saiba o endereço da clínica, prepare o
                    transporte e mantenha um kit de emergência em casa.
                  </p>
                </div>
              </div>

              <div className="g-note danger">
                <span className="g-note-label">Crítico</span>
                <p>
                  Sempre tenha um veterinário de exóticos identificado antes de precisar.
                  Emergências acontecem, e procurar atendimento só nesse momento faz perder tempo.
                  Pesquise na sua região e mantenha o contato salvo.
                </p>
              </div>
            </section>

            <section className="g-section" id="comunidade">
              <span className="g-label">07 — Rede de apoio</span>
              <h2>Comunidade e recursos online</h2>
              <p className="g-intro">
                Outros tutores ajudam a localizar produtos e profissionais, além de compartilhar
                experiências que fazem sentido para a realidade brasileira.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Facebook</h4>
                  <p>
                    Há grupos de tutores de ratos e grupos regionais para compartilhar experiências
                    e recomendações de produtos e veterinários.
                  </p>
                </div>
                <div className="g-row">
                  <h4>WhatsApp</h4>
                  <p>
                    Grupos locais oferecem suporte rápido e compartilhamento de dicas.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Conteúdo em português</h4>
                  <p>
                    Sites especializados, blogs de tutores, vídeos no YouTube, fóruns e comunidades
                    ampliam o repertório de cuidados.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Conteúdo em inglês</h4>
                  <p>
                    Vale traduzir recursos europeus e americanos, incluindo guias completos e
                    pesquisas científicas.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Benefícios da comunidade</h4>
                  <ul className="g-pros">
                    <li>Dicas específicas para o Brasil</li>
                    <li>Recomendações de produtos locais e indicações de veterinários</li>
                    <li>Suporte emocional e compartilhamento de experiências</li>
                    <li>Alertas sobre produtos perigosos</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="g-section" id="custos">
              <span className="g-label">08 — Planejamento financeiro</span>
              <h2>Custos no Brasil</h2>
              <p className="g-intro">
                As faixas abaixo reúnem gastos iniciais, mensais e eventuais. Elas variam com a
                região, a qualidade dos produtos e as necessidades de saúde.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Referência</th>
                      <th>Faixa</th>
                      <th>Observações</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Gaiola</td>
                      <td>Inicial</td>
                      <td className="num">R$ 200–600</td>
                      <td>Depende do tamanho e da qualidade; adaptações criativas podem reduzir o custo.</td>
                    </tr>
                    <tr>
                      <td>Substrato</td>
                      <td>Mensal</td>
                      <td className="num">R$ 30–80</td>
                      <td>Celulose é a melhor opção; comprar em grandes quantidades economiza.</td>
                    </tr>
                    <tr>
                      <td>Ração</td>
                      <td>Mensal</td>
                      <td className="num">R$ 20–60</td>
                      <td>Ração para hamsters ou coelhos; alimentos frescos complementam e são baratos.</td>
                    </tr>
                    <tr>
                      <td>Brinquedos e acessórios</td>
                      <td>Conforme necessário</td>
                      <td className="num">R$ 0–200</td>
                      <td>DIY pode ser quase grátis, e materiais reciclados são ótimos.</td>
                    </tr>
                    <tr>
                      <td>Consulta veterinária</td>
                      <td>Por consulta</td>
                      <td className="num">R$ 100–300</td>
                      <td>Varia muito por região; emergências podem custar mais.</td>
                    </tr>
                    <tr>
                      <td>Medicamentos e tratamentos</td>
                      <td>Por tratamento</td>
                      <td className="num">R$ 50–500+</td>
                      <td>Depende do problema; alguns medicamentos são caros.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Dica de economia</span>
                <p>
                  Brinquedos caseiros, adaptações de gaiolas e alimentos frescos de feiras podem
                  economizar muito sem comprometer a qualidade de vida dos ratos.
                </p>
              </div>
              <p className="g-intro">
                Veja o detalhamento no artigo{' '}
                <Link to="/artigos/custo-brasil">quanto custa ter um rato Twister no Brasil?</Link>
              </p>
            </section>

            <section className="g-section" id="dicas">
              <span className="g-label">09 — Economia</span>
              <h2>Dicas práticas</h2>
              <p className="g-intro">
                Comparar canais, comprar com planejamento e usar a criatividade ajuda a aproveitar
                o mercado brasileiro sem abrir mão do essencial.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h4>Compare preços e frete</h4>
                  <p>
                    Mercado Livre, Shopee e Amazon podem ter preços diferentes para o mesmo produto.
                    Compare lojas e plataformas e inclua o frete no valor final.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Aproveite as feiras livres</h4>
                  <p>
                    Frutas e legumes frescos costumam custar muito menos que no supermercado e são
                    ótimos para complementar a dieta dos ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Seja criativo</h4>
                  <p>
                    Materiais reciclados e brinquedos DIY são econômicos, divertidos e permitem
                    personalização total para os ratos.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Participe de grupos</h4>
                  <p>
                    Grupos brasileiros compartilham dicas específicas para a nossa realidade,
                    recomendações de produtos locais e indicações de veterinários.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Compre em quantidade</h4>
                  <p>
                    Substratos e rações em grandes quantidades saem mais baratos. Organize compras
                    coletivas com outros tutores.
                  </p>
                </div>
                <div className="g-row">
                  <h4>Priorize o essencial</h4>
                  <p>
                    Invista primeiro em espaço adequado, alimentação balanceada, enriquecimento e
                    cuidados veterinários. O resto é complemento.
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

export default BrasilEuropa
