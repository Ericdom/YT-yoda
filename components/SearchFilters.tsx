
import React from 'react';
import { SearchFilters as FilterType } from '../types';
import { Clock, Bot, History, ListMusic, Search, AlertCircle } from 'lucide-react';

interface Props {
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
  onSearch: () => void;
  isLoading: boolean;
  query: string;
  setQuery: (val: string) => void;
}

const SearchFilters: React.FC<Props> = ({ 
  filters, 
  setFilters, 
  onSearch, 
  isLoading,
  query,
  setQuery
}) => {
  return (
    <div className="w-full space-y-6">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={filters.isYouTubeConnected ? "Search your YouTube history/playlists..." : "Search for music (Connect YouTube for history)..."}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-600/50 transition-all placeholder:text-gray-500"
          onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-red-500 transition-colors" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Dual Duration Slider */}
        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-col justify-between col-span-1 md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
              <Clock className="w-4 h-4 text-red-500" />
              Duration Range (Minutes)
            </div>
            <span className="px-2 py-0.5 bg-red-600/20 rounded text-[10px] font-bold text-red-400 uppercase tracking-wider">
              {filters.minDuration}m — {filters.maxDuration}m
            </span>
          </div>
          <div className="space-y-6 pt-2">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500 ml-1">Min Length</label>
                  <input
                      type="range"
                      min="0"
                      max="30"
                      value={filters.minDuration}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setFilters(prev => ({ ...prev, minDuration: Math.min(val, prev.maxDuration) }));
                      }}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-gray-500 ml-1">Max Length</label>
                  <input
                      type="range"
                      min="0"
                      max="30"
                      value={filters.maxDuration}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        setFilters(prev => ({ ...prev, maxDuration: Math.max(val, prev.minDuration) }));
                      }}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />
                </div>
             </div>
             <div className="flex justify-between text-[10px] text-gray-600 font-bold px-1">
                <span>0 MIN</span>
                <span>15 MIN</span>
                <span>30 MIN</span>
             </div>
          </div>
        </div>

        {/* AI Mode Toggle */}
        <button
          onClick={() => setFilters(prev => ({ ...prev, searchAIOnly: !prev.searchAIOnly }))}
          className={`p-4 rounded-2xl border transition-all flex items-center justify-between group ${
            filters.searchAIOnly 
              ? 'bg-blue-600/10 border-blue-600/40 text-blue-400 shadow-lg shadow-blue-900/10' 
              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${filters.searchAIOnly ? 'bg-blue-600 text-white' : 'bg-white/10 group-hover:bg-white/20'}`}>
              <Bot className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold">AI Songs Only</p>
              <p className="text-[10px] opacity-70">Find AI generated music</p>
            </div>
          </div>
        </button>

        {/* Sync Mode */}
        <div 
          className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
            filters.isYouTubeConnected 
              ? 'bg-green-600/10 border-green-600/40 text-green-500' 
              : 'bg-white/5 border-white/10 text-gray-500 opacity-60'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${filters.isYouTubeConnected ? 'bg-green-600 text-white' : 'bg-white/10'}`}>
              <History className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold">YouTube Sync</p>
              <p className="text-[10px] opacity-70">
                {filters.isYouTubeConnected ? 'Personalized Search' : 'Connect to enable'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {!filters.isYouTubeConnected && (
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-600/10 border border-yellow-600/20 rounded-xl">
          <AlertCircle className="w-4 h-4 text-yellow-500" />
          <p className="text-xs text-yellow-500/80 font-medium">History search is disabled. Click "Connect YouTube" in the header to sync your playlists.</p>
        </div>
      )}

      <button
        onClick={onSearch}
        disabled={isLoading || !query}
        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-xl shadow-red-900/10 transition-all flex items-center justify-center gap-2 text-lg"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Searching {filters.minDuration}-{filters.maxDuration}m Tracks...
          </>
        ) : (
          <>
            Deep Search Discovery
          </>
        )}
      </button>
    </div>
  );
};

export default SearchFilters;
