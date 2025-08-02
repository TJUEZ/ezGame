import { useGameStore } from '../store/gameStore';
import { RotateCcw, Home, Trophy, Target, Clock, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function GameOverScreen() {
  const { stats, resetGame, startGame } = useGameStore();
  const [showStats, setShowStats] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedKills, setAnimatedKills] = useState(0);

  const gameTimeMinutes = Math.floor(stats.gameTime / 3600);
  const gameTimeSeconds = Math.floor((stats.gameTime % 3600) / 60);

  // 获取评级
  const getRating = () => {
    if (stats.score >= 10000) return { stars: 5, text: '传奇大师', color: 'text-yellow-400' };
    if (stats.score >= 5000) return { stars: 4, text: '精英战士', color: 'text-purple-400' };
    if (stats.score >= 2000) return { stars: 3, text: '熟练战士', color: 'text-blue-400' };
    if (stats.score >= 500) return { stars: 2, text: '新手战士', color: 'text-green-400' };
    return { stars: 1, text: '初学者', color: 'text-gray-400' };
  };

  const rating = getRating();

  // 动画效果
  useEffect(() => {
    const timer = setTimeout(() => setShowStats(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showStats) {
      // 分数动画
      const scoreInterval = setInterval(() => {
        setAnimatedScore(prev => {
          const increment = Math.ceil(stats.score / 50);
          const next = prev + increment;
          return next >= stats.score ? stats.score : next;
        });
      }, 50);

      // 击杀数动画
      const killsInterval = setInterval(() => {
        setAnimatedKills(prev => {
          const next = prev + 1;
          return next >= stats.kills ? stats.kills : next;
        });
      }, 100);

      return () => {
        clearInterval(scoreInterval);
        clearInterval(killsInterval);
      };
    }
  }, [showStats, stats.score, stats.kills]);

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault();
      startGame();
    } else if (e.code === 'Escape') {
      resetGame();
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-slate-900/95 backdrop-blur-sm rounded-2xl border border-slate-700 p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* 游戏结束标题 */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-red-400 mb-2 animate-pulse">
            游戏结束
          </h1>
          <p className="text-gray-400">
            你的武器大师之旅暂时告一段落
          </p>
        </div>

        {/* 评级显示 */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`text-2xl ${
                  i < rating.stars ? 'text-yellow-400' : 'text-gray-600'
                } transition-all duration-300`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                ⭐
              </div>
            ))}
          </div>
          <div className={`text-xl font-bold ${rating.color} mb-1`}>
            {rating.text}
          </div>
          <div className="text-sm text-gray-400">
            {rating.stars}/5 星评级
          </div>
        </div>

        {/* 统计数据 */}
        {showStats && (
          <div className="space-y-4 mb-6">
            {/* 分数 */}
            <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">最终分数</div>
                  <div className="text-xl font-bold text-yellow-400">
                    {animatedScore.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* 击杀数 */}
            <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">敌人击杀</div>
                  <div className="text-xl font-bold text-red-400">
                    {animatedKills}
                  </div>
                </div>
              </div>
            </div>

            {/* 最高连击 */}
            <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">最高连击</div>
                  <div className="text-xl font-bold text-purple-400">
                    {stats.maxCombo}
                  </div>
                </div>
              </div>
            </div>

            {/* 存活时间 */}
            <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">存活时间</div>
                  <div className="text-xl font-bold text-blue-400">
                    {gameTimeMinutes}:{gameTimeSeconds.toString().padStart(2, '0')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 成就提示 */}
        {stats.maxCombo >= 10 && (
          <div className="bg-purple-600/20 border border-purple-500 rounded-lg p-3 mb-4">
            <div className="text-purple-400 font-bold text-sm">
              🏆 成就解锁: 连击大师 (连击达到10次)
            </div>
          </div>
        )}

        {stats.kills >= 50 && (
          <div className="bg-red-600/20 border border-red-500 rounded-lg p-3 mb-4">
            <div className="text-red-400 font-bold text-sm">
              🏆 成就解锁: 杀戮机器 (击杀50个敌人)
            </div>
          </div>
        )}

        {/* 操作按钮 */}
        <div className="space-y-3">
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-orange-500/25"
          >
            <div className="flex items-center justify-center gap-2">
              <RotateCcw className="w-5 h-5" />
              再来一局
            </div>
          </button>

          <button
            onClick={resetGame}
            className="w-full bg-slate-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-slate-600 transition-all duration-300 border border-slate-600 hover:border-slate-500"
          >
            <div className="flex items-center justify-center gap-2">
              <Home className="w-5 h-5" />
              返回主页
            </div>
          </button>
        </div>

        {/* 快捷键提示 */}
        <div className="text-center mt-4 text-sm text-gray-400">
          <div>按 <span className="bg-gray-700 px-2 py-1 rounded text-orange-400 font-mono">空格键</span> 再来一局</div>
          <div>按 <span className="bg-gray-700 px-2 py-1 rounded text-blue-400 font-mono">ESC</span> 返回主页</div>
        </div>

        {/* 鼓励文字 */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          {stats.score >= 5000 ? (
            "出色的表现！你已经是一名真正的武器大师了！"
          ) : stats.score >= 1000 ? (
            "不错的成绩！继续练习，你会变得更强！"
          ) : (
            "每一次失败都是成功的垫脚石，继续加油！"
          )}
        </div>
      </div>
    </div>
  );
}