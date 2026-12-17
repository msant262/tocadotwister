import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import anime from 'animejs'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import Stats from '../../components/Stats/Stats'
import logoRato from '../../img/logoRato.png'
import { artigosConfig } from '../Artigos/artigos.config'
import './Home.css'

const guias = [
  {
    to: '/basico',
    idx: '01',
    title: 'O Básico',
    desc: 'O que é um Twister, diferenças para ratos de rua, inteligência, sociabilidade e expectativa de vida.',
    tone: 'tint',
  },
  {
    to: '/habitacao',
    idx: '02',
    title: 'Habitação',
    desc: 'Calcule o espaço necessário, escolha a gaiola ideal e os substratos seguros.',
    tone: '',
  },
  {
    to: '/alimentacao',
    idx: '03',
    title: 'Alimentação',
    desc: 'A melhor nutrição, com tabelas completas de alimentos permitidos e proibidos.',
    tone: '',
  },
  {
    to: '/enriquecimento',
    idx: '04',
    title: 'Enriquecimento',
    desc: 'Brinquedos DIY, foraging e layouts de gaiola para um ambiente estimulante.',
    tone: '',
  },
  {
    to: '/brasil-europa',
    idx: '05',
    title: 'Brasil',
    desc: 'Recursos, produtos e serviços disponíveis no mercado brasileiro para seus ratos.',
    tone: 'tint',
  },
]

