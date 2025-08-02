import { PowerUp as PowerUpType } from '../store/gameStore';
import { Sword, Zap, Star } from 'lucide-react';

interface PowerUpProps {
  powerUp: PowerUpType;
}

export default function PowerUp({ powerUp }: PowerUpProps) {
  const getPowerUpStyle = () => {
    switch (powerUp.type) {
      case 'attack':
        return {
          color: '#f59e0b', // 橙色
          bgColor: 'bg-orange-500',
          icon: Sword,
          glow: 'shadow-orange-500/50'
        };
      case 'multiplier':
        return {
          color: '#8b5cf6', // 紫色
          bgColor: 'bg-purple-500',
          icon: Zap,
          glow: 'shadow-purple-500/50'
        };
      case 'weapon':
        return {
          color: '#ef4444', // 红色
          bgColor: 'bg-red-500',
          icon: Star,
          glow: 'shadow-red-500/50'
        };
      default:
        return {
          color: '#10b981',
          bgColor: 'bg-green-500',
          icon: Sword,
          glow: 'shadow-green-500/50'
        };
    }
  };

  const style = getPowerUpStyle();
  const IconComponent = style.icon;

  return (
    <div
      className="absolute transition-all duration-100 ease-linear"
      style={{
        left: `${powerUp.x}px`,
        top: `${powerUp.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {/* 强化道具主体 */}
      <div className="relative">
        {/* 主体卡片 */}
        <div 
          className={`w-16 h-16 ${style.bgColor} rounded-lg border-2 border-white/30 backdrop-blur-sm shadow-2xl ${style.glow} animate-pulse flex items-center justify-center relative overflow-hidden`}
          style={{
            boxShadow: `0 0 20px ${style.color}80, 0 0 40px ${style.color}40`
          }}
        >
          {/* 背景光效 */}
          <div 
            className="absolute inset-0 opacity-30 animate-spin"
            style={{
              background: `conic-gradient(from 0deg, transparent, ${style.color}80, transparent)`
            }}
          />
          
          {/* 图标 */}
          <IconComponent 
            className="w-8 h-8 text-white relative z-10 drop-shadow-lg" 
          />
          
          {/* 闪烁效果 */}
          <div className="absolute inset-0 bg-white/20 animate-ping" />
        </div>
        
        {/* 外围光环 */}
        <div 
          className="absolute inset-0 w-20 h-20 rounded-full opacity-40 animate-pulse"
          style={{
            backgroundColor: `${style.color}20`,
            filter: 'blur(8px)',
            transform: 'translate(-2px, -2px)'
          }}
        />
        
        {/* 旋转光环 */}
        <div className="absolute inset-0 w-20 h-20 rounded-full border-2 border-dashed opacity-60 animate-spin"
          style={{
            borderColor: style.color,
            transform: 'translate(-2px, -2px)',
            animationDuration: '3s'
          }}
        />
      </div>
      
      {/* 数值显示 */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-center">
        <div 
          className="text-lg font-bold drop-shadow-lg"
          style={{ color: style.color }}
        >
          {powerUp.type === 'attack' && `+${powerUp.value}`}
          {powerUp.type === 'multiplier' && `×${powerUp.value}`}
          {powerUp.type === 'weapon' && '★'}
        </div>
      </div>
      
      {/* 描述文字 */}
      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-xs text-white font-semibold bg-slate-800/80 px-2 py-1 rounded whitespace-nowrap">
          {powerUp.description}
        </div>
      </div>
      
      {/* 收集提示 */}
      <div className="absolute top-1/2 -right-12 transform -translate-y-1/2">
        <div className="flex flex-col items-center animate-bounce">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-white/60" />
          <div className="text-xs text-white/60 mt-1">收集</div>
        </div>
      </div>
      
      {/* 粒子效果 */}
      <div className="absolute inset-0">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full opacity-70 animate-pulse"
            style={{
              backgroundColor: style.color,
              left: `${20 + Math.cos(i * 60 * Math.PI / 180) * 25}px`,
              top: `${20 + Math.sin(i * 60 * Math.PI / 180) * 25}px`,
              animationDelay: `${i * 0.2}s`,
              animationDuration: '2s'
            }}
          />
        ))}
      </div>
      
      {/* 类型特殊效果 */}
      {powerUp.type === 'weapon' && (
        <div className="absolute inset-0 w-16 h-16">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-lg opacity-30 animate-pulse" />
          <div className="absolute inset-2 bg-gradient-to-r from-yellow-400 to-red-500 rounded opacity-20 animate-ping" />
        </div>
      )}
      
      {powerUp.type === 'multiplier' && (
        <div className="absolute inset-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-6 bg-purple-400 opacity-60 animate-pulse"
              style={{
                left: '50%',
                top: '50%',
                transformOrigin: 'center',
                transform: `translate(-50%, -50%) rotate(${i * 45}deg)`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}