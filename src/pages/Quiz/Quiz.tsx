import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../../components/Container/Container'
import Button from '../../components/Button/Button'
import '../../styles/shared.css'
import './Quiz.css'

type Category = 'Comportamento' | 'Habitação' | 'Alimentação' | 'Saúde'

interface Question {
  category: Category
  question: string
  options: string[]
  correct: number
  explanation: string
  link?: { to: string; label: string }
}

const questions: Question[] = [
  {
    category: 'Comportamento',
    question: 'Quantos ratos Twister você deve ter no mínimo?',
    options: ['1', '2', '3', '4'],
    correct: 1,
    explanation: 'O mínimo são 2 ratos, pois são animais de colônia. Um rato sozinho pode desenvolver depressão e ansiedade.',
    link: { to: '/artigos/nao-ter-apenas-um', label: 'Entenda a regra de ouro' },
  },
  {
    category: 'Habitação',
    question: 'Qual é o volume mínimo recomendado por rato?',
    options: ['0,3 m³', '0,5 m³', '0,7 m³', '1 m³'],
    correct: 1,
    explanation: 'O volume mínimo é 0,5 m³ (500 litros) por rato. Use a calculadora para medir sua gaiola.',
    link: { to: '/calculadora', label: 'Calcular minha gaiola' },
  },
  {
    category: 'Habitação',
    question: 'Você pode usar aquários para ratos?',
    options: ['Sim, são seguros', 'Não, são perigosos', 'Sim, mas apenas temporariamente', 'Depende do tamanho'],
    correct: 1,
    explanation: 'Aquários são proibidos: acumulam umidade e amônia por falta de ventilação, causando doenças respiratórias.',
    link: { to: '/habitacao', label: 'Gaiola vs. aquário' },
  },
  {
    category: 'Habitação',
    question: 'Qual substrato é PERIGOSO para ratos?',
    options: ['Celulose', 'Hemp', 'Maravalha de pinus', 'Granulado de madeira segura'],
    correct: 2,
    explanation: 'Maravalha de pinus (e cedro) contém fenóis tóxicos que causam problemas respiratórios graves.',
    link: { to: '/habitacao', label: 'Tabela de substratos seguros' },
  },
  {
    category: 'Alimentação',
    question: 'Machos podem comer cítricos?',
    options: ['Sim, sem problemas', 'Não, é tóxico', 'Sim, mas com moderação', 'Depende da quantidade'],
    correct: 1,
    explanation: 'Cítricos contêm d-limoneno, que causa danos renais em machos. Evite laranja, limão e tangerina para machos.',
    link: { to: '/artigos/alimentos-toxicos', label: 'Lista de alimentos tóxicos' },
  },
  {
    category: 'Alimentação',
    question: 'Qual deve ser a base da alimentação de um rato Twister?',
    options: ['Mix de sementes', 'Ração extrusada de qualidade', 'Frutas e vegetais frescos', 'Restos de comida caseira'],
    correct: 1,
    explanation: 'A ração extrusada garante nutrição balanceada em cada mordida. Frescos entram como complemento; frutas são petisco ocasional.',
    link: { to: '/alimentacao', label: 'Extrusada vs. mix de sementes' },
  },
  {
    category: 'Alimentação',
    question: 'Com que frequência você pode oferecer frutas?',
    options: ['Todo dia, à vontade', '2–3 vezes por semana, em pequenas quantidades', 'Uma vez por mês', 'Nunca'],
    correct: 1,
    explanation: 'Frutas são petisco, não base alimentar: 2–3 vezes por semana em pequenas porções, por causa do açúcar.',
    link: { to: '/artigos/frutas-seguras', label: 'Tabela de frutas seguras' },
  },
  {
    category: 'Saúde',
    question: 'O que é porfirina e o que ela indica?',
    options: ['Um tipo de fungo na gaiola', 'Secreção avermelhada em olhos e nariz (não é sangue)', 'Uma vitamina essencial', 'Um parasita intestinal'],
    correct: 1,
    explanation: 'Porfirina é uma secreção avermelhada ao redor de olhos e nariz. Não é sangue, mas em excesso pode indicar estresse ou problema respiratório.',
    link: { to: '/artigos/doencas-comuns', label: 'Sinais de doenças comuns' },
  },
  {
    category: 'Saúde',
    question: 'Qual destes é um sinal de alerta para ir ao veterinário URGENTE?',
    options: ['Dormir várias vezes ao dia', 'Espirrar uma vez por semana', 'Respiração ofegante ou com boca aberta', 'Comer um pouco menos de ração'],
    correct: 2,
    explanation: 'Respiração ofegante ou com boca aberta é emergência. Também são urgentes: não comer/beber, sangramentos e convulsões.',
    link: { to: '/artigos/doencas-comuns', label: 'Sinais de emergência' },
  },
  {
    category: 'Comportamento',
    question: 'Qual é a expectativa de vida média de um rato Twister?',
    options: ['1 ano', '2–3 anos', '4–5 anos', '6–7 anos'],
    correct: 1,
    explanation: 'Ratos Twister vivem em média 2–3 anos, embora alguns possam viver até 4 anos com cuidados excelentes.',
    link: { to: '/basico', label: 'Ciclo de vida do Twister' },
  },
  {
    category: 'Comportamento',
    question: 'O que é foraging?',
    options: ['Um tipo de ração', 'Fazer os ratos buscarem a comida como se "caçassem"', 'Um tipo de gaiola', 'Um método de limpeza'],
    correct: 1,
    explanation: 'Foraging é estimular o instinto de buscar comida: esconder petiscos, usar brinquedos e desafios em vez de servir tudo no pote.',
    link: { to: '/enriquecimento', label: 'Ideias de foraging' },
  },
  {
    category: 'Saúde',
    question: 'Qual é a melhor fonte principal de água para ratos?',
    options: ['Apenas potes', 'Apenas bebedouros de bilha', 'Bebedouros de bilha como principal', 'Qualquer uma serve'],
    correct: 2,
    explanation: 'Bebedouros de bilha mantêm a água limpa por mais tempo e são a fonte principal recomendada. Potes podem complementar.',
    link: { to: '/alimentacao', label: 'Hidratação e higiene' },
  },
]

const categories: Category[] = ['Comportamento', 'Habitação', 'Alimentação', 'Saúde']

const categoryLinks: Record<Category, { to: string; label: string }> = {
  Comportamento: { to: '/basico', label: 'Revisar O Básico' },
  Habitação: { to: '/habitacao', label: 'Revisar Habitação' },
  Alimentação: { to: '/alimentacao', label: 'Revisar Alimentação' },
  Saúde: { to: '/artigos/doencas-comuns', label: 'Revisar Saúde' },
}

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [showExplanation, setShowExplanation] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  const score = useMemo(
    () => answers.filter((answer, i) => answer === questions[i].correct).length,
    [answers],
  )

  const handleAnswer = (index: number) => {
    if (showExplanation) return
    const next = [...answers]
    next[currentQuestion] = index
    setAnswers(next)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setShowExplanation(false)
    } else {
      setQuizFinished(true)
    }
  }

  const handleRestart = () => {
    setAnswers(questions.map(() => null))
    setCurrentQuestion(0)
    setShowExplanation(false)
    setQuizFinished(false)
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100)
    const tier = percentage >= 80 ? 'good' : percentage >= 60 ? 'warn' : 'info'
    const tierLabel =
      percentage >= 80
        ? 'Você está pronto para ter um Twister'
        : percentage >= 60
          ? 'Quase lá — revise os pontos abaixo'
          : 'Antes de adotar, vale estudar um pouco mais'

    return (
      <Container className="page-quiz">
        <header className="g-hero">
          <p className="g-kicker">Ferramenta · Resultado</p>
          <h1>{tierLabel}</h1>
          <p className="g-lede">
            Você acertou {score} de {questions.length} perguntas ({percentage}%).
            Veja o desempenho por área e a revisão de cada resposta.
          </p>
        </header>

        <section className="g-section">
          <span className="g-label">Desempenho por área</span>
          <h2>Onde você se saiu melhor</h2>
          <div className="g-table-wrap">
            <table className="g-table">
              <thead>
                <tr><th>Área</th><th>Acertos</th><th>Revisão sugerida</th></tr>
              </thead>
              <tbody>
                {categories.map((category) => {
                  const total = questions.filter((q) => q.category === category).length
                  const correct = questions.filter((q, i) => q.category === category && answers[i] === q.correct).length
                  return (
                    <tr key={category} className={correct === total ? 'is-good' : correct < total / 2 ? 'is-warn' : ''}>
                      <td>{category}</td>
                      <td className="num">{correct}/{total}</td>
                      <td><Link to={categoryLinks[category].to}>{categoryLinks[category].label} →</Link></td>
                    </tr>
                  )
                })}
                <tr className="total">
                  <td>Total</td>
                  <td className="num">{score}/{questions.length}</td>
                  <td className={`result-tier ${tier}`}>{percentage}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="g-section">
          <span className="g-label">Revisão</span>
          <h2>Suas respostas, uma por uma</h2>
          <div className="g-rows">
            {questions.map((question, i) => {
              const answer = answers[i]
              const isCorrect = answer === question.correct
              return (
                <div className="g-row" key={i}>
                  <span className={`g-badge ${isCorrect ? 'good' : 'danger'}`}>
                    {isCorrect ? 'Correta' : 'Incorreta'} · {question.category}
                  </span>
                  <h4>{question.question}</h4>
                  <p>
                    Sua resposta: <strong>{answer !== null ? question.options[answer] : '—'}</strong>
                    {!isCorrect && (
                      <> · Resposta correta: <strong>{question.options[question.correct]}</strong></>
                    )}
                  </p>
                  <p>{question.explanation}</p>
                  {question.link && <Link to={question.link.to}>{question.link.label} →</Link>}
                </div>
              )
            })}
          </div>
          <div className="quiz-result-actions">
            <Button onClick={handleRestart} size="lg">Refazer o quiz</Button>
            <Button as={Link} to="/basico" variant="outline" size="lg">Revisar O Básico</Button>
          </div>
        </section>
      </Container>
    )
  }

  const question = questions[currentQuestion]
  const letters = ['A', 'B', 'C', 'D']

  return (
    <Container className="page-quiz">
      <header className="g-hero">
        <p className="g-kicker">Ferramenta · Quiz</p>
        <h1>Você está pronto para ter um Twister?</h1>
        <p className="g-lede">
          Doze perguntas sobre criação responsável, com explicação imediata e revisão por área no final.
        </p>
        <div className="g-meta">
          <span>{questions.length} perguntas</span>
          <span>~5 minutos</span>
          <span>Revisão por área</span>
        </div>
      </header>

      <section className="g-section">
        <div className="quiz-progress">
          <p className="quiz-progress-label">
            Pergunta {currentQuestion + 1} de {questions.length}
            <span className="g-badge">{question.category}</span>
          </p>
          <div className="progress-bar" aria-hidden="true">
            <div
              className="progress-fill"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <h2 className="quiz-question-title">{question.question}</h2>

        <div className="quiz-options" role="group" aria-label="Alternativas">
          {question.options.map((option, index) => {
            const isSelected = answers[currentQuestion] === index
            const isCorrect = index === question.correct
            let className = 'quiz-option'
            if (showExplanation) {
              if (isCorrect) className += ' correct'
              else if (isSelected) className += ' incorrect'
            } else if (isSelected) {
              className += ' selected'
            }
            return (
              <button
                key={index}
                className={className}
                onClick={() => handleAnswer(index)}
                disabled={showExplanation}
                aria-pressed={isSelected}
              >
                <span className="quiz-letter">{letters[index]}</span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite">
          {showExplanation && (
            <div className="g-note info">
              <span className="g-note-label">
                {answers[currentQuestion] === question.correct ? 'Resposta correta' : 'Explicação'}
              </span>
              <p>{question.explanation}</p>
              {question.link && <Link to={question.link.to}>{question.link.label} →</Link>}
            </div>
          )}
        </div>

        <div className="quiz-actions">
          <Button onClick={handleNext} size="lg" disabled={!showExplanation}>
            {currentQuestion < questions.length - 1 ? 'Próxima pergunta' : 'Ver resultado'}
          </Button>
        </div>
      </section>
    </Container>
  )
}

export default Quiz