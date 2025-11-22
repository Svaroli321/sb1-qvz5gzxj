import { useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { Draw } from '../lib/supabase';

interface NumberCheckerProps {
  draws: Draw[];
  darkMode: boolean;
}

export default function NumberChecker({ draws, darkMode }: NumberCheckerProps) {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([]);
  const [checkResult, setCheckResult] = useState<{
    matches: number;
    draw: Draw | null;
    matchedNumbers: number[];
  } | null>(null);

  const toggleNumber = (num: number) => {
    if (selectedNumbers.includes(num)) {
      setSelectedNumbers(selectedNumbers.filter((n) => n !== num));
    } else if (selectedNumbers.length < 6) {
      setSelectedNumbers([...selectedNumbers, num]);
    }
  };

  const clearSelection = () => {
    setSelectedNumbers([]);
    setCheckResult(null);
  };

  const checkNumbers = () => {
    if (selectedNumbers.length !== 6) return;

    let bestMatch = { matches: 0, draw: null as Draw | null, matchedNumbers: [] as number[] };

    draws.forEach((draw) => {
      const matches = selectedNumbers.filter((num) => draw.numbers.includes(num));
      if (matches.length > bestMatch.matches) {
        bestMatch = {
          matches: matches.length,
          draw,
          matchedNumbers: matches,
        };
      }
    });

    setCheckResult(bestMatch);
  };

  const getResultMessage = () => {
    if (!checkResult) return '';

    switch (checkResult.matches) {
      case 6:
        return '🎉 PARABÉNS! Você ganhou na SENA!';
      case 5:
        return '🎊 Quina! Você acertou 5 números!';
      case 4:
        return '👏 Quadra! Você acertou 4 números!';
      case 3:
        return '😊 Você acertou 3 números!';
      default:
        return '😔 Que pena! Tente novamente na próxima.';
    }
  };

  const getResultColor = () => {
    if (!checkResult) return '';

    if (checkResult.matches >= 4) {
      return darkMode ? 'bg-green-900/30 border-green-700 text-green-300' : 'bg-green-50 border-green-200 text-green-700';
    } else if (checkResult.matches === 3) {
      return darkMode ? 'bg-blue-900/30 border-blue-700 text-blue-300' : 'bg-blue-50 border-blue-200 text-blue-700';
    }
    return darkMode ? 'bg-red-900/30 border-red-700 text-red-300' : 'bg-red-50 border-red-200 text-red-700';
  };

  return (
    <div id="checker" className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <CheckCircle2 className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Conferir Números
            </h2>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Selecione 6 números para conferir
            </p>
          </div>
        </div>
        {selectedNumbers.length > 0 && (
          <button
            onClick={clearSelection}
            className={`text-sm font-medium ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'} transition-colors flex items-center space-x-1`}
          >
            <X className="w-4 h-4" />
            <span>Limpar</span>
          </button>
        )}
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Números selecionados: {selectedNumbers.length}/6
          </p>
          {selectedNumbers.length > 0 && (
            <div className="flex gap-2">
              {selectedNumbers.sort((a, b) => a - b).map((num) => (
                <div
                  key={num}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold"
                >
                  {num.toString().padStart(2, '0')}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-10 gap-2">
          {Array.from({ length: 60 }, (_, i) => i + 1).map((num) => {
            const isSelected = selectedNumbers.includes(num);
            return (
              <button
                key={num}
                onClick={() => toggleNumber(num)}
                disabled={!isSelected && selectedNumbers.length >= 6}
                className={`aspect-square rounded-lg font-semibold text-sm transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg scale-110'
                    : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } disabled:opacity-30 disabled:cursor-not-allowed`}
              >
                {num.toString().padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={checkNumbers}
        disabled={selectedNumbers.length !== 6}
        className={`w-full ${
          darkMode
            ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400'
            : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
        } text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2`}
      >
        <Search className="w-5 h-5" />
        <span>Conferir Números</span>
      </button>

      {checkResult && (
        <div className={`mt-6 ${getResultColor()} rounded-lg p-6 border-2 transition-all duration-300 animate-fade-in`}>
          <p className="text-xl font-bold mb-2">{getResultMessage()}</p>
          <p className="text-sm mb-4">
            Você acertou {checkResult.matches} de 6 números
            {checkResult.draw && ` no concurso ${checkResult.draw.contest_number}`}
          </p>
          {checkResult.matchedNumbers.length > 0 && (
            <div>
              <p className="text-xs font-medium mb-2">Números acertados:</p>
              <div className="flex gap-2 flex-wrap">
                {checkResult.matchedNumbers.sort((a, b) => a - b).map((num) => (
                  <div
                    key={num}
                    className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-sm font-bold"
                  >
                    {num.toString().padStart(2, '0')}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
