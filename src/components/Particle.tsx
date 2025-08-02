import { useEffect, useState } from 'react';
import { GameState } from '../store/gameStore';

interface ParticleProps {
  particle: {
    id: string;
    x: number;
    y: number;
    type: 'explosion' | 'damage' | 'powerup';
    value?: number;
    timestamp: number;
  };
}

export default function Particle({ particle }: ParticleProps) {
  const [opacity, setOpacity] = useState(1);
  const [scale, setScale] = useState(1);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = particle.type === 'explosion' ? 1000 : 2000;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      switch (particle.type) {
        case 'explosion':
          setScale(1 + progress * 2);
          setOpacity(1 - progress);
          break;
        case 'damage':
          setOffsetY(-progress * 50);
          setOpacity(1 - progress * 0.8);
          setScale(1 + progress * 0.3);
          break;
        case 'powerup':
          setOffsetY(-progress * 30);
          setOpacity(1 - progress);
          setScale(1 + progress * 0.5);
          break;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [particle.type]);

  const renderParticle = () => {
    switch (particle.type) {
      case 'explosion':
        return (
          <div className="relative">
            {/* 主爆炸效果 */}
            <div 
              className="absolute w-16 h-16 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 rounded-full"
              style={{
                transform: `scale(${scale})`,
                opacity: opacity * 0.8,
                filter: 'blur(4px)'
              }}
            />
            
            {/* 内部爆炸核心 */}
            <div 
              className="absolute w-8 h-8 bg-white rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) scale(${scale * 0.5})`,
                opacity: opacity
              }}
            />
            
            {/* 爆炸粒子 */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-orange-400 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translate(${Math.cos(i * 45 * Math.PI / 180) * scale * 20}px, ${Math.sin(i * 45 * Math.PI / 180) * scale * 20}px)`,
                  opacity: opacity * 0.6
                }}
              />
            ))}
            
            {/* 冲击波 */}
            <div 
              className="absolute border-2 border-orange-300 rounded-full"
              style={{
                width: `${32 * scale}px`,
                height: `${32 * scale}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                opacity: opacity * 0.4
              }}
            />
          </div>
        );

      case 'damage':
        return (
          <div 
            className="relative"
            style={{
              transform: `translateY(${offsetY}px) scale(${scale})`,
              opacity
            }}
          >
            {/* 伤害数字 */}
            <div className="text-2xl font-bold text-red-400 drop-shadow-lg">
              -{particle.value}
            </div>
            
            {/* 数字发光效果 */}
            <div 
              className="absolute inset-0 text-2xl font-bold text-red-300 blur-sm"
              style={{ opacity: opacity * 0.5 }}
            >
              -{particle.value}
            </div>
            
            {/* 击中特效 */}
            <div className="absolute -inset-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-red-400 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    opacity: opacity * 0.7
                  }}
                />
              ))}
            </div>
          </div>
        );

      case 'powerup':
        return (
          <div 
            className="relative"
            style={{
              transform: `translateY(${offsetY}px) scale(${scale})`,
              opacity
            }}
          >
            {/* 收集文字 */}
            <div className="text-lg font-bold text-orange-400 drop-shadow-lg">
              +50
            </div>
            
            {/* 文字发光效果 */}
            <div 
              className="absolute inset-0 text-lg font-bold text-orange-300 blur-sm"
              style={{ opacity: opacity * 0.5 }}
            >
              +50
            </div>
            
            {/* 收集特效星星 */}
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full"
                style={{
                  left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 20}%`,
                  top: `${50 + Math.sin(i * 60 * Math.PI / 180) * 20}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: opacity * 0.8,
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
            
            {/* 光环效果 */}
            <div 
              className="absolute w-8 h-8 border border-orange-400 rounded-full"
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) scale(${scale})`,
                opacity: opacity * 0.3
              }}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="absolute pointer-events-none z-20"
      style={{
        left: `${particle.x}px`,
        top: `${particle.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {renderParticle()}
    </div>
  );
}