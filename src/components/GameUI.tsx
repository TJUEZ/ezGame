import { useGameStore } from '../store/gameStore';
import { Heart, Sword, Target, Trophy, Clock, Zap } from 'lucide-react';

export default function GameUI() {
  const { player, stats, gameStatus } = useGameStore();

  if (gameStatus !== 'playing') {
    return null;
  }

  const healthPercentage = (player.health / player.maxHealth) * 100;
  const totalAttack = Math.floor(player.attack * player.multiplier);
  const gameTimeMinutes = Math.floor(stats.gameTime / 3600); // 假设60fps
  const gameTimeSeconds = Math.floor((stats.gameTime % 3600) / 60);

  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-4">
      {/* 顶部状态栏 */}
      <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg border border-slate-700 p-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
          {/* 分数 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
              <Trophy className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-400">分数</div>
              <div className="text-lg font-bold text-yellow-400">
                {stats.score.toLocaleString()}
              </div>
            </div>
          </div>

          {/* 击杀数 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-400">击杀</div>
              <div className="text-lg font-bold text-red-400">
                {stats.kills}
              </div>
            </div>
          </div>

          {/* 连击 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-400">连击</div>
              <div className="text-lg font-bold text-purple-400">
                {stats.combo}
                {stats.combo > 0 && (
                  <span className="text-xs text-purple-300 ml-1">
                    (最高: {stats.maxCombo})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 攻击力 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
              <Sword className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-400">攻击力</div>
              <div className="text-lg font-bold text-orange-400">
                {totalAttack}
                {player.multiplier > 1 && (
                  <span className="text-xs text-orange-300 ml-1">
                    (×{player.multiplier.toFixed(1)})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 游戏时间 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-400">时间</div>
              <div className="text-lg font-bold text-blue-400">
                {gameTimeMinutes}:{gameTimeSeconds.toString().padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* 血量 */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-400 mb-1">生命值</div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full transition-all duration-300 rounded-full"
                  style={{
                    width: `${healthPercentage}%`,
                    backgroundColor: healthPercentage > 60 ? '#10b981' : healthPercentage > 30 ? '#f59e0b' : '#ef4444'
                  }}
                />
              </div>
              <div className="text-sm font-bold text-white mt-1">
                {player.health}/{player.maxHealth}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 连击提示 */}
      {stats.combo > 5 && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
          <div className="bg-purple-600/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-purple-400 animate-pulse">
            <div className="text-white font-bold text-center">
              🔥 {stats.combo} 连击! 🔥
            </div>
            <div className="text-purple-200 text-sm text-center">
              连击加成: +{Math.floor(stats.combo * 0.1 * 100)}% 分数
            </div>
          </div>
        </div>
      )}

      {/* 武器类型显示 */}
      {player.weapon !== 'basic' && (
        <div className="absolute top-4 right-4">
          <div className="bg-orange-600/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-orange-400">
            <div className="text-white font-bold text-sm">
              🗡️ {player.weapon}
            </div>
          </div>
        </div>
      )}

      {/* 低血量警告 */}
      {healthPercentage < 30 && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full border-4 border-red-500 animate-pulse opacity-50" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-red-600/90 backdrop-blur-sm rounded-lg px-6 py-3 border border-red-400 animate-bounce">
              <div className="text-white font-bold text-xl text-center">
                ⚠️ 生命值过低! ⚠️
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 关卡进度 */}
      <div className="absolute bottom-4 left-4">
        <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-slate-700">
          <div className="text-white font-bold text-sm">
            关卡 {stats.level}
          </div>
          <div className="text-gray-400 text-xs">
            下一关卡: {Math.max(0, (stats.level * 10) - stats.kills)} 击杀
          </div>
        </div>
      </div>

      {/* 操作提示 */}
      <div className="absolute bottom-4 right-4">
        <div className="bg-slate-900/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-slate-700">
          <div className="text-gray-400 text-xs space-y-1">
            <div>← → 或 A D: 移动</div>
            <div>ESC: 暂停游戏</div>
          </div>
        </div>
      </div>
    </div>
  );
}