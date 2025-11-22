import { useState, useEffect } from 'react';
import Header from './components/Header';
import LatestResult from './components/LatestResult';
import NumberGenerator from './components/NumberGenerator';
import NumberChecker from './components/NumberChecker';
import PreviousResults from './components/PreviousResults';
import { supabase, Draw } from './lib/supabase';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [latestDraw, setLatestDraw] = useState<Draw | null>(null);
  const [allDraws, setAllDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
    }
    fetchDraws();
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const fetchDraws = async () => {
    try {
      const { data, error } = await supabase
        .from('draws')
        .select('*')
        .order('draw_date', { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setLatestDraw(data[0]);
        setAllDraws(data);
      }
    } catch (error) {
      console.error('Error fetching draws:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Carregando resultados...</p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <LatestResult draw={latestDraw} darkMode={darkMode} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <NumberGenerator darkMode={darkMode} />
              <NumberChecker draws={allDraws} darkMode={darkMode} />
            </div>

            <PreviousResults draws={allDraws.slice(1)} darkMode={darkMode} />
          </div>
        )}
      </main>

      <footer className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t mt-16 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className={`text-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            MegaSena - Resultados e Conferência © 2025
          </p>
          <p className={`text-center text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Este site não possui vínculo oficial com a Caixa Econômica Federal
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
