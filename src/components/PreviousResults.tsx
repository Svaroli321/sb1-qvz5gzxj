import { useState } from 'react';
import { History, ChevronLeft, ChevronRight } from 'lucide-react';
import { Draw } from '../lib/supabase';

interface PreviousResultsProps {
  draws: Draw[];
  darkMode: boolean;
}

export default function PreviousResults({ draws, darkMode }: PreviousResultsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(draws.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentDraws = draws.slice(startIndex, endIndex);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div id="history" className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8 transition-all duration-300`}>
      <div className="flex items-center space-x-3 mb-6">
        <History className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
        <div>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Resultados Anteriores
          </h2>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Confira os últimos sorteios
          </p>
        </div>
      </div>

      {draws.length === 0 ? (
        <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Nenhum resultado anterior disponível
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {currentDraws.map((draw) => (
              <div
                key={draw.id}
                className={`${
                  darkMode ? 'bg-gray-700 hover:bg-gray-650' : 'bg-gray-50 hover:bg-gray-100'
                } rounded-lg p-4 transition-all duration-200 border ${
                  darkMode ? 'border-gray-600' : 'border-gray-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div>
                    <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Concurso {draw.contest_number}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {formatDate(draw.draw_date)}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Sena:</span>
                      <span className={`font-semibold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                        {draw.winners}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Quina:</span>
                      <span className={`font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                        {draw.winners_quina}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Quadra:</span>
                      <span className={`font-semibold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                        {draw.winners_quadra}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {draw.numbers.sort((a, b) => a - b).map((number, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-sm font-bold shadow"
                    >
                      {number.toString().padStart(2, '0')}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPage === 1
                    ? 'opacity-50 cursor-not-allowed'
                    : darkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Anterior</span>
              </button>

              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Página {currentPage} de {totalPages}
              </div>

              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  currentPage === totalPages
                    ? 'opacity-50 cursor-not-allowed'
                    : darkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                <span>Próxima</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
