import { Player as PlayerType } from '../store/gameStore';

interface PlayerProps {
  player: PlayerType;
}

export default function Player({ player }: PlayerProps) {
  const healthPercentage = (player.health / player.maxHealth) * 100;
  const size = player.size || 1;

  return (
    <div
      className="absolute transition-all duration-100 ease-out"
      style={{
        left: `${player.x}px`,
        top: `${player.y}px`,
        transform: `translate(-50%, -50%) scale(${size})`
      }}
    >
      {/* 玩家角色 - 橙色三角形 */}
      <div className="relative">
        {/* 主体三角形 */}
        <div 
          className="w-0 h-0 relative z-10"
          style={{
            borderLeft: `${20 * size}px solid transparent`,
            borderRight: `${20 * size}px solid transparent`,
            borderBottom: `${35 * size}px solid #ff6b35`,
            filter: 'drop-shadow(0 0 8px rgba(255, 107, 53, 0.6))'
          }}
        />
        
        {/* 武器光效 */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
          {/* 主武器光束 */}
          <div 
            className="w-1 bg-gradient-to-t from-white via-blue-300 to-transparent opacity-80 animate-pulse"
            style={{
              height: `${20 + player.attack}px`,
              boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
            }}
          />
          
          {/* 侧边武器光束 */}
          {player.multiplier > 1 && (
            <>
              <div 
                className="absolute w-0.5 bg-gradient-to-t from-orange-400 via-yellow-300 to-transparent opacity-60 animate-pulse"
                style={{
                  height: `${15 + player.attack * 0.7}px`,
                  left: '-8px',
                  animationDelay: '0.2s'
                }}
              />
              <div 
                className="absolute w-0.5 bg-gradient-to-t from-orange-400 via-yellow-300 to-transparent opacity-60 animate-pulse"
                style={{
                  height: `${15 + player.attack * 0.7}px`,
                  right: '-8px',
                  animationDelay: '0.4s'
                }}
              />
            </>
          )}
          
          {/* 特殊武器效果 */}
          {player.weapon !== 'basic' && (
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-6 h-6 bg-gradient-to-r from-red-500 to-orange-500 rounded-full opacity-70 animate-spin" />
              <div className="absolute inset-0 w-6 h-6 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full opacity-50 animate-ping" />
            </div>
          )}
        </div>
        
        {/* 角色发光效果 */}
        <div 
          className="absolute inset-0 w-0 h-0 animate-pulse"
          style={{
            borderLeft: `${22 * size}px solid transparent`,
            borderRight: `${22 * size}px solid transparent`,
            borderBottom: `${37 * size}px solid rgba(255, 107, 53, 0.3)`,
            filter: 'blur(4px)'
          }}
        />
        
        {/* 移动轨迹效果 */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 bg-orange-400 rounded-full opacity-40 animate-pulse"
              style={{
                position: 'absolute',
                top: `${i * 8}px`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '1s'
              }}
            />
          ))}
        </div>
      </div>
      
      {/* 血量条 */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-16">
        <div className="bg-gray-700 h-1 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-500 to-red-500 transition-all duration-300"
            style={{
              width: `${healthPercentage}%`,
              backgroundColor: healthPercentage > 60 ? '#10b981' : healthPercentage > 30 ? '#f59e0b' : '#ef4444'
            }}
          />
        </div>
        <div className="text-xs text-white text-center mt-1 font-bold">
          {player.health}/{player.maxHealth}
        </div>
      </div>
      
      {/* 攻击力显示 */}
      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-orange-400 text-sm font-bold">
          {Math.floor(player.attack * player.multiplier)}
        </div>
        {player.multiplier > 1 && (
          <div className="text-yellow-400 text-xs">
            ×{player.multiplier.toFixed(1)}
          </div>
        )}
      </div>
      
      {/* 武器类型标识 */}
      {player.weapon !== 'basic' && (
        <div className="absolute -right-8 top-0 text-xs text-orange-300 font-semibold bg-slate-800 px-2 py-1 rounded">
          {player.weapon}
        </div>
      )}
    </div>
  );
}