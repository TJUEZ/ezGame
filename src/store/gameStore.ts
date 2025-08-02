import { create } from 'zustand';

export interface Player {
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  attack: number;
  multiplier: number;
  weapon: string;
  weaponCount: number;
  bulletCount: number;
  moveSpeed: number;
  size: number;
  lastDamageTime: number;
}

export interface Enemy {
  id: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  type: string;
  speed: number;
}

export interface PowerUp {
  id: string;
  x: number;
  y: number;
  type: 'attack' | 'multiplier' | 'weapon' | 'weaponCount' | 'bulletCount' | 'moveSpeed' | 'size' | 'maxHealth' | 'heal';
  value: number;
  description: string;
  icon: string;
}

export interface Base {
  x: number;
  y: number;
  health: number;
  maxHealth: number;
}

export interface GameStats {
  score: number;
  kills: number;
  combo: number;
  maxCombo: number;
  gameTime: number;
  level: number;
}

export interface GameState {
  // 游戏状态
  gameStatus: 'menu' | 'playing' | 'paused' | 'gameOver';
  
  // 游戏对象
  player: Player;
  base: Base;
  enemies: Enemy[];
  powerUps: PowerUp[];
  
  // 游戏统计
  stats: GameStats;
  
  // 视觉效果
  particles: Array<{
    id: string;
    x: number;
    y: number;
    type: 'explosion' | 'damage' | 'powerup';
    value?: number;
    timestamp: number;
  }>;
  
  // 输入状态
  keys: {
    left: boolean;
    right: boolean;
    up: boolean;
    down: boolean;
    space: boolean;
  };
  
  // 游戏设置
  settings: {
    soundEnabled: boolean;
    musicEnabled: boolean;
  };
}

export interface GameActions {
  // 游戏控制
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  resetGame: () => void;
  
  // 玩家控制
  movePlayer: (direction: 'left' | 'right') => void;
  updatePlayerPosition: (x: number) => void;
  
  // 游戏对象管理
  addEnemy: (enemy: Enemy) => void;
  removeEnemy: (id: string) => void;
  updateEnemies: () => void;
  
  addPowerUp: (powerUp: PowerUp) => void;
  removePowerUp: (id: string) => void;
  updatePowerUps: () => void;
  collectPowerUp: (id: string) => void;
  
  // 战斗系统
  attackEnemy: (enemyId: string) => void;
  damagePlayer: (damage: number) => void;
  damageBase: (damage: number) => void;
  
  // 特效系统
  addParticle: (particle: Omit<GameState['particles'][0], 'id' | 'timestamp'>) => void;
  updateParticles: () => void;
  
  // 输入处理
  setKey: (key: keyof GameState['keys'], pressed: boolean) => void;
  
  // 游戏更新
  updateGame: () => void;
  
  // 设置
  toggleSound: () => void;
  toggleMusic: () => void;
}

const initialPlayer: Player = {
  x: 400, // 屏幕中央
  y: 500, // 底部位置
  health: 100,
  maxHealth: 100,
  attack: 10,
  multiplier: 1,
  weapon: 'basic',
  weaponCount: 1,
  bulletCount: 1,
  moveSpeed: 5,
  size: 1,
  lastDamageTime: 0
};

const initialBase: Base = {
  x: 400,
  y: 580,
  health: 200,
  maxHealth: 200
};

const initialStats: GameStats = {
  score: 0,
  kills: 0,
  combo: 0,
  maxCombo: 0,
  gameTime: 0,
  level: 1
};

const initialState: GameState = {
  gameStatus: 'menu',
  player: initialPlayer,
  base: initialBase,
  enemies: [],
  powerUps: [],
  stats: initialStats,
  particles: [],
  keys: {
    left: false,
    right: false,
    up: false,
    down: false,
    space: false
  },
  settings: {
    soundEnabled: true,
    musicEnabled: true
  }
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,
  
  startGame: () => {
    set({
      gameStatus: 'playing',
      player: { ...initialPlayer },
      base: { ...initialBase },
      enemies: [],
      powerUps: [],
      stats: { ...initialStats },
      particles: []
    });
  },
  
  pauseGame: () => {
    set({ gameStatus: 'paused' });
  },
  
  resumeGame: () => {
    set({ gameStatus: 'playing' });
  },
  
  endGame: () => {
    set({ gameStatus: 'gameOver' });
  },
  
  resetGame: () => {
    set({
      ...initialState,
      gameStatus: 'menu'
    });
  },
  
  movePlayer: (direction) => {
    const { player } = get();
    const speed = player.moveSpeed;
    const newX = direction === 'left' 
      ? Math.max(0, player.x - speed)
      : Math.min(800, player.x + speed);
    
    set({
      player: { ...player, x: newX }
    });
  },
  
  updatePlayerPosition: (x) => {
    const { player } = get();
    set({
      player: { ...player, x: Math.max(0, Math.min(800, x)) }
    });
  },
  
  addEnemy: (enemy) => {
    const { enemies } = get();
    set({ enemies: [...enemies, enemy] });
  },
  
  removeEnemy: (id) => {
    const { enemies } = get();
    set({ enemies: enemies.filter(enemy => enemy.id !== id) });
  },
  
  updateEnemies: () => {
    const { enemies } = get();
    const updatedEnemies = enemies
      .map(enemy => ({
        ...enemy,
        y: enemy.y + enemy.speed
      }))
      .filter(enemy => enemy.y < 600); // 移除超出屏幕的敌人
    
    set({ enemies: updatedEnemies });
  },
  
  updatePowerUps: () => {
    const { powerUps } = get();
    const updatedPowerUps = powerUps
      .map(powerUp => ({
        ...powerUp,
        y: powerUp.y + 2 // 强化道具移动速度
      }))
      .filter(powerUp => powerUp.y < 600); // 移除超出屏幕的强化道具
    
    set({ powerUps: updatedPowerUps });
  },
  
  addPowerUp: (powerUp) => {
    const { powerUps } = get();
    set({ powerUps: [...powerUps, powerUp] });
  },
  
  removePowerUp: (id) => {
    const { powerUps } = get();
    set({ powerUps: powerUps.filter(powerUp => powerUp.id !== id) });
  },
  
  collectPowerUp: (id) => {
    const { powerUps, player, stats } = get();
    const powerUp = powerUps.find(p => p.id === id);
    
    if (!powerUp) return;
    
    let updatedPlayer = { ...player };
    
    switch (powerUp.type) {
      case 'attack':
        updatedPlayer.attack += powerUp.value;
        break;
      case 'multiplier':
        updatedPlayer.multiplier *= powerUp.value;
        break;
      case 'weapon':
        updatedPlayer.weapon = powerUp.description;
        updatedPlayer.attack += powerUp.value;
        break;
      case 'weaponCount':
        updatedPlayer.weaponCount += powerUp.value;
        break;
      case 'bulletCount':
        updatedPlayer.bulletCount += powerUp.value;
        break;
      case 'moveSpeed':
        updatedPlayer.moveSpeed += powerUp.value;
        break;
      case 'size':
        updatedPlayer.size = Math.max(0.5, Math.min(2, updatedPlayer.size + powerUp.value));
        break;
      case 'maxHealth':
        updatedPlayer.maxHealth += powerUp.value;
        updatedPlayer.health += powerUp.value; // 同时增加当前血量
        break;
      case 'heal':
        updatedPlayer.health = Math.min(updatedPlayer.maxHealth, updatedPlayer.health + powerUp.value);
        break;
    }
    
    // 添加收集特效
    get().addParticle({
      x: powerUp.x,
      y: powerUp.y,
      type: 'powerup'
    });
    
    set({
      player: updatedPlayer,
      powerUps: powerUps.filter(p => p.id !== id),
      stats: { ...stats, score: stats.score + 50 }
    });
  },
  
  attackEnemy: (enemyId) => {
    const { enemies, player, stats } = get();
    const enemy = enemies.find(e => e.id === enemyId);
    
    if (!enemy) return;
    
    const damage = Math.floor(player.attack * player.multiplier);
    const updatedEnemy = { ...enemy, health: enemy.health - damage };
    
    // 添加伤害数字特效
    get().addParticle({
      x: enemy.x,
      y: enemy.y,
      type: 'damage',
      value: damage
    });
    
    if (updatedEnemy.health <= 0) {
      // 敌人死亡
      get().addParticle({
        x: enemy.x,
        y: enemy.y,
        type: 'explosion'
      });
      
      const newCombo = stats.combo + 1;
      set({
        enemies: enemies.filter(e => e.id !== enemyId),
        stats: {
          ...stats,
          kills: stats.kills + 1,
          score: stats.score + 100 * newCombo,
          combo: newCombo,
          maxCombo: Math.max(stats.maxCombo, newCombo)
        }
      });
    } else {
      // 敌人受伤
      set({
        enemies: enemies.map(e => e.id === enemyId ? updatedEnemy : e)
      });
    }
  },
  
  damagePlayer: (damage) => {
    const { player } = get();
    const now = Date.now();
    
    // 伤害冷却时间1秒，防止重复伤害
    if (now - player.lastDamageTime < 1000) {
      return;
    }
    
    const newHealth = Math.max(0, player.health - damage);
    
    // 添加受伤特效
    get().addParticle({
      x: player.x,
      y: player.y,
      type: 'damage',
      value: damage
    });
    
    set({
      player: { ...player, health: newHealth, lastDamageTime: now }
    });
    
    if (newHealth <= 0) {
      get().endGame();
    }
  },
  
  damageBase: (damage) => {
    const { base } = get();
    const newHealth = Math.max(0, base.health - damage);
    
    // 添加基地受伤特效
    get().addParticle({
      x: base.x,
      y: base.y,
      type: 'damage',
      value: damage
    });
    
    set({
      base: { ...base, health: newHealth }
    });
    
    if (newHealth <= 0) {
      get().endGame();
    }
  },
  
  addParticle: (particle) => {
    const { particles } = get();
    const newParticle = {
      ...particle,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    
    set({ particles: [...particles, newParticle] });
  },
  
  updateParticles: () => {
    const { particles } = get();
    const now = Date.now();
    const filteredParticles = particles.filter(p => now - p.timestamp < 2000); // 2秒后移除
    
    set({ particles: filteredParticles });
  },
  
  setKey: (key, pressed) => {
    const { keys } = get();
    set({ keys: { ...keys, [key]: pressed } });
  },
  
  updateGame: () => {
    const { gameStatus, stats } = get();
    
    if (gameStatus !== 'playing') return;
    
    // 更新游戏时间
    set({
      stats: { ...stats, gameTime: stats.gameTime + 1 }
    });
    
    // 更新游戏对象
    get().updateEnemies();
    get().updatePowerUps();
    get().updateParticles();
  },
  
  toggleSound: () => {
    const { settings } = get();
    set({
      settings: { ...settings, soundEnabled: !settings.soundEnabled }
    });
  },
  
  toggleMusic: () => {
    const { settings } = get();
    set({
      settings: { ...settings, musicEnabled: !settings.musicEnabled }
    });
  }
}));