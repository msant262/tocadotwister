import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import '../../styles/shared.css'
import './Artigos.css'

const toc = [
  { id: 'altamente-toxicos', label: 'Altamente tóxicos: nunca dar' },
  { id: 'riscos', label: 'Risco potencial: evitar' },
  { id: 'moderacao', label: 'Alimentos que exigem moderação' },
  { id: 'informacoes-insuficientes', label: 'Informações insuficientes' },
  { id: 'ingestao-acidental', label: 'Ingestão acidental' },
  { id: 'sintomas', label: 'Sintomas de intoxicação' },
  { id: 'prevencao', label: 'Prevenção' },
  { id: 'processados', label: 'Processados e industrializados' },
  { id: 'regra-de-ouro', label: 'Regra de ouro' },
  { id: 'conclusao', label: 'Conclusão' },
  { id: 'faq', label: 'Perguntas frequentes' },
]

const Artigo3 = () => {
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
          <p className="g-kicker">Artigo · Alimentação</p>
          <h1>Lista completa de alimentos tóxicos para ratos</h1>
          <p className="g-lede">
            Conheça os alimentos que devem ser evitados, os que exigem atenção especial e aqueles
            sobre os quais ainda não há informações suficientes para manter seus Twisters seguros.
          </p>
          <div className="g-meta">
            <span>Publicado em: 06/01/2026</span>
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
            <section className="g-section" id="altamente-toxicos">
              <span className="g-label">01 — Perigo grave</span>
              <h2>Alimentos altamente tóxicos: nunca dar</h2>
              <p className="g-intro">
                Estes alimentos podem causar morte ou danos graves. <strong>Nunca os ofereça,
                em qualquer quantidade.</strong>
              </p>

              <div className="g-note danger">
                <span className="g-note-label">Emergência</span>
                <p>
                  Se seu rato ingeriu algo tóxico, procure um veterinário de exóticos imediatamente.
                  Não espere os sintomas aparecerem: cada minuto conta em casos de intoxicação.
                </p>
              </div>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Alimento</th>
                      <th>Toxina</th>
                      <th>Efeitos</th>
                      <th>Fontes, formas e cuidados</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-bad">
                      <td>Chocolate</td>
                      <td>Teobromina</td>
                      <td>Vômitos, diarreia, convulsões, arritmia cardíaca e morte.</td>
                      <td>
                        Chocolate escuro é o mais perigoso; chocolate ao leite e branco também são
                        proibidos. Não existe quantidade segura: qualquer quantidade pode ser fatal.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Cítricos para machos</td>
                      <td>d-limoneno, presente no óleo da casca</td>
                      <td>Danos renais graves, insuficiência renal e potencial carcinogênico.</td>
                      <td>
                        Laranja, limão, tangerina, toranja, lima e bergamota. Machos nunca devem
                        consumir; fêmeas somente com moderação extrema e raramente.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Alho e cebola</td>
                      <td>Compostos de enxofre: tiosulfato e alicina</td>
                      <td>Anemia hemolítica, destruição de glóbulos vermelhos, fraqueza e morte.</td>
                      <td>
                        Inclui cebola, alho, cebolinha, alho-poró e chalota, crus, cozidos, em pó,
                        desidratados ou em temperos. São tóxicos em qualquer quantidade; evite até
                        traços em alimentos preparados.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Cafeína</td>
                      <td>Cafeína</td>
                      <td>Agitação extrema, convulsões, arritmia cardíaca, hipertermia e morte.</td>
                      <td>
                        Café, chá preto, chá verde, refrigerantes de cola, energéticos e chocolate.
                        Ratos são extremamente sensíveis; mesmo pequenas quantidades são perigosas.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Álcool</td>
                      <td>Etanol</td>
                      <td>Depressão do sistema nervoso central, coma, insuficiência hepática e morte.</td>
                      <td>
                        Bebidas alcoólicas, alimentos fermentados com álcool e extratos alcoólicos.
                        Qualquer quantidade é perigosa: ratos não metabolizam álcool adequadamente.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Adoçantes artificiais</td>
                      <td>Xilitol, aspartame, sucralose, sacarina, acessulfame K, stevia, eritritol e neotame</td>
                      <td>Hipoglicemia grave, insuficiência hepática, danos neurológicos, convulsões e morte.</td>
                      <td>
                        Produtos diet ou light, gomas sem açúcar, balas e refrigerantes zero. Mesmo
                        adoçantes naturais como stevia são tóxicos; nunca dê produtos diet ou light.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Feijão cru</td>
                      <td>Lectinas e fitatos</td>
                      <td>Vômitos, diarreia severa, danos ao trato digestivo, distensão intestinal e obstrução.</td>
                      <td>
                        Todos os tipos crus: preto, carioca, branco, fradinho e outros. Feijão bem
                        cozido é seguro; nunca ofereça cru ou malcozido.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Abacate: casca e caroço</td>
                      <td>Persina</td>
                      <td>Dificuldade respiratória, acúmulo de líquido no peito e morte.</td>
                      <td>
                        São tóxicos casca, caroço, polpa próxima a eles, folhas e galhos. A polpa central
                        pode ser oferecida em quantidade muito pequena e raramente, mas é melhor evitar
                        completamente.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Sementes e caroços de frutas</td>
                      <td>Amigdalina, que libera cianeto na digestão</td>
                      <td>Intoxicação por cianeto, dor abdominal, convulsões e morte.</td>
                      <td>
                        Maçã, pera, cereja, pêssego, damasco, nectarina e ameixa. A fruta é segura,
                        mas sempre remova sementes e caroços antes de oferecer.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Ruibarbo</td>
                      <td>Ácido oxálico em níveis muito altos</td>
                      <td>Intoxicação, problemas renais graves, cálculos e insuficiência renal.</td>
                      <td>
                        Folhas são as partes mais tóxicas, mas os talos também são tóxicos. Evite
                        completamente: não há quantidade segura.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Queijos azuis</td>
                      <td>Roquefortina C, produzida pelo fungo Penicillium roqueforti</td>
                      <td>Distúrbios neurológicos, convulsões e problemas digestivos.</td>
                      <td>
                        Gorgonzola, Roquefort, Stilton e outros queijos com fungos azuis. São tóxicos
                        mesmo em pequenas quantidades; outros queijos podem ser dados com moderação.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Milho seco mal armazenado</td>
                      <td>Aflatoxinas, produzidas por fungos Aspergillus</td>
                      <td>Danos hepáticos graves, câncer e morte.</td>
                      <td>
                        O armazenamento inadequado permite o crescimento de fungos. Milho fresco é
                        seguro; evite milho seco que possa estar mofado ou mal armazenado.
                      </td>
                    </tr>
                    <tr className="is-bad">
                      <td>Folhas e caules de tomate e batata</td>
                      <td>Solanina</td>
                      <td>Problemas digestivos, fraqueza e confusão; grandes quantidades podem ser fatais.</td>
                      <td>
                        Evite folhas, caules, brotos e frutos verdes de tomate. Tomate maduro e batata
                        cozida são seguros; batata verde também contém solanina.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="riscos">
              <span className="g-label">02 — Risco potencial</span>
              <h2>Evitar ou oferecer com extremo cuidado</h2>
              <p className="g-intro">
                Estes alimentos podem ser perigosos em certas situações ou quantidades. É melhor
                evitá-los; se forem oferecidos, exigem extremo cuidado e moderação.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Alimento</th>
                      <th>Risco e circunstância</th>
                      <th>Recomendação</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-warn">
                      <td>Cítricos para fêmeas</td>
                      <td>A acidez pode irritar a mucosa gástrica com consumo excessivo ou frequente.</td>
                      <td>Evite ou ofereça muito raramente e em quantidades mínimas. Machos nunca devem consumir.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Manga, especialmente para machos</td>
                      <td>O d-limoneno da casca tem potencial carcinogênico para machos, sobretudo com consumo excessivo da casca.</td>
                      <td>Remova sempre a casca. Ofereça apenas a polpa, raramente e em pequenas quantidades.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Cebola e cebolinha em pequenas quantidades</td>
                      <td>Consumo frequente ou em grandes quantidades pode causar anemia hemolítica.</td>
                      <td>
                        Evite completamente e nunca ofereça intencionalmente. Pequenas quantidades
                        acidentais geralmente não causam problemas, mas evitar é o mais seguro.
                      </td>
                    </tr>
                    <tr className="is-warn">
                      <td>Couve-de-Bruxelas e repolho roxo</td>
                      <td>Antinutrientes destroem tiamina (vitamina B1); consumo frequente ou grande também causa gases e desconforto.</td>
                      <td>
                        Evite ou ofereça muito raramente e em porções muito pequenas. Repolho verde
                        comum pode causar gases, mas é menos problemático.
                      </td>
                    </tr>
                    <tr className="is-warn">
                      <td>Gengibre e pimentas</td>
                      <td>Qualquer quantidade significativa pode causar arritmia, irritação gastrointestinal e queimação.</td>
                      <td>Evite completamente: são termogênicos e podem causar problemas cardíacos em ratos.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Carnes gordurosas</td>
                      <td>
                        Consumo frequente ou grande pode causar diarreia, pele oleosa, doenças hepáticas,
                        obesidade e maior predisposição a tumores. Ratos não metabolizam bem gorduras animais.
                      </td>
                      <td>Evite. Se oferecer carne, escolha magra, cozida e sem sal, muito raramente.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Alimentos pegajosos</td>
                      <td>
                        Manteiga de amendoim espessa, doces pastosos, jaca, queijo derretido e marshmallows
                        aderem à garganta e podem causar engasgo, asfixia e morte.
                      </td>
                      <td>Evite completamente ou dilua muito, como manteiga de amendoim diluída em água.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Jaca</td>
                      <td>Qualquer quantidade oferece alto risco de engasgo e asfixia pela textura pegajosa e fibrosa.</td>
                      <td>Evite completamente: a textura pode obstruir as vias aéreas.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Alimentos com muito sal</td>
                      <td>
                        Podem causar intoxicação por sódio, desidratação, problemas renais, vômitos,
                        diarreia, tremores e convulsões. Ratos são muito sensíveis ao sal.
                      </td>
                      <td>Evite alimentos salgados; produtos processados geralmente contêm sal excessivo.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Alimentos com muito açúcar</td>
                      <td>
                        Consumo frequente ou grande favorece obesidade, resistência à insulina, diabetes,
                        problemas dentários e distúrbios metabólicos.
                      </td>
                      <td>Evite doces e açucarados, embora ratos adorem açúcar; prefira frutas naturais.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Insetos selvagens</td>
                      <td>Insetos capturados na natureza podem transmitir parasitas e doenças ou conter pesticidas.</td>
                      <td>Evite. Se oferecer insetos, use fontes confiáveis, como pet shops; insetos de criação são seguros.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Granola, muesli e mixes de grãos para humanos</td>
                      <td>
                        Produtos industrializados geralmente contêm adoçantes extremamente tóxicos, sal
                        e açúcar. Mesmo versões sem açúcar costumam conter adoçantes.
                      </td>
                      <td>Evite completamente; se quiser oferecer um mix, prepare-o em casa e sem aditivos.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="moderacao">
              <span className="g-label">03 — Moderação</span>
              <h2>Alimentos que requerem atenção</h2>
              <p className="g-intro">
                Geralmente são seguros, mas podem causar problemas quando oferecidos em excesso
                ou com frequência.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Alimento</th>
                      <th>Preocupação</th>
                      <th>Como oferecer</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-warn">
                      <td>Espinafre</td>
                      <td>O ácido oxálico pode interferir na absorção de cálcio; o excesso pode causar problemas renais a longo prazo.</td>
                      <td>Não é tóxico; ofereça ocasionalmente e em pequenas quantidades.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Brócolis e repolho</td>
                      <td>Podem causar gases e desconforto abdominal; alguns ratos são mais sensíveis.</td>
                      <td>Geralmente seguros em pequenas quantidades; observe as reações.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Laticínios</td>
                      <td>Alguns ratos são intolerantes à lactose. Evite queijos azuis.</td>
                      <td>Ofereça pouco e observe; queijos duros geralmente são melhor tolerados.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Nozes e sementes</td>
                      <td>O alto teor de gordura pode causar obesidade.</td>
                      <td>
                        Ofereça como petisco ocasional em pequenas quantidades. Sementes de abóbora
                        são nutritivas e geralmente bem toleradas.
                      </td>
                    </tr>
                    <tr className="is-warn">
                      <td>Pão e massas</td>
                      <td>Têm baixo valor nutricional e podem causar gases, inchaço e ganho de peso.</td>
                      <td>Não são tóxicos, mas trazem pouco benefício; evite ou dê muito raramente.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Uvas e passas</td>
                      <td>
                        Podem causar insuficiência renal em alguns roedores, mas há controvérsia:
                        alguns estudos sugerem risco e outros não.
                      </td>
                      <td>Ofereça com moderação e observe; alguns tutores preferem evitar completamente.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="g-section" id="informacoes-insuficientes">
              <span className="g-label">04 — Incerteza</span>
              <h2>Alimentos com informações insuficientes</h2>
              <p className="g-intro">
                Não há informações científicas suficientes ou existe controvérsia sobre estes itens.
                <strong> Evite até ter certeza da segurança.</strong>
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Frutas exóticas não comuns</h3>
                  <p>
                    Rambutã, lichia, durian, fruta-do-conde e pitaya devem ser evitados até que haja
                    informações confiáveis. Em caso de dúvida, pesquise antes de oferecer.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Vegetais não comuns</h3>
                  <p>
                    Pesquise especificamente vegetais asiáticos e raízes exóticas antes de oferecer.
                    Muitos vegetais são seguros, mas alguns podem ter compostos desconhecidos.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Suplementos e vitaminas</h3>
                  <p>
                    Dosagem e necessidade não são claras sem orientação. Nunca ofereça sem um veterinário
                    especializado: dados incorretamente, suplementos podem ser perigosos.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Alimentos processados específicos</h3>
                  <p>
                    Evite novos industrializados e ingredientes desconhecidos. Prefira alimentos naturais
                    e frescos; se houver dúvida sobre os ingredientes, não ofereça.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="ingestao-acidental">
              <span className="g-label">05 — Emergência</span>
              <h2>O que fazer em caso de ingestão acidental?</h2>
              <p className="g-intro">Se seu rato ingeriu algo tóxico, aja rapidamente: cada minuto conta.</p>

              <ol className="g-steps">
                <li>
                  <div>
                    <h3>Mantenha a calma</h3>
                    <p>Não entre em pânico; você precisa pensar claramente para ajudar seu rato.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Identifique o alimento</h3>
                    <p>Saiba exatamente o que foi ingerido, em que quantidade e há quanto tempo.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Contate um veterinário imediatamente</h3>
                    <p>
                      Não espere sintomas. Ligue agora para um veterinário de exóticos; se não houver
                      um disponível, ligue para qualquer veterinário e explique a urgência.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Não induza vômito</h3>
                    <p>
                      Só faça isso se o veterinário instruir especificamente. Alguns alimentos podem
                      causar mais dano ao voltar.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Monitore o rato</h3>
                    <p>Observe comportamento, apetite, fezes e respiração; anote tudo para o veterinário.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Mantenha o rato confortável</h3>
                    <p>Deixe-o aquecido, calmo e com água fresca, se não estiver vomitando.</p>
                  </div>
                </li>
              </ol>

              <div className="g-note danger">
                <span className="g-note-label">Número de emergência</span>
                <p>
                  Tenha sempre o número de um veterinário de exóticos salvo no telefone. Em uma
                  emergência, cada segundo conta.
                </p>
              </div>
            </section>

            <section className="g-section" id="sintomas">
              <span className="g-label">06 — Sinais de alerta</span>
              <h2>Sintomas de intoxicação</h2>
              <p className="g-intro">
                Após a ingestão de alimento suspeito, qualquer um destes sintomas exige atendimento
                veterinário imediato.
              </p>

              <div className="g-rows">
                <div className="g-row">
                  <span className="g-badge danger">Graves · emergência</span>
                  <h3>Sintomas graves</h3>
                  <ul className="g-cons">
                    <li>Convulsões</li>
                    <li>Dificuldade respiratória</li>
                    <li>Perda de consciência</li>
                    <li>Arritmia cardíaca ou batimentos irregulares</li>
                    <li>Paralisia ou fraqueza extrema</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge danger">Moderados · urgente</span>
                  <h3>Sintomas moderados</h3>
                  <ul className="g-cons">
                    <li>Vômitos persistentes</li>
                    <li>Diarreia severa</li>
                    <li>Letargia extrema</li>
                    <li>Perda completa de apetite</li>
                    <li>Tremores ou espasmos</li>
                  </ul>
                </div>
                <div className="g-row">
                  <span className="g-badge warn">Leves · monitorar e buscar orientação</span>
                  <h3>Sintomas leves</h3>
                  <ul className="g-cons">
                    <li>Náusea ou vômito ocasional</li>
                    <li>Diarreia leve</li>
                    <li>Letargia leve</li>
                    <li>Redução de apetite</li>
                    <li>Comportamento estranho ou desorientado</li>
                  </ul>
                </div>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Importante</span>
                <p>
                  Mesmo sintomas leves podem progredir rapidamente. Não espere para ver se piora:
                  procure orientação veterinária imediatamente.
                </p>
              </div>
            </section>

            <section className="g-section" id="prevencao">
              <span className="g-label">07 — Prevenção</span>
              <h2>Como evitar intoxicação</h2>
              <p className="g-intro">A melhor forma de lidar com intoxicação é preveni-la.</p>

              <div className="g-rows">
                <div className="g-row">
                  <h3>Pesquise antes de dar</h3>
                  <p>Em caso de dúvida, não dê. Pesquise primeiro ou consulte um veterinário.</p>
                </div>
                <div className="g-row">
                  <h3>Mantenha alimentos tóxicos fora do alcance</h3>
                  <p>
                    Ratos são curiosos e exploradores. Guarde alimentos perigosos em locais inacessíveis,
                    especialmente durante o tempo fora da gaiola.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Eduque toda a família</h3>
                  <p>
                    Todos que interagem com os ratos devem saber o que é seguro. Crianças precisam
                    especialmente de supervisão.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Tenha uma lista de referência</h3>
                  <p>Mantenha esta lista impressa ou salva no celular para consulta rápida.</p>
                </div>
                <div className="g-row">
                  <h3>Prepare alimentos separadamente</h3>
                  <p>
                    Use tábuas e utensílios separados para evitar contaminação cruzada com alimentos tóxicos.
                  </p>
                </div>
                <div className="g-row">
                  <h3>Tenha contato de veterinário</h3>
                  <p>
                    Salve sempre o número de um veterinário de exóticos para não perder tempo procurando
                    durante uma emergência.
                  </p>
                </div>
              </div>
            </section>

            <section className="g-section" id="processados">
              <span className="g-label">08 — Industrializados</span>
              <h2>Alimentos processados e industrializados</h2>
              <p className="g-intro">
                Produtos processados para humanos geralmente contêm ingredientes perigosos para ratos.
              </p>

              <div className="g-table-wrap">
                <table className="g-table">
                  <thead>
                    <tr>
                      <th>Ingrediente</th>
                      <th>Problema</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-warn">
                      <td>Sal excessivo</td>
                      <td>Causa desidratação, problemas renais, hipertensão e intoxicação por sódio.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Açúcar excessivo</td>
                      <td>Causa obesidade, diabetes, problemas dentários e distúrbios metabólicos.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Conservantes e aditivos</td>
                      <td>Muitos são tóxicos e podem causar reações alérgicas e problemas digestivos.</td>
                    </tr>
                    <tr className="is-warn">
                      <td>Temperos e condimentos</td>
                      <td>Podem conter alho, cebola ou outros ingredientes tóxicos.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="g-note warn">
                <span className="g-note-label">Evite</span>
                <p>
                  Salgadinhos, doces, industrializados, fast food, comidas com temperos fortes, produtos
                  diet ou light com adoçantes artificiais e enlatados com muito sal ou conservantes.
                </p>
              </div>
            </section>

            <section className="g-section" id="regra-de-ouro">
              <span className="g-label">09 — Decisão segura</span>
              <h2>Regra de ouro</h2>
              <div className="g-note info">
                <span className="g-note-label">Quando em dúvida, não dê</span>
                <p>
                  É sempre melhor errar por excesso de cautela do que colocar a vida do rato em risco.
                  Se você não tem certeza absoluta de que um alimento é seguro, não o ofereça.
                </p>
              </div>
            </section>

            <section className="g-section" id="conclusao">
              <span className="g-label">10 — Alimentação responsável</span>
              <h2>Conclusão</h2>
              <p className="g-intro">
                Conhecer os alimentos tóxicos é fundamental para a segurança dos ratos. Esta lista foi
                compilada com base em pesquisas científicas e experiências da comunidade de tutores ao
                redor do mundo.
              </p>
              <p>
                <strong>A prevenção é sempre melhor que o tratamento.</strong> Em caso de dúvida, pesquise
                ou consulte um veterinário especializado em animais exóticos antes de oferecer qualquer
                alimento novo. Mantenha a lista acessível e compartilhe-a com outros tutores.
              </p>
              <div className="g-note good">
                <span className="g-note-label">Dica final</span>
                <p>
                  Para mais informações sobre uma dieta adequada, consulte nosso guia de{' '}
                  <Link to="/alimentacao">Alimentação e Nutrição</Link>.
                </p>
              </div>
            </section>

            <section className="g-section" id="faq">
              <span className="g-label">Perguntas frequentes</span>
              <h2>Perguntas frequentes</h2>

              <h3>Feijão cozido também é proibido?</h3>
              <p>
                Feijão bem cozido é seguro. O perigo está no feijão cru ou malcozido, de qualquer tipo,
                que contém lectinas e fitatos e pode causar danos digestivos graves.
              </p>

              <h3>Posso oferecer frutas que têm sementes ou caroços?</h3>
              <p>
                A polpa de frutas como maçã, pera e pêssego é segura, mas sementes e caroços devem ser
                sempre removidos porque podem liberar cianeto durante a digestão.
              </p>

              <h3>Produtos diet, light ou sem açúcar são seguros?</h3>
              <p>
                Não. Eles podem conter adoçantes artificiais ou naturais tóxicos para ratos, inclusive
                stevia. Nunca ofereça esses produtos.
              </p>

              <h3>Posso esperar se os sintomas forem leves?</h3>
              <p>
                Não. Sintomas leves podem piorar rapidamente. Após ingestão suspeita, procure orientação
                veterinária imediatamente e não induza vômito sem instrução específica.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Artigo3