const valores = [
  { n: 'V.01', title: 'Precisão', desc: 'Informações verificadas, baseadas em evidências científicas e práticas internacionais.' },
  { n: 'V.02', title: 'Adaptação local', desc: 'Produtos, serviços e recursos disponíveis na realidade brasileira.' },
  { n: 'V.03', title: 'Bem-estar animal', desc: 'A saúde e o bem-estar dos ratos vêm antes de qualquer recomendação.' },
  { n: 'V.04', title: 'Educação', desc: 'A educação é a base de uma criação responsável e bem-sucedida.' },
  { n: 'V.05', title: 'Acessibilidade', desc: 'Conteúdo gratuito e acessível, de iniciantes a criadores experientes.' },
  { n: 'V.06', title: 'Atualização contínua', desc: 'Conteúdo revisado com as descobertas e práticas mais recentes.' },
]

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)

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
  }, [])

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.bento-cell')
      anime({
        targets: cards,
        opacity: [0, 1],
        translateY: [24, 0],
        delay: (_el, i) => i * 80,
        duration: 600,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  useEffect(() => {
    if (aboutRef.current) {
      anime({
        targets: aboutRef.current,
        opacity: [0, 1],
        translateY: [18, 0],
        duration: 700,
        easing: 'easeOutExpo',
        delay: 150,
      })
    }
  }, [])

  useEffect(() => {
    if (valuesRef.current) {
      const items = valuesRef.current.querySelectorAll('.value-item')
      anime({
        targets: items,
        opacity: [0, 1],
        translateY: [14, 0],
        delay: (_el, i) => i * 90,
        duration: 550,
        easing: 'easeOutExpo',
      })
    }
  }, [])

  return (
    <div className="home">
      <section className="home-hero" ref={heroRef}>
        <Container>
          <p className="hero-label">Guia completo · Criação responsável · Brasil</p>
          <h1 className="hero-title">
            Bem-vindo à Toca do <span className="accent">Twister.</span>
          </h1>
          <p className="hero-lede">
            Seu guia completo sobre criação de Ratos Twister no Brasil.
          </p>
          <p className="hero-desc">
            Informações precisas, baseadas em evidências científicas e melhores práticas internacionais,
            adaptadas especialmente para a realidade brasileira. Tudo que você precisa para criar e cuidar
            de seus Ratos Twister de forma responsável e com muito amor.
          </p>
          <div className="hero-buttons">
            <Button as={Link} to="/basico" size="lg">
              Começar agora <span className="btn-arr">→</span>
            </Button>
            <Button as={Link} to="/quiz" variant="outline" size="lg">
              Você está pronto? Teste no quiz
            </Button>
          </div>
          <Stats />
        </Container>
      </section>

      <section className="home-about" ref={aboutRef}>
        <Container>
          <div className="sec-head">
            <span className="sec-label">01 — O essencial</span>
            <div>
              <h2>O que é um Rato Twister?</h2>
              <p className="sec-sub">E por que a Toca do Twister existe.</p>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-side">
              <img src={logoRato} alt="Ilustração de um rato twister em verde sálvia" />
              <div>
                <span className="side-label">Rattus norvegicus</span>
                <p>Linhagem doméstica, criada para companhia.</p>
              </div>
            </div>
            <div className="about-body">
              <p>
                Os Ratos Twister são ratos domésticos criados especificamente para serem animais de estimação.
                Diferente dos ratos de rua, eles são <span className="sage">sociáveis, inteligentes e carinhosos</span>,
                desenvolvidos através de criação seletiva para serem companheiros ideais.
              </p>
              <p>
                São animais extremamente sociais que precisam viver em grupos de pelo menos 2 ratos, com
                expectativa de vida de 2 a 3 anos e cuidados específicos em habitação, alimentação e
                enriquecimento ambiental.
              </p>
              <p>
                A <strong>Toca do Twister</strong> nasceu da necessidade de reunir informações precisas, baseadas
                em evidências científicas e nas melhores práticas internacionais, adaptadas à realidade
                brasileira — um guia completo e acessível para uma criação responsável.
              </p>
              <ul className="hl-list">
                <li>Muito inteligentes e fáceis de treinar</li>
                <li>Extremamente sociáveis e carinhosos</li>
                <li>Perfeitos para viver em ambientes domésticos</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="home-guias">
        <Container>
          <div className="sec-head">
            <span className="sec-label">02 — Guias</span>
            <div>
              <h2>O que você vai aprender</h2>
              <p className="sec-sub">Seis guias completos para criar e cuidar dos seus Ratos Twister.</p>
            </div>
          </div>
          <div className="guias-bento" ref={cardsRef}>
            {guias.map((guia) => (
              <Link key={guia.to} to={guia.to} className={`bento-cell ${guia.tone}`}>
                <span className="cell-idx">
                  {guia.idx} <span className="cell-go">↗</span>
                </span>
                <h3>{guia.title}</h3>
                <p>{guia.desc}</p>
              </Link>
            ))}
            <Link to="/calculadora" className="bento-cell sage">
              <span className="cell-idx">
                06 <span className="cell-go">↗</span>
              </span>
              <h3>Ferramentas</h3>
              <p>Dimensione a gaiola e teste seus conhecimentos com nossas ferramentas interativas.</p>
              <span className="mini-links">
                <span>Calculadora</span>
                <span>Quiz</span>
                <span>Checklist</span>
                <span>Alimentos</span>
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="home-values" ref={valuesRef}>
        <Container>
          <div className="sec-head">
            <span className="sec-label">03 — Valores</span>
            <div>
              <h2>O que nos guia</h2>
            </div>
          </div>
          <div className="values-grid">
            {valores.map((valor) => (
              <div className="value-item" key={valor.n}>
                <span className="v-n">{valor.n}</span>
                <h3>{valor.title}</h3>
                <p>{valor.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-quiz">
        <Container>
          <div className="quiz-grid">
            <div>
              <span className="sec-label quiz-label">04 — Antes de adotar</span>
              <h2>Descubra se você está pronto para ter um Twister</h2>
              <p>
                Responda ao quiz interativo e descubra se você tem os conhecimentos necessários para cuidar
                de Ratos Twister. É rápido, divertido e educativo.
              </p>
              <div className="quiz-feats">
                <span>8 perguntas</span>
                <span>5 minutos</span>
                <span>Resultado instantâneo</span>
              </div>
            </div>
            <div className="quiz-action">
              <Button as={Link} to="/quiz" size="lg">
                Fazer o quiz agora <span className="btn-arr">→</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="home-artigos">
        <Container>
          <div className="sec-head">
            <span className="sec-label">05 — Artigos</span>
            <div>
              <h2>Artigos em destaque</h2>
              <p className="sec-sub">Respostas para as perguntas mais comuns sobre Ratos Twister.</p>
            </div>
          </div>
          <div className="art-list">
            {artigosConfig.map((artigo, index) => (
              <Link
                key={artigo.slug}
                to={`/artigos/${artigo.slug}`}
                className={`art-row${index === 0 ? ' featured' : ''}`}
              >
                <div>
                  <h3>{artigo.title}</h3>
                  <p>{artigo.excerpt}</p>
                </div>
                <span className="art-cat">{artigo.category}</span>
                <span className="art-go">→</span>
              </Link>
            ))}
          </div>
          <div className="art-all">
            <Button as={Link} to="/artigos" variant="outline">
              Ver todos os artigos <span className="btn-arr">→</span>
            </Button>
          </div>
        </Container>
      </section>

      <section className="home-faq">
        <Container>
          <div className="sec-head">
            <span className="sec-label">06 — Perguntas frequentes</span>
            <div>
              <h2>Dúvidas de quem está começando</h2>
              <p className="sec-sub">Respostas diretas para as perguntas mais buscadas sobre Ratos Twister.</p>
            </div>
          </div>
          <dl className="faq-list">
            <div className="faq-item">
              <dt>Rato Twister cheira mal?</dt>
              <dd>
                Não, quando a gaiola é limpa com frequência e o substrato é adequado. Odor forte geralmente
                indica substrato saturado ou rotina de limpeza insuficiente.{' '}
                <Link to="/artigos/cheira-mal">Como evitar odores</Link>
              </dd>
            </div>
            <div className="faq-item">
              <dt>Posso ter apenas um rato Twister?</dt>
              <dd>
                Não. Ratos são animais de colônia e precisam viver em grupos de pelo menos 2. Um rato sozinho
                pode ficar apático e deprimido.{' '}
                <Link to="/artigos/nao-ter-apenas-um">Entenda a regra de ouro</Link>
              </dd>
            </div>
            <div className="faq-item">
              <dt>Quanto tempo vive um rato Twister?</dt>
              <dd>
                A expectativa de vida é de 2 a 3 anos. Alimentação de qualidade, ambiente limpo, enriquecimento
                diário e acompanhamento veterinário ajudam a garantir uma vida saudável.{' '}
                <Link to="/basico">Veja os cuidados básicos</Link>
              </dd>
            </div>
            <div className="faq-item">
              <dt>Quanto custa ter um rato Twister no Brasil?</dt>
              <dd>
                O investimento inicial inclui gaiola, substrato e acessórios; os custos mensais ficam
                principalmente em alimentação e substrato.{' '}
                <Link to="/artigos/custo-brasil">Confira a tabela de gastos reais</Link>
              </dd>
            </div>
            <div className="faq-item">
              <dt>Rato Twister é um bom pet para apartamento?</dt>
              <dd>
                Sim. São silenciosos, limpos e se adaptam bem a ambientes internos, desde que a gaiola tenha
                pelo menos 0,5 m³ por rato e recebam enriquecimento diário.{' '}
                <Link to="/habitacao">Monte a gaiola ideal</Link>
              </dd>
            </div>
            <div className="faq-item">
              <dt>O que ratos Twister podem comer?</dt>
              <dd>
                A base deve ser ração extrusada de qualidade, complementada com vegetais e petiscos ocasionais.
                Alguns alimentos são tóxicos e devem ser evitados.{' '}
                <Link to="/alimentacao">Veja os alimentos permitidos e proibidos</Link>
              </dd>
            </div>
          </dl>
        </Container>
      </section>
    </div>
  )
}

export default Home