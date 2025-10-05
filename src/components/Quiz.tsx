import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Trophy } from "lucide-react";
import LiquidChrome from "@/Backgrounds/LiquidChrome/LiquidChrome";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>([false, false, false, false]);

  const questions = [
    {
      question: "¿Qué desafío del NASA Space Apps 2025 estamos resolviendo?",
      options: [
        "Exploración de Marte",
        "Locura de Meteoritos",
        "Misiones Lunares",
        "Satélites Artificiales"
      ],
      correctAnswer: 1
    },
    {
      question: "¿Qué mide nuestro simulador Impact Dynamics?",
      options: [
        "Solo el tamaño del asteroide",
        "Únicamente la velocidad de impacto",
        "Energía, cráter, ondas sísmicas, tsunami y más",
        "Solo efectos visuales"
      ],
      correctAnswer: 2
    },
    {
      question: "¿Qué misión de la NASA validó la deflexión de asteroides mediante impacto cinético?",
      options: [
        "Misión Apollo",
        "Misión DART",
        "Misión Voyager",
        "Misión Artemis"
      ],
      correctAnswer: 1
    },
    {
      question: "¿En qué plataforma fue desarrollado el simulador Impact Dynamics?",
      options: [
        "Unreal Engine",
        "Python",
        "Unity",
        "JavaScript"
      ],
      correctAnswer: 2
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (!answeredQuestions[currentQuestion]) {
      if (answerIndex === questions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }
      const newAnswered = [...answeredQuestions];
      newAnswered[currentQuestion] = true;
      setAnsweredQuestions(newAnswered);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([false, false, false, false]);
  };

  const isQuizComplete = answeredQuestions.every(q => q);

  return (
    <section id="quiz" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
      <div className="absolute inset-0 -z-10">
        <LiquidChrome
          baseColor={[0.1, 0.1, 0.1]}
          speed={1}
          amplitude={0.6}
          interactive={true}
        />
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary font-display tracking-wide">
            Quiz Interactivo
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          <p className="text-xl text-muted-foreground">
            ¿Cuánto aprendiste sobre Impact Dynamics?
          </p>
        </div>

        <Card className="bg-card border-primary/20 p-8 animate-fade-in">
          {isQuizComplete ? (
            <div className="text-center py-8">
              <Trophy className="w-24 h-24 text-primary mx-auto mb-6 animate-bounce" />
              <h3 className="text-3xl font-bold mb-4 font-display">¡Quiz Completado!</h3>
              <p className="text-2xl mb-6">
                Puntuación: <span className="text-primary font-bold">{score}</span> de {questions.length}
              </p>
              {score === questions.length && (
                <p className="text-xl text-secondary mb-6">¡Perfecto! Eres un experto en Impact Dynamics 🎉</p>
              )}
              {score >= questions.length / 2 && score < questions.length && (
                <p className="text-xl text-primary mb-6">¡Buen trabajo! Dominas el tema 👏</p>
              )}
              {score < questions.length / 2 && (
                <p className="text-xl text-muted-foreground mb-6">Sigue explorando para aprender más 📚</p>
              )}
              <Button onClick={resetQuiz} variant="hero" size="lg">
                Reintentar Quiz
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-muted-foreground">
                    Pregunta {currentQuestion + 1} de {questions.length}
                  </span>
                  <span className="text-sm text-primary font-semibold">
                    Puntuación: {score}/{questions.length}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-8">{questions[currentQuestion].question}</h3>

              <div className="space-y-4 mb-8">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      selectedAnswer === index
                        ? showResult
                          ? index === questions[currentQuestion].correctAnswer
                            ? "border-green-500 bg-green-500/10"
                            : "border-red-500 bg-red-500/10"
                          : "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 bg-card"
                    } ${showResult ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{option}</span>
                      {showResult && selectedAnswer === index && (
                        <>
                          {index === questions[currentQuestion].correctAnswer ? (
                            <CheckCircle className="w-6 h-6 text-green-500" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-500" />
                          )}
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {showResult && (
                <div className={`p-4 rounded-lg mb-6 ${
                  selectedAnswer === questions[currentQuestion].correctAnswer
                    ? "bg-green-500/10 border border-green-500/20"
                    : "bg-red-500/10 border border-red-500/20"
                }`}>
                  <p className="text-lg font-semibold mb-2">
                    {selectedAnswer === questions[currentQuestion].correctAnswer
                      ? "¡Correcto! 🎉"
                      : "Incorrecto 😔"}
                  </p>
                  {selectedAnswer !== questions[currentQuestion].correctAnswer && (
                    <p className="text-sm text-muted-foreground">
                      La respuesta correcta es: <span className="font-semibold text-foreground">
                        {questions[currentQuestion].options[questions[currentQuestion].correctAnswer]}
                      </span>
                    </p>
                  )}
                </div>
              )}

              <div className="flex justify-between">
                <Button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  variant="outline"
                >
                  Anterior
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={currentQuestion === questions.length - 1 || !showResult}
                  variant="hero"
                >
                  Siguiente
                </Button>
              </div>
            </>
          )}
        </Card>

        {!isQuizComplete && (
          <p className="text-center text-sm text-muted-foreground mt-6">
            Responde todas las preguntas para ver tu puntuación final
          </p>
        )}
      </div>
    </section>
  );
};

export default Quiz;