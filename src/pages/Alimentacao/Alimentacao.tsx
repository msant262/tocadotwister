import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Alimentacao.css'

const toc = [
  { id: 'base-racao', label: 'Ração extrusada vs. mix' },
  { id: 'nutrientes', label: 'Nutrientes essenciais' },
  { id: 'permitidos', label: 'Alimentos permitidos' },
  { id: 'proibidos', label: 'Alimentos proibidos e tóxicos' },
  { id: 'rotina', label: 'Rotina de alimentação' },
  { id: 'hidratacao', label: 'Hidratação' },
  { id: 'petiscos', label: 'Petiscos e recompensas' },
  { id: 'problemas', label: 'Problemas alimentares comuns' },
]

const Alimentacao = () => {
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
    <div className="page-alimentacao">
      <Container>
        <header className="g-hero" ref={heroRef}>
          <p className="g-kicker">Guia 03 · Nutrição</p>
          <h1>Alimentação e nutrição</h1>
          <p className="g-lede">
            Uma dieta saudável começa com boa ração, água fresca e escolhas seguras.
            Consulte proporções, porções e alimentos permitidos para cuidar dos seus ratos
            com equilíbrio — sem abrir mão da variedade.
          </p>
          <div className="g-meta">
            <span>Base: ração extrusada</span>
            <span>Água sempre disponível</span>
            <span>Tóxicos: nunca</span>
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
            <section className="g-section" id="base-racao">
              <span className="g-label">01 — Base da dieta</span>
              <h2>Ração extrusada vs. mix de sementes</h2>
              <p className="g-intro">
                A alimentação é fundamental para a saúde e a longevidade dos ratos. As duas
                opções mais discutidas entre criadores têm perfis diferentes: a extrusada
                simplifica o equilíbrio nutricional; o mix exige mais estudo e acompanhamento.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Aspecto</th>
                      <th>Ração extrusada</th>
                      <th>Mix de sementes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Perfil</td>
                      <td>
                        <span className="g-badge good">Recomendado</span>
                        <br />
                        Opção mais segura para quem está começando.
                      </td>
                      <td>
                        <span className="g-badge warn">Avançado</span>
                        <br />
                        Exige conhecimento para compor e monitorar a dieta.
                      </td>
                    </tr>
                    <tr>
                      <td>Vantagens</td>
                      <td>
                        <ul className="g-pros">
                          <li>Nutrição balanceada e completa</li>
                          <li>Não permite selecionar apenas algumas partes, evitando desequilíbrio</li>
                          <li>Fácil de encontrar e armazenar</li>
                          <li>Menor risco de deficiências nutricionais</li>
                          <li>Facilita o controle de peso</li>
                        </ul>
                      </td>
                      <td>
                        <ul className="g-pros">
                          <li>Mais natural e interessante para os ratos</li>
                          <li>Permite variedade</li>
                          <li>Pode ser mais barato</li>
                          <li>Proporciona enriquecimento comportamental</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td>Desvantagens</td>
                      <td>
                        <ul className="g-cons">
                          <li>Pode ser menos interessante para os ratos</li>
                          <li>Algumas marcas usam ingredientes de baixa qualidade</li>
                          <li>Pode ser mais cara</li>
                        </ul>
                      </td>
                      <td>
                        <ul className="g-cons">
                          <li>Ratos podem selecionar apenas as partes favoritas</li>
                          <li>Há risco de desequilíbrio nutricional</li>
                          <li>Requer conhecimento para balancear corretamente</li>
                          <li>Pode ser difícil encontrar um mix adequado no Brasil</li>
                          <li>Necessita monitoramento constante</li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note good">
                <span className="g-note-label">Recomendação para iniciantes</span>
                <p>
                  Escolha uma <strong>ração extrusada de boa qualidade</strong>. Se optar por
                  mix, estude bem a composição e monitore o peso dos ratos regularmente.
                  Para revisar os demais cuidados iniciais, consulte o guia{' '}
                  <Link to="/basico">O Básico para iniciantes</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="nutrientes">
              <span className="g-label">02 — Equilíbrio nutricional</span>
              <h2>Nutrientes essenciais</h2>
              <p className="g-intro">
                Ratos precisam de proteínas, carboidratos, gorduras, fibras, vitaminas e
                minerais em proporções adequadas. Uma ração balanceada é a base; os alimentos
                frescos entram como complemento.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Nutriente</th>
                      <th>Necessidade</th>
                      <th>Função</th>
                      <th>Fontes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Proteínas</td>
                      <td className="num">12–16% da dieta</td>
                      <td>Crescimento, reparo de tecidos e sistema imunológico.</td>
                      <td>Ração de qualidade, ovos, frango, peixe e insetos.</td>
                    </tr>
                    <tr>
                      <td>Carboidratos</td>
                      <td className="num">40–50% da dieta</td>
                      <td>Principal fonte de energia para as atividades diárias.</td>
                      <td>Ração, arroz, massas, frutas e legumes.</td>
                    </tr>
                    <tr>
                      <td>Gorduras</td>
                      <td className="num">4–6% da dieta</td>
                      <td>Absorção de vitaminas e saúde da pele.</td>
                      <td>Sementes, nozes com moderação e óleos vegetais.</td>
                    </tr>
                    <tr>
                      <td>Fibras</td>
                      <td className="num">10–15% da dieta</td>
                      <td>Saúde digestiva e prevenção da obesidade.</td>
                      <td>Legumes, verduras e ração com fibras.</td>
                    </tr>
                    <tr>
                      <td>Vitaminas e minerais</td>
                      <td className="num">Variada</td>
                      <td>Vitamina D, cálcio, fósforo e outros nutrientes essenciais.</td>
                      <td>Ração balanceada e alimentos frescos variados.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="permitidos">
              <span className="g-label">03 — Complementos seguros</span>
              <h2>Alimentos permitidos</h2>
              <p className="g-intro">
                Alimentos frescos complementam a ração e tornam a rotina mais variada. Lave
                bem os vegetais, respeite o preparo indicado e use a variedade também como{' '}
                <Link to="/enriquecimento">enriquecimento</Link>.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Categoria</th>
                      <th>Alimentos e preparo</th>
                      <th>Frequência e cuidados</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-good">
                      <td>Frutas</td>
                      <td>
                        Maçã sem sementes; banana; uva sem sementes; melão; melancia; manga;
                        pêssego; pera; morango; framboesa; ameixa; cereja sem caroço.
                      </td>
                      <td>
                        <strong>2–3 vezes por semana</strong>, em pequenas quantidades.
                        Evite cítricos para machos — veja os <a href="#proibidos">alimentos proibidos</a>.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Legumes e verduras</td>
                      <td>
                        Brócolis; couve-flor; cenoura; abobrinha; pepino; espinafre com moderação;
                        alface com moderação; ervilha; milho; batata-doce cozida; abóbora; rabanete.
                      </td>
                      <td>
                        Podem ser oferecidos <strong>diariamente</strong>. Lave bem antes de servir.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Proteínas</td>
                      <td>
                        Ovo cozido sem sal; frango cozido sem temperos; peixe cozido sem temperos;
                        iogurte natural sem açúcar; queijo com moderação; insetos desidratados;
                        tenébrios; grilos.
                      </td>
                      <td>
                        Ofereça <strong>2–3 vezes por semana</strong>. Carnes, ovos e peixes
                        devem ser sempre cozidos e servidos sem temperos.
                      </td>
                    </tr>
                    <tr className="is-good">
                      <td>Carboidratos e outros</td>
                      <td>
                        Arroz cozido sem sal; massa cozida sem sal; pão integral com moderação;
                        nozes com moderação e sem sal; sementes de girassol com moderação;
                        aveia; quinoa cozida.
                      </td>
                      <td>
                        Ofereça alimentos ricos em carboidratos <strong>com moderação</strong>{' '}
                        para evitar obesidade.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="proibidos">
              <span className="g-label">04 — Segurança alimentar</span>
              <h2>Alimentos proibidos e tóxicos</h2>
              <p className="g-intro">
                Alguns alimentos causam intoxicação, danos a órgãos e até a morte. Os itens
                abaixo <strong>nunca</strong> devem ser oferecidos nas formas indicadas.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Alimento ou grupo</th>
                      <th>Por que é perigoso</th>
                      <th>Inclui / observação</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-bad">
                      <td>
                        Cítricos para machos<br />
                        <span className="g-badge danger">Fatal</span>
                      </td>
                      <td>
                        Contêm d-limoneno, que causa danos renais graves e pode ser fatal em machos.
                      </td>
                      <td>
                        Laranja, limão, tangerina, toranja e lima. Fêmeas podem consumir cítricos
                        com moderação, mas é mais seguro evitar completamente.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Chocolate<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>
                        Contém teobromina, que ratos não conseguem metabolizar. Pode causar
                        convulsões e morte.
                      </td>
                      <td>Chocolate amargo, ao leite, branco e cacau em pó.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Feijão cru<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>Contém lectinas tóxicas que causam problemas digestivos graves.</td>
                      <td>
                        Sempre cozinhe bem. Feijão bem cozido e sem sal pode ser oferecido
                        ocasionalmente.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Alimentos processados<br />
                        <span className="g-badge danger">Perigoso</span>
                      </td>
                      <td>
                        Sal, açúcar, conservantes e aditivos são prejudiciais e podem causar
                        problemas de saúde a longo prazo.
                      </td>
                      <td>
                        Salgadinhos, doces, biscoitos, alimentos industrializados e comida
                        humana temperada.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Alimentos com cafeína<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>A cafeína é tóxica e pode causar problemas cardíacos e neurológicos.</td>
                      <td>
                        Café, chá preto ou verde, refrigerantes, energéticos e chocolate,
                        que também contém cafeína.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Alimentos com álcool<br />
                        <span className="g-badge danger">Fatal</span>
                      </td>
                      <td>
                        Qualquer quantidade é extremamente perigosa e pode ser fatal; ratos são
                        muito sensíveis ao álcool.
                      </td>
                      <td>Bebidas alcoólicas, alimentos com álcool e fermentados.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Alho e cebola<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>
                        Contêm compostos que podem causar anemia hemolítica, com destruição
                        de glóbulos vermelhos.
                      </td>
                      <td>Alho, cebola, cebolinha e alho-poró em qualquer forma.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Abacate<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>Contém persina, toxina que pode causar problemas cardíacos e respiratórios.</td>
                      <td>Polpa, caroço e casca.</td>
                    </tr>
                    <tr className="is-bad">
                      <td>
                        Ruibarbo<br />
                        <span className="g-badge danger">Tóxico</span>
                      </td>
                      <td>Contém ácido oxálico, que pode causar problemas renais graves.</td>
                      <td>Ruibarbo em qualquer forma.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note danger">
                <span className="g-note-label">Risco máximo</span>
                <p>
                  <strong>Álcool em qualquer quantidade</strong>, cítricos para machos e
                  chocolate estão entre os itens mais perigosos: podem ser fatais. Não ofereça
                  nem pequenas amostras. Amplie a lista de cuidados no artigo{' '}
                  <Link to="/artigos/alimentos-toxicos">alimentos tóxicos para ratos</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="rotina">
              <span className="g-label">05 — Quantidade e frequência</span>
              <h2>Rotina de alimentação</h2>
              <p className="g-intro">
                Porções adequadas e horários regulares ajudam a manter a saúde e prevenir a
                obesidade. Ajuste a oferta à idade, à condição corporal e à fase de vida.
              </p>

              <h3>Quantidade diária</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Ratos adultos</h4>
                    <p>Ração distribuída ao longo do dia.</p>
                  </div>
                  <span className="meta">15–20 g/rato/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Filhotes</h4>
                    <p>De 3 a 8 semanas, com alimentos frescos além da ração.</p>
                  </div>
                  <span className="meta">Ração à vontade</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Ratos idosos</h4>
                    <p>Porção menor para animais menos ativos.</p>
                  </div>
                  <span className="meta">12–15 g/rato/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Fêmeas prenhes ou lactantes</h4>
                    <p>Ração à vontade, com proteína extra.</p>
                  </div>
                  <span className="meta">À vontade + proteína</span>
                </div>
              </div>

              <h3>Horários e frequência</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Ração</h4>
                    <p>Divida a oferta entre manhã e noite.</p>
                  </div>
                  <span className="meta">2×/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Alimentos frescos</h4>
                    <p>Servir em pequenas quantidades.</p>
                  </div>
                  <span className="meta">1×/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Proteínas</h4>
                    <p>Complemento à base de ração.</p>
                  </div>
                  <span className="meta">2–3×/semana</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Petiscos</h4>
                    <p>Somente com moderação, como recompensa.</p>
                  </div>
                  <span className="meta">Ocasionalmente</span>
                </div>
              </div>

              <h3>Controle de peso</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Peso ideal de machos</h4>
                    <p>Use a faixa como referência e observe a condição corporal.</p>
                  </div>
                  <span className="meta">300–500 g</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Peso ideal de fêmeas</h4>
                    <p>Use a faixa como referência e observe a condição corporal.</p>
                  </div>
                  <span className="meta">250–400 g</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Monitoramento</h4>
                    <p>Pese seus ratos semanalmente para acompanhar mudanças.</p>
                  </div>
                  <span className="meta">1×/semana</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Sinal de alerta</h4>
                    <p>Ganho ou perda súbita de peso merece atenção.</p>
                  </div>
                  <span className="meta">Variação súbita</span>
                </div>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Limite de jejum</span>
                <p>
                  <strong>Nunca deixe ratos sem comida por mais de 12 horas.</strong> Eles têm
                  metabolismo rápido e podem desenvolver problemas de saúde se ficarem sem
                  alimento por muito tempo.
                </p>
              </div>
            </section>

            <section className="g-section" id="hidratacao">
              <span className="g-label">06 — Água e higiene</span>
              <h2>Hidratação</h2>
              <p className="g-intro">
                Água limpa, fresca e sempre disponível é essencial. A bilha deve ser a fonte
                principal; potes podem complementar, mas exigem trocas mais frequentes. A
                posição dos bebedouros também faz parte de uma{' '}
                <Link to="/habitacao">habitação bem planejada</Link>.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge good">Recomendado</span>
                  <h3>Bebedouros de bilha</h3>
                  <ul className="g-pros">
                    <li>Mantêm a água limpa e fresca</li>
                    <li>Facilitam monitorar o consumo</li>
                    <li>Não derramam e previnem acidentes</li>
                    <li>São higiênicos, com menos contaminação</li>
                    <li>São fáceis de limpar</li>
                  </ul>
                  <p><strong>Recomendação:</strong> use como fonte principal de água.</p>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Complemento</span>
                  <h3>Potes de água</h3>
                  <ul className="g-pros">
                    <li>Oferecem acesso fácil e uma forma mais natural de beber</li>
                    <li>Alguns ratos preferem potes</li>
                  </ul>
                  <ul className="g-cons">
                    <li>A água pode ser contaminada rapidamente</li>
                    <li>Podem derramar e receber substrato</li>
                    <li>Exigem troca de água várias vezes ao dia</li>
                    <li>São menos higiênicos</li>
                  </ul>
                  <p><strong>Atenção:</strong> use apenas como complemento, nunca como única fonte.</p>
                </div>
              </div>

              <h3>Cuidados com a água e o bebedouro</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Troca de água</h4>
                    <p>Troque diariamente, mesmo que ainda haja água no bebedouro.</p>
                  </div>
                  <span className="meta">1×/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Limpeza</h4>
                    <p>Lave com água quente e escova. Evite sabão.</p>
                  </div>
                  <span className="meta">1×/semana</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Monitoramento</h4>
                    <p>Observe o consumo diário; mudanças podem indicar problemas de saúde.</p>
                  </div>
                  <span className="meta">Todos os dias</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Temperatura</h4>
                    <p>Ofereça em temperatura ambiente; evite água muito gelada ou quente.</p>
                  </div>
                  <span className="meta">Ambiente</span>
                </div>
              </div>

              <div className="g-note info">
                <span className="g-note-label">Água sempre disponível</span>
                <p>
                  Use bilhas como fonte principal: <strong>mínimo de 1 bebedouro por rato</strong>,
                  idealmente 2 bebedouros disponíveis. Troque a água diariamente e limpe o
                  bebedouro semanalmente com água quente e escova, evitando sabão.
                </p>
              </div>
            </section>

            <section className="g-section" id="petiscos">
              <span className="g-label">07 — Recompensas</span>
              <h2>Petiscos e recompensas</h2>
              <p className="g-intro">
                Petiscos ajudam no treinamento e no enriquecimento, mas não devem substituir
                uma dieta equilibrada. Prefira opções naturais e acompanhe o peso dos ratos.
              </p>

              <h3>Opções seguras</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Nozes e sementes</h4>
                    <p>Amendoim, nozes e sementes de girassol.</p>
                  </div>
                  <span className="meta">Sem sal · moderação</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Petiscos comerciais</h4>
                    <p>Produtos específicos para ratos, de marcas confiáveis.</p>
                  </div>
                  <span className="meta">Específicos para ratos</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Frutas secas</h4>
                    <p>Passas e damascos secos.</p>
                  </div>
                  <span className="meta">Sem açúcar · moderação</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Proteínas</h4>
                    <p>Pequenos pedaços de ovo cozido ou frango.</p>
                  </div>
                  <span className="meta">Sem temperos</span>
                </div>
              </div>

              <h3>Diretrizes</h3>
              <div className="g-rows">
                <div className="g-row split">
                  <div>
                    <h4>Quantidade</h4>
                    <p>Petiscos não devem ultrapassar 10% da dieta diária.</p>
                  </div>
                  <span className="meta">≤10% da dieta/dia</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Frequência</h4>
                    <p>Ofereça apenas ocasionalmente, como recompensa.</p>
                  </div>
                  <span className="meta">Ocasionalmente</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Escolha</h4>
                    <p>Prefira petiscos saudáveis e naturais.</p>
                  </div>
                  <span className="meta">Saudáveis · naturais</span>
                </div>
                <div className="g-row split">
                  <div>
                    <h4>Monitoramento</h4>
                    <p>Observe o peso dos ratos ao oferecer petiscos.</p>
                  </div>
                  <span className="meta">Peso sob observação</span>
                </div>
              </div>
            </section>

            <section className="g-section" id="problemas">
              <span className="g-label">08 — Acompanhamento</span>
              <h2>Problemas alimentares comuns</h2>
              <p className="g-intro">
                Mudanças de peso, apetite ou mastigação pedem atenção. Identifique as causas
                prováveis, ajuste a rotina e procure avaliação veterinária quando indicado.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Obesidade</h3>
                  <p><strong>Causas:</strong> excesso de comida, petiscos demais e falta de exercício.</p>
                  <ul className="g-pros">
                    <li>Reduza a quantidade de ração oferecida</li>
                    <li>Limite petiscos e alimentos ricos em gordura</li>
                    <li>Aumente o tempo de exercício fora da gaiola</li>
                    <li>Ofereça mais alimentos frescos e menos calóricos</li>
                    <li>Consulte um veterinário para um plano de dieta</li>
                  </ul>
                </div>
                <div className="g-row">
                  <h3>Perda de peso</h3>
                  <p><strong>Causas:</strong> doença, estresse, dentes longos e falta de apetite.</p>
                  <ul className="g-pros">
                    <li>Consulte um veterinário imediatamente</li>
                    <li>Verifique se os dentes estão normais</li>
                    <li>Ofereça alimentos mais palatáveis e nutritivos</li>
                    <li>Reduza fontes de estresse</li>
                    <li>Monitore a ingestão de água</li>
                  </ul>
                </div>
                <div className="g-row">
                  <h3>Seletividade alimentar</h3>
                  <p><strong>Causas:</strong> seleção permitida pelo mix de sementes e preferências individuais.</p>
                  <ul className="g-pros">
                    <li>Use ração extrusada para evitar seleção</li>
                    <li>Se usar mix, monitore o que está sendo consumido</li>
                    <li>Ofereça alimentos frescos variados</li>
                    <li>Introduza novos alimentos gradualmente</li>
                  </ul>
                </div>
                <div className="g-row">
                  <h3>Problemas com os dentes</h3>
                  <p><strong>Causas:</strong> dentes muito longos, má oclusão e falta de desgaste.</p>
                  <ul className="g-pros">
                    <li>Ofereça brinquedos para roer, feitos de madeira segura</li>
                    <li>Consulte um veterinário para aparar os dentes, se necessário</li>
                    <li>Ofereça alimentos que exigem mastigação</li>
                    <li>Monitore o crescimento dos dentes regularmente</li>
                  </ul>
                  <p>
                    Veja opções de brinquedos e atividades no guia de{' '}
                    <Link to="/enriquecimento">enriquecimento ambiental</Link>.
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

export default Alimentacao
