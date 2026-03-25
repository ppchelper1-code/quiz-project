import { Question } from "@/lib/coffeeData";

interface Props {
  question: Question;
  current: number;
  total: number;
  onAnswer: (type: string) => void;
}

export default function QuizQuestion({ question, current, total, onAnswer }: Props) {
  const progress = (current / total) * 100;

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between text-sm text-amber-700 mb-2 font-medium">
          <span>Вопрос {current} из {total}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-amber-100 rounded-full h-2">
          <div
            className="bg-amber-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-stone-800 mb-8 text-center leading-snug">
        {question.text}
      </h2>

      <div className="flex flex-col gap-3">
        {question.answers.map((answer, i) => (
          <button
            key={i}
            onClick={() => onAnswer(answer.type)}
            className="w-full text-left px-6 py-4 rounded-2xl border-2 border-amber-200 bg-white hover:border-amber-500 hover:bg-amber-50 transition-all duration-200 text-stone-700 font-medium text-base shadow-sm hover:shadow-md active:scale-95"
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
}
