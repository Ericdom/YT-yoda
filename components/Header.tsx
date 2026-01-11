
import React from 'react';
import { Music, History, ListMusic, Sparkles, Youtube, CheckCircle2 } from 'lucide-react';

interface Props {
  isConnected: boolean;
  onConnect: () => void;
}

const Header: React.FC<Props> = ({ isConnected, onConnect }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-md border-b border-white/10 px-4 py-3 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-red-600 rounded-lg group-hover:scale-110 transition-transform">
            <Music className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight hidden sm:block">
            Tune<span className="text-red-600">Sync</span> AI
          </h1>
        </div>

        <nav className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-400">
            <div className={`flex items-center gap-1.5 ${isConnected ? 'text-green-500' : ''}`}>
              <History className="w-4 h-4" />
              History {isConnected && 'Active'}
            </div>
            <div className={`flex items-center gap-1.5 ${isConnected ? 'text-green-500' : ''}`}>
              <ListMusic className="w-4 h-4" />
              Playlists {isConnected && 'Synced'}
            </div>
          </div>
          
          <div className="h-6 w-px bg-white/10 mx-2" />
          
          <button 
            onClick={onConnect}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              isConnected 
                ? 'bg-green-600/10 text-green-500 border border-green-500/20' 
                : 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-900/20'
            }`}
          >
            {isConnected ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                YOUTUBE CONNECTED
              </>
            ) : (
              <>
                <Youtube className="w-4 h-4" />
                CONNECT YOUTUBE
              </>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
