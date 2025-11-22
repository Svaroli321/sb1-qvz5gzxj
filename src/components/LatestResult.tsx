import { Trophy, Calendar, Users } from 'lucide-react';
import { Draw } from '../lib/supabase';

interface LatestResultProps {
  draw: Draw | null;
  darkMode: boolean;
}

export default function LatestResult({ draw, darkMode }: LatestResultProps) {
  if (!draw) {
    return (
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 text-center`}>
        <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Carregando último resultado...</p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <div id="latest" className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Trophy className={`w-8 h-8 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
          <div>
            <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Último Resultado
            </h2>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Concurso {draw.contest_number}
            </p>
          </div>
        </div>
        <div className={`flex items-center space-x-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <Calendar className="w-5 h-5" />
          <span className="text-sm font-medium">{formatDate(draw.draw_date)}</span>
        </div>
      </div>

      <div className="mb-8">
        <p className={`text-sm font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          Números Sorteados
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {draw.numbers.sort((a, b) => a - b).map((number, index) => (
            <div
              key={index}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xl sm:text-2xl font-bold shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {number.toString().padStart(2, '0')}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 text-center transition-colors`}>
          <Users className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Sena (6 números)</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {draw.winners}
          </p>
        </div>
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 text-center transition-colors`}>
          <Users className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Quina (5 números)</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {draw.winners_quina}
          </p>
        </div>
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 text-center transition-colors`}>
          <Users className={`w-6 h-6 mx-auto mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Quadra (4 números)</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {draw.winners_quadra}
          </p>
        </div>
      </div>

      {draw.prize_amount > 0 && (
        <div className={`mt-6 ${darkMode ? 'bg-green-900/30' : 'bg-green-50'} rounded-lg p-4 text-center border ${darkMode ? 'border-green-700' : 'border-green-200'}`}>
          <p className={`text-sm ${darkMode ? 'text-green-400' : 'text-green-700'} mb-1`}>Prêmio Estimado</p>
          <p className={`text-3xl font-bold ${darkMode ? 'text-green-300' : 'text-green-600'}`}>
            {formatCurrency(draw.prize_amount)}
          </p>
        </div>
      )}
    </div>
  );
}
