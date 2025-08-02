import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { Play, Keyboard, Target } from 'lucide-react';

export default function Home() {
  const { gameStatus, startGame } = useGameStore();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && gameStatus === 'menu') {
        e.preventDefault();
        startGame();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStatus, startGame]);

  if (gameStatus !== 'menu') {
    return null; // 游戏开始后不显示主页
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* 背景粒子效果 */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto px-8">
        {/* 游戏标题 */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-4 animate-pulse">
            武器大师
          </h1>
          <h2 className="text-2xl text-blue-300 font-semibold mb-2">
            Weapon Master
          </h2>
          <p className="text-gray-300 text-lg">
            向前闯关，收集强化，击败敌人！
          </p>
        </div>

        {/* 开始按钮 */}
        <div className="mb-12">
          <button
            onClick={startGame}
            className="group relative px-12 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xl font-bold rounded-lg shadow-2xl hover:shadow-orange-500/25 hover:scale-105 transition-all duration-300 border-2 border-orange-400 hover:border-orange-300"
          >
            <div className="flex items-center gap-3">
              <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
              开始游戏
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg blur opacity-30 group-hover:opacity-50 transition-opacity -z-10" />
          </button>
          
          <p className="text-gray-400 mt-4 text-sm">
            按 <span className="bg-gray-700 px-2 py-1 rounded text-orange-400 font-mono">空格键</span> 快速开始
          </p>
        </div>

        {/* 操作说明 */}
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Keyboard className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-2">移动控制</h3>
            <p className="text-gray-300 text-sm">
              使用 <span className="text-blue-400 font-mono">← →</span> 或 <span className="text-blue-400 font-mono">A D</span> 键
              <br />控制角色左右移动
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-2">武器强化</h3>
            <p className="text-gray-300 text-sm">
              移动到强化道具上
              <br />自动收集并提升战斗力
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-4 h-4 bg-white rounded-full" />
            </div>
            <h3 className="text-white font-semibold mb-2">自动战斗</h3>
            <p className="text-gray-300 text-sm">
              角色自动攻击敌人
              <br />享受爽快的战斗体验
            </p>
          </div>
        </div>

        {/* 游戏特色 */}
        <div className="mt-12 text-center">
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full" />
              丰富的武器系统
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full" />
              爽快的打击感
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              无尽的挑战
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}