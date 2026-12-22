import { useCallback, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LoadingScreen } from './components/common/LoadingScreen';
import { HomePage } from './pages/HomePage';

export default function App() {
  const [ready, setReady] = useState(false);

  const handleLoadFinish = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#27272f] overflow-x-hidden flex flex-col">
      <LoadingScreen onFinish={handleLoadFinish} />
      <Header />
      <main className="flex-1">
        <HomePage ready={ready} />
      </main>
      <Footer />
    </div>
  );
}
