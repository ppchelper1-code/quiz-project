"use client";

import { useState } from "react";
import { questions, coffeeResults, CoffeeType } from "@/lib/coffeeData";
import QuizQuestion from "@/components/QuizQuestion";
import QuizResult from "@/components/QuizResult";

type Screen = "start" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<CoffeeType, number>>({
    espresso: 0,
    latte: 0,
    cappuccino: 0,
    americano: 0,
  });

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScores({ espresso: 0, latte: 0, cappuccino: 0, americano: 0 });
  }

  function handleAnswer(type: string) {
    const coffeeType = type as CoffeeType;
    const newScores = { ...scores, [coffeeType]: scores[coffeeType] + 10 };
    setScores(newScores);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult(): CoffeeType {
    return (Object.keys(scores) as CoffeeType[]).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );
  }

  return (
    <main className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      {screen === "start" && (
        <div className="text-center max-w-md">
          <div className="text-7xl mb-6">☕</div>
          <p className="text-amber-700 font-semibold text-sm uppercase tracking-widest mb-2">
            Кофейня «Берёзка»
          </p>
          <h1 className="text-4xl font-extrabold text-stone-800 mb-4 leading-tight">
            Какая ты<br />кофейная личность?
          </h1>
          <p className="text-stone-500 mb-8 text-base">
            Ответь на 7 вопросов и узнай, какой напиток отражает твой характер.
          </p>
          <button
            onClick={handleStart}
            className="px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Начать квиз
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <div className="w-full max-w-xl">
          <p className="text-center text-amber-700 font-semibold text-sm uppercase tracking-widest mb-8">
            Кофейня «Берёзка»
          </p>
          <QuizQuestion
            question={questions[currentQuestion]}
            current={currentQuestion + 1}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        </div>
      )}

      {screen === "result" && (
        <div className="w-full max-w-md">
          <p className="text-center text-amber-700 font-semibold text-sm uppercase tracking-widest mb-6">
            Кофейня «Берёзка»
          </p>
          <QuizResult
            result={coffeeResults[getResult()]}
            onRestart={handleStart}
          />
        </div>
      )}
    </main>
  );
}
