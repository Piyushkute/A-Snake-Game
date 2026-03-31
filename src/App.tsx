/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#02050a] text-tron-blue flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden font-tron tron-grid">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-tron-blue/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tron-orange/5 blur-[150px] rounded-full" />
      
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-12 text-center z-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-[0.3em] uppercase tron-text-glow mb-2">
          TRON_GRID // 01
        </h1>
        <p className="text-tron-orange font-mono tracking-[0.5em] text-xs md:text-sm uppercase opacity-80">
          SYSTEM_READY // LIGHT_CYCLE_PROTOCOL_ACTIVE
        </p>
      </motion.header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Side: Grid Status */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex lg:col-span-3 flex-col gap-8"
        >
          <div className="p-6 bg-black/40 border border-tron-blue/20 backdrop-blur-md">
            <h3 className="text-tron-blue font-bold mb-6 uppercase text-xs tracking-[0.3em]">Grid_Directives</h3>
            <ul className="text-xs text-tron-blue/60 space-y-4 font-mono">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-tron-blue rounded-full shadow-[0_0_5px_#6fc3df]" />
                NAVIGATE: ARROW_KEYS
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-tron-blue rounded-full shadow-[0_0_5px_#6fc3df]" />
                INTERRUPT: SPACE_BAR
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-tron-orange rounded-full shadow-[0_0_5px_#ff9d00]" />
                ABSORB: DATA_DISKS
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-tron-orange rounded-full shadow-[0_0_5px_#ff9d00]" />
                COLLISION: DEREZZ
              </li>
            </ul>
          </div>
          
          <div className="p-6 bg-black/40 border border-tron-orange/20 backdrop-blur-md">
            <h3 className="text-tron-orange font-bold mb-6 uppercase text-xs tracking-[0.3em]">Sync_Status</h3>
            <div className="flex gap-2 items-end h-16">
              {[...Array(12)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [20, 60, 30, 50, 20][i % 5] }}
                  transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                  className="flex-1 bg-tron-blue/40"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Center: Light Cycle Snake */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side: Rhythm Core */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex justify-center"
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="mt-16 text-tron-blue/20 font-mono text-[10px] uppercase tracking-[0.8em] z-10">
        USER_IDENT: PIYUSHKUTE // GRID_SECTOR: 7-G
      </footer>
    </div>
  );
}
