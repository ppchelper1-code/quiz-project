import Image from "next/image";
import { CoffeeResult } from "@/lib/coffeeData";

interface Props {
  result: CoffeeResult;
  onRestart: () => void;
}

export default function QuizResult({ result, onRestart }: Props) {
  return (
    <div
      className="w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl"
      style={{ backgroundColor: result.bgColor }}
    >
      <div className="relative w-full h-64">
        <Image
          src={result.image}
          alt={result.name}
          fill
          className="object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="p-8 text-center" style={{ color: result.color }}>
        <div className="text-5xl mb-3">{result.emoji}</div>
        <p className="text-sm font-semibold uppercase tracking-widest mb-1 opacity-75">
          Ты —
        </p>
        <h2 className="text-4xl font-extrabold mb-4">{result.name}</h2>
        <p className="text-base leading-relaxed opacity-90 mb-8">
          {result.description}
        </p>
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-full font-bold text-base transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: result.color,
            color: result.bgColor,
          }}
        >
          Пройти ещё раз
        </button>
      </div>
    </div>
  );
}
