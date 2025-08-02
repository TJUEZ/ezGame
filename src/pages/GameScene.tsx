import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../store/gameStore';
import Player from '../components/Player';
import Enemy from '../components/Enemy';
import PowerUp from '../components/PowerUp';
import Particle from '../components/Particle';
import GameUI from '../components/GameUI';
import GameOverScreen from '../components/GameOverScreen';

export default function GameScene() {
  const {
    gameStatus,
    player,
    base,
    enemies,
    powerUps,
    particles,
    keys,
    movePlayer,
    setKey,
    updateGame,
    addEnemy,
    addPowerUp,
    updatePowerUps,
    collectPowerUp,
    attackEnemy,
    damagePlayer,
    damageBase
  } = useGameStore();

  const gameLoopRef = useRef<number>();
  const lastEnemySpawnRef = useRef<number>(0);
  const lastPowerUpSpawnRef = useRef<number>(0);
  const gameTimeRef = useRef<number>(0);

  // 键盘输入处理
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.code) {
      case 'ArrowLeft':
      case 'KeyA':
        setKey('left', true);
        break;
      case 'ArrowRight':
      case 'KeyD':
        setKey('right', true);
        break;
      case 'Space':
        e.preventDefault();
        setKey('space', true);
        break;
    }
  }, [setKey]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    switch (e.code) {
      case 'ArrowLeft':
      case 'KeyA':
        setKey('left', false);
        break;
      case 'ArrowRight':
      case 'KeyD':
        setKey('right', false);
        break;
      case 'Space':
        setKey('space', false);
        break;
    }
  }, [setKey]);

  // 生成敌人
  const spawnEnemy = useCallback(() => {
    const now = Date.now();
    if (now - lastEnemySpawnRef.current > 1000) { // 每1秒生成一个敌人
      const enemyTypes = ['basic', 'fast', 'tank'];
      const type = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
      
      let health, speed;
      switch (type) {
        case 'fast':
          health = 15;
          speed = 3;
          break;
        case 'tank':
          health = 40;
          speed = 1;
          break;
        default:
          health = 20;
          speed = 2;
      }

      const enemy = {
        id: Math.random().toString(36).substr(2, 9),
        x: Math.random() * 700 + 50, // 随机X位置
        y: -50, // 从屏幕顶部开始
        health,
        maxHealth: health,
        type,
        speed
      };

      addEnemy(enemy);
      lastEnemySpawnRef.current = now;
    }
  }, [addEnemy]);

  // 生成强化道具
  const spawnPowerUp = useCallback(() => {
    const now = Date.now();
    if (now - lastPowerUpSpawnRef.current > 2500) { // 每2.5秒生成一个强化道具
      const powerUpTypes = [
        { type: 'attack' as const, value: 8, description: '+8 攻击力', icon: '⚔️' },
        { type: 'multiplier' as const, value: 1.3, description: '×1.3 攻击倍数', icon: '💥' },
        { type: 'weapon' as const, value: 15, description: '火焰剑', icon: '🔥' },
        { type: 'weapon' as const, value: 12, description: '冰霜斧', icon: '🪓' },
        { type: 'weapon' as const, value: 10, description: '雷电枪', icon: '🔫' },
        { type: 'weaponCount' as const, value: 1, description: '+1 武器数量', icon: '⚡' },
        { type: 'bulletCount' as const, value: 2, description: '+2 子弹数量', icon: '🎯' },
        { type: 'moveSpeed' as const, value: 1, description: '+1 移动速度', icon: '💨' },
        { type: 'size' as const, value: 0.2, description: '+体型增大', icon: '📈' },
        { type: 'size' as const, value: -0.3, description: '-体型缩小', icon: '📉' },
        { type: 'maxHealth' as const, value: 30, description: '+30 血量上限', icon: '❤️' },
        { type: 'heal' as const, value: 50, description: '+50 血量回复', icon: '💚' }
      ];
      
      const powerUpData = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)];
      
      const powerUp = {
        id: Math.random().toString(36).substr(2, 9),
        x: Math.random() * 700 + 50,
        y: -30,
        ...powerUpData
      };

      addPowerUp(powerUp);
      lastPowerUpSpawnRef.current = now;
    }
  }, [addPowerUp]);

  // 碰撞检测
  const checkCollisions = useCallback(() => {
    // 检测玩家与强化道具的碰撞
    powerUps.forEach(powerUp => {
      const dx = player.x - powerUp.x;
      const dy = player.y - powerUp.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 35) { // 碰撞半径
        collectPowerUp(powerUp.id);
      }
    });

    // 检测玩家与敌人的交互
    enemies.forEach(enemy => {
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // 玩家攻击敌人
      if (distance < 70) { // 攻击范围
        attackEnemy(enemy.id);
      }
      
      // 玩家与敌人碰撞伤害
      const playerSize = player.size;
      if (distance < 35 * playerSize) { // 根据玩家体型调整碰撞范围
        damagePlayer(8); // 玩家受到8点伤害
      }
      
      // 敌人与基地碰撞
      const baseDx = base.x - enemy.x;
      const baseDy = base.y - enemy.y;
      const baseDistance = Math.sqrt(baseDx * baseDx + baseDy * baseDy);
      
      if (baseDistance < 50) { // 基地碰撞范围
        damageBase(15); // 基地受到15点伤害
        // 移除碰撞的敌人
        // removeEnemy(enemy.id); // 可选：敌人撞击基地后消失
      }
    });
  }, [player, base, powerUps, enemies, collectPowerUp, attackEnemy, damagePlayer, damageBase]);

  // 游戏主循环
  const gameLoop = useCallback(() => {
    if (gameStatus === 'playing') {
      // 处理玩家移动
      if (keys.left) {
        movePlayer('left');
      }
      if (keys.right) {
        movePlayer('right');
      }

      // 生成游戏对象
      spawnEnemy();
      spawnPowerUp();
      
      // 碰撞检测
      checkCollisions();
      
      // 更新游戏状态
      updateGame();
      
      gameTimeRef.current += 1;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameStatus, keys, movePlayer, spawnEnemy, spawnPowerUp, checkCollisions, updateGame]);

  // 初始化游戏循环和事件监听
  useEffect(() => {
    if (gameStatus === 'playing') {
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      gameLoopRef.current = requestAnimationFrame(gameLoop);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        if (gameLoopRef.current) {
          cancelAnimationFrame(gameLoopRef.current);
        }
      };
    }
  }, [gameStatus, handleKeyDown, handleKeyUp, gameLoop]);

  if (gameStatus === 'menu') {
    return null;
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* 游戏背景 */}
      <div className="absolute inset-0">
        {/* 移动的背景线条 */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-20"
            style={{
              left: `${(i * 5)}%`,
              height: '200%',
              animation: `moveDown ${2 + Math.random()}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* 游戏对象层 */}
      <div className="relative z-10 w-full h-full">
        {/* 基地 */}
        <div
          className="absolute bg-gradient-to-t from-gray-800 to-gray-600 border-4 border-yellow-500 rounded-lg shadow-lg"
          style={{
            left: `${base.x - 40}px`,
            top: `${base.y - 30}px`,
            width: '80px',
            height: '60px',
            zIndex: 1
          }}
        >
          <div className="text-center text-yellow-400 text-xs font-bold mt-1">基地</div>
          <div className="text-center text-white text-xs">{base.health}/{base.maxHealth}</div>
          <div 
            className="bg-red-500 h-1 mx-1 mt-1 rounded"
            style={{ width: `${(base.health / base.maxHealth) * 100}%` }}
          />
        </div>

        {/* 玩家 */}
        <Player player={player} />
        
        {/* 敌人 */}
        {enemies.map(enemy => (
          <Enemy key={enemy.id} enemy={enemy} />
        ))}
        
        {/* 强化道具 */}
        {powerUps.map(powerUp => (
          <div
            key={powerUp.id}
            className="absolute bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-2 rounded-lg shadow-lg border-2 border-white transform hover:scale-110 transition-transform"
            style={{
              left: `${powerUp.x - 35}px`,
              top: `${powerUp.y - 20}px`,
              zIndex: 10
            }}
          >
            <div className="text-center text-lg mb-1">{powerUp.icon}</div>
            <div className="text-xs font-bold text-center whitespace-nowrap">{powerUp.description}</div>
          </div>
        ))}
        
        {/* 粒子特效 */}
        {particles.map(particle => (
          <Particle key={particle.id} particle={particle} />
        ))}
      </div>

      {/* UI层 */}
      <GameUI />
      
      {/* 游戏结束屏幕 */}
      {gameStatus === 'gameOver' && <GameOverScreen />}

      {/* CSS动画通过内联样式实现 */}
      <style>{`
        @keyframes moveDown {
          from {
            transform: translateY(-100%);
          }
          to {
            transform: translateY(100vh);
          }
        }
      `}</style>
    </div>
  );
}