import { Enemy as EnemyType } from '../store/gameStore';
import { useEffect, useState } from 'react';

interface EnemyProps {
  enemy: EnemyType;
}

export default function Enemy({ enemy }: EnemyProps) {
  const [isHit, setIsHit] = useState(false);
  const healthPercentage = (enemy.health / enemy.maxHealth) * 100;

  // 受击闪烁效果
  useEffect(() => {
    if (enemy.health < enemy.maxHealth) {
      setIsHit(true);
      const timer = setTimeout(() => setIsHit(false), 200);
      return () => clearTimeout(timer);
    }
  }, [enemy.health, enemy.maxHealth]);

  const getEnemyStyle = () => {
    switch (enemy.type) {
      case 'fast':
        return {
          size: 25,
          color: '#ef4444', // 红色
          shape: 'diamond'
        };
      case 'tank':
        return {
          size: 40,
          color: '#7c2d12', // 深红色
          shape: 'square'
        };
      default:
        return {
          size: 30,
          color: '#dc2626', // 标准红色
          shape: 'circle'
        };
    }
  };

  const style = getEnemyStyle();

  const renderEnemyShape = () => {
    const baseClasses = `transition-all duration-200 ${isHit ? 'animate-pulse scale-110' : ''}`;
    
    switch (style.shape) {
      case 'diamond':
        return (
          <div 
            className={`w-0 h-0 ${baseClasses}`}
            style={{
              borderLeft: `${style.size/2}px solid transparent`,
              borderRight: `${style.size/2}px solid transparent`,
              borderTop: `${style.size/2}px solid ${style.color}`,
              borderBottom: `${style.size/2}px solid ${style.color}`,
              filter: `drop-shadow(0 0 8px ${style.color}80)`,
              opacity: isHit ? 0.7 : 1
            }}
          />
        );
      
      case 'square':
        return (
          <div 
            className={`${baseClasses}`}
            style={{
              width: `${style.size}px`,
              height: `${style.size}px`,
              backgroundColor: style.color,
              border: `2px solid ${style.color}`,
              filter: `drop-shadow(0 0 8px ${style.color}80)`,
              opacity: isHit ? 0.7 : 1
            }}
          />
        );
      
      default: // circle
        return (
          <div 
            className={`rounded-full ${baseClasses}`}
            style={{
              width: `${style.size}px`,
              height: `${style.size}px`,
              backgroundColor: style.color,
              border: `2px solid ${style.color}`,
              filter: `drop-shadow(0 0 8px ${style.color}80)`,
              opacity: isHit ? 0.7 : 1
            }}
          />
        );
    }
  };

  return (
    <div
      className="absolute transition-all duration-100 ease-linear"
      style={{
        left: `${enemy.x}px`,
        top: `${enemy.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {/* 敌人主体 */}
      <div className="relative">
        {renderEnemyShape()}
        
        {/* 敌人发光效果 */}
        <div 
          className="absolute inset-0 animate-pulse"
          style={{
            width: `${style.size + 4}px`,
            height: `${style.size + 4}px`,
            backgroundColor: `${style.color}40`,
            borderRadius: style.shape === 'circle' ? '50%' : '0',
            filter: 'blur(6px)',
            transform: 'translate(-2px, -2px)'
          }}
        />
        
        {/* 移动轨迹 */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full opacity-30 animate-pulse"
              style={{
                backgroundColor: style.color,
                position: 'absolute',
                top: `${i * 6}px`,
                animationDelay: `${i * 0.3}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* 血量条 */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-12">
        <div className="bg-gray-700 h-1 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
            style={{ width: `${healthPercentage}%` }}
          />
        </div>
        <div className="text-xs text-red-300 text-center mt-1 font-bold">
          {enemy.health}
        </div>
      </div>
      
      {/* 敌人类型标识 */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <div className="text-xs text-red-400 font-semibold bg-slate-800 px-2 py-1 rounded">
          {enemy.type === 'fast' ? '快速' : enemy.type === 'tank' ? '坦克' : '普通'}
        </div>
      </div>
      
      {/* 威胁指示器 */}
      {enemy.type === 'tank' && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-ping" />
          <div className="absolute inset-0 w-2 h-2 bg-yellow-400 rounded-full" />
        </div>
      )}
      
      {/* 速度指示器 */}
      {enemy.type === 'fast' && (
        <div className="absolute top-1/2 -right-6 transform -translate-y-1/2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-0.5 bg-red-400 opacity-60 animate-pulse"
              style={{
                position: 'absolute',
                right: `${i * 3}px`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}