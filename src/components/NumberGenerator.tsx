import { useState } from 'react';
import { Shuffle, Sparkles } from 'lucide-react';

interface NumberGeneratorProps {
  darkMode: boolean;
}

export default function NumberGenerator({ darkMode }: NumberGeneratorProps) {
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateRandomNumbers = () => {
    setIsGenerating(true);
    setGeneratedNumbers([]);

    setTimeout(() => {
      const numbers: number[] = [];
      while (numbers.length < 6) {
        const num = Math.floor(Math.random() * 60) + 1;
        if (!numbers.includes(num)) {
          numbers.push(num);
        }
      }
      setGeneratedNumbers(numbers.sort((a, b) => a - b));
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div id="generator" className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300`}>
      <div className="flex items-center space-x-3 mb-6">
        <Sparkles className={`w-8 h-8 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Gerador de Números
          </h2>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Gere 6 números aleatórios para sua aposta
          </p>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={generateRandomNumbers}
          disabled={isGenerating}
          className={`${
            darkMode
              ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400'
              : 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
          } text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none inline-flex items-center space-x-3`}
        >
          <Shuffle className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Gerando...' : 'Gerar Números Aleatórios'}</span>
        </button>

        {generatedNumbers.length > 0 && (
          <div className="mt-8">
            <p className={`text-sm font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Seus números da sorte
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {generatedNumbers.map((number, index) => (
                <div
                  key={index}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg animate-bounce-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {number.toString().padStart(2, '0')}
                </div>
              ))}
            </div>
            <p className={`mt-4 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              Boa sorte! 🍀
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
