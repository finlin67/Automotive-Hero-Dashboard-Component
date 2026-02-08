import React from 'react';
import AutoTile from './components/AutoTile';
import { 
  Car, 
  Megaphone, 
  Store, 
  ShoppingCart, 
  Wrench 
} from 'lucide-react';

export default function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-8 bg-background-dark bg-warm-vignette font-sans text-slate-200">
      
      {/* Header Container */}
      <div className="w-full max-w-[960px] mb-8">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/5 px-6 py-4 bg-slate-900/80 backdrop-blur-md rounded-xl shadow-lg">
          <div className="flex items-center gap-4 text-white">
            <div className="size-8 text-primary">
              <Car className="w-8 h-8" />
            </div>
            <h2 className="text-white text-xl font-extrabold leading-tight tracking-[-0.015em]">AutomotiveHero</h2>
          </div>
          
          <div className="flex flex-1 justify-end gap-8">
            <div className="flex items-center gap-9 hidden md:flex">
              <a className="text-white/80 text-sm font-medium leading-normal hover:text-primary transition-colors duration-200" href="#">Dashboard</a>
              <a className="text-white/80 text-sm font-medium leading-normal hover:text-primary transition-colors duration-200" href="#">Pipelines</a>
              <a className="text-white/80 text-sm font-medium leading-normal hover:text-primary transition-colors duration-200" href="#">Analytics</a>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:brightness-110 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300">
              <span className="truncate">Live View</span>
            </button>
          </div>
        </header>
      </div>

      {/* Main Animated Component */}
      <AutoTile />

      {/* Bottom Key Metrics Grid */}
      <div className="w-full max-w-[960px] mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Metric 1: Awareness */}
        <div className="bg-slate-900 p-4 rounded-lg border border-white/5 hover:bg-slate-800/50 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Megaphone className="text-orange-500 w-5 h-5" />
            <span className="text-white text-xs font-bold uppercase">Awareness</span>
          </div>
          <p className="text-slate-400 text-sm">Lead Entry point via digital advertising.</p>
        </div>

        {/* Metric 2: Intent */}
        <div className="bg-slate-900 p-4 rounded-lg border border-white/5 hover:bg-slate-800/50 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Store className="text-amber-500 w-5 h-5" />
            <span className="text-white text-xs font-bold uppercase">Intent</span>
          </div>
          <p className="text-slate-400 text-sm">Showroom visit and product engagement.</p>
        </div>

        {/* Metric 3: Conversion (Highlighted) */}
        <div className="bg-slate-900 p-4 rounded-lg border border-white/5 ring-2 ring-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingCart className="text-amber-400 w-5 h-5" />
            <span className="text-white text-xs font-bold uppercase">Conversion</span>
          </div>
          <p className="text-slate-400 text-sm">Purchase node and revenue realization.</p>
        </div>

        {/* Metric 4: Retention */}
        <div className="bg-slate-900 p-4 rounded-lg border border-white/5 hover:bg-slate-800/50 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-2">
            <Wrench className="text-yellow-500 w-5 h-5" />
            <span className="text-white text-xs font-bold uppercase">Retention</span>
          </div>
          <p className="text-slate-400 text-sm">Post-sale service and customer loyalty.</p>
        </div>
        
      </div>
    </div>
  );
}