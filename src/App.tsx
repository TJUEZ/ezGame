import { useGameStore } from './store/gameStore';
import Home from './pages/Home';
import GameScene from './pages/GameScene';
import { useEffect } from 'react';

export default function App() {
  const { gameStatus, pauseGame, resumeGame } = useGameStore();

  // 处理ESC键暂停/恢复游戏
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (gameStatus === 'playing') {
          pauseGame();
        } else if (gameStatus === 'paused') {
          resumeGame();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStatus, pauseGame, resumeGame]);

  return (
    <div className="w-full h-screen overflow-hidden">
      {/* 游戏主页 */}
      <Home />
      
      {/* 游戏场景 */}
      <GameScene />
      
      {/* 暂停屏幕 */}
      {gameStatus === 'paused' && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40">
          <div className="bg-slate-900/95 backdrop-blur-sm rounded-2xl border border-slate-700 p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">游戏暂停</h2>
            <p className="text-gray-400 mb-6">按 ESC 键继续游戏</p>
            <button
              onClick={resumeGame}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
            >
              继续游戏
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
