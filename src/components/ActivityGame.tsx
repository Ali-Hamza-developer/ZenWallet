import React, { useState, useEffect, useRef } from 'react';
import { Coins, Play, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ActivityGame: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState<{ id: number; x: number; y: number }[]>([]);
  const gameRef = useRef<HTMLDivElement>(null);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setCoins([]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const x = Math.random() * 80 + 10; // 10% to 90%
      setCoins(prev => [...prev, { id: Date.now(), x, y: -10 }]);
    }, 800);

    const timer = setTimeout(() => {
      setIsPlaying(false);
    }, 15000); // 15 seconds game

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const gameLoop = setInterval(() => {
      setCoins(prev => prev.map(c => ({ ...c, y: c.y + 2 })).filter(c => c.y < 110));
    }, 50);

    return () => clearInterval(gameLoop);
  }, [isPlaying]);

  const catchCoin = (id: number) => {
    setScore(s => s + 10);
    setCoins(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="card p-8 flex flex-col gap-6 relative overflow-hidden h-[400px]" ref={gameRef}>
      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-muted">Performance Activity</h3>
      
      {!isPlaying ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 z-10">
          <div className="p-8 bg-brand-warning/10 rounded-[32px] text-brand-warning border border-brand-warning/20 shadow-[0_0_40px_rgba(245,158,11,0.1)]">
            <Trophy size={64} />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-black text-white uppercase tracking-[0.3em]">High Score: ${score}</p>
            <p className="text-[10px] text-brand-muted uppercase font-bold tracking-widest">Collect coins to boost score</p>
          </div>
          <button 
            onClick={startGame}
            className="btn-primary px-10 py-4 text-xs tracking-widest uppercase transition-all shadow-[0_10px_30px_-5px_rgba(59,130,246,0.3)]"
          >
            Launch 15s Trial
          </button>
        </div>
      ) : (
        <>
          <div className="absolute top-8 right-8 text-3xl font-black text-brand-warning drop-shadow-2xl">
            ${score}
          </div>
          <div className="flex-1 relative w-full h-full cursor-crosshair">
            <AnimatePresence>
              {coins.map(coin => (
                <motion.div
                  key={coin.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1.2 }}
                  exit={{ opacity: 0, scale: 2, rotate: 45 }}
                  onMouseDown={() => catchCoin(coin.id)}
                  style={{ left: `${coin.x}%`, top: `${coin.y}%` }}
                  className="absolute p-3 bg-brand-warning rounded-full text-white cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.6)] border-2 border-white/20"
                >
                  <Coins size={20} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      <div className="absolute -bottom-16 -left-16 opacity-[0.03] pointer-events-none rotate-12">
        <Coins size={240} />
      </div>
    </div>
  );
};
