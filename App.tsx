
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import SearchFilters from './components/SearchFilters';
import SongCard from './components/SongCard';
import { SearchFilters as FilterType, Song, GroundingChunk } from './types';
import { searchSongsWithGemini } from './services/geminiService';
import { Music, Search, Info, ExternalLink, Bot, Clock, ListMusic, Youtube } from 'lucide-react';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FilterType>({
    minDuration: 6,
    maxDuration: 10,
    searchAIOnly: false,
    searchHistory: true,
    searchPlaylists: true,
    isYouTubeConnected: false
  });
  const [songs, setSongs] = useState<Song[]>([]);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleConnect = () => {
    // Simulate YouTube Auth flow
    setIsLoading(true);
    setTimeout(() => {
      setFilters(prev => ({ ...prev, isYouTubeConnected: true }));
      setIsLoading(false);
    }, 1500);
  };

  const handleSearch = useCallback(async () => {
    if (!query) return;
    setIsLoading(true);
    setHasSearched(true);
    
    const result = await searchSongsWithGemini(query, filters);
    setSongs(result.songs);
    setSources(result.sources);
    setIsLoading(false);
  }, [query, filters]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header isConnected={filters.isYouTubeConnected} onConnect={handleConnect} />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
        {/* Intro Section */}
        <div className="max-w-3xl mx-auto mb-12 text-center space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Your Music, Found by AI.
          </h2>
          <p className="text-gray-400 text-lg">
            Search your YouTube ecosystem with precise duration controls and specialized AI-song detection.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="max-w-4xl mx-auto mb-16">
          <SearchFilters 
            filters={filters} 
            setFilters={setFilters} 
            onSearch={handleSearch}
            isLoading={isLoading}
            query={query}
            setQuery={setQuery}
          />
        </div>

        {/* Results */}
        <div className="space-y-12">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-white/5 border-t-red-600 rounded-full animate-spin" />
                <Youtube className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-red-600 animate-pulse" />
              </div>
              <p className="text-gray-400 animate-pulse font-medium">Syncing with YouTube & Filtering {filters.minDuration}-{filters.maxDuration}m Tracks...</p>
            </div>
          ) : (
            <>
              {songs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {songs.map((song) => (
                    <SongCard key={song.id} song={song} />
                  ))}
                </div>
              ) : hasSearched && (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 bg-white/5 rounded-3xl border border-white/5 border-dashed">
                  <div className="p-4 bg-white/5 rounded-full">
                    <Search className="w-10 h-10 text-gray-500" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-300">No matching tracks</h3>
                    <p className="text-gray-500 max-w-md px-4 text-sm">No songs found between {filters.minDuration} and {filters.maxDuration} minutes with those search terms.</p>
                  </div>
                </div>
              )}

              {/* Grounding Sources */}
              {sources.length > 0 && (
                <div className="bg-white/5 rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
                  <div className="flex items-center gap-2 text-white">
                    <Info className="w-5 h-5 text-red-500" />
                    <h3 className="text-lg font-bold">Search Grounding Verification</h3>
                  </div>
                  <p className="text-sm text-gray-400">
                    Gemini verified these specific tracks using the following YouTube references:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sources.map((source, idx) => (
                      <a 
                        key={idx}
                        href={source.web?.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 hover:border-red-600/30 transition-all group"
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-500 text-xs font-bold">
                            #{idx + 1}
                          </div>
                          <span className="text-sm text-gray-300 truncate font-medium group-hover:text-white">
                            {source.web?.title}
                          </span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-red-500 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {!hasSearched && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="p-8 bg-white/5 rounded-3xl border border-white/5 space-y-4 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bot className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-white text-lg">AI-Song Hunter</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Specifically filters for generative AI music. Perfect for finding those viral Suno or Udio tracks.</p>
              </div>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/5 space-y-4 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 bg-red-600/20 text-red-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-white text-lg">Precision Length</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Want exactly a 6-8 minute song? Our dual-range slider ensures you never see a short clip or a 2-hour mix again.</p>
              </div>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/5 space-y-4 hover:bg-white/[0.07] transition-all group">
                <div className="w-12 h-12 bg-green-600/20 text-green-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Youtube className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-white text-lg">YouTube Ecosystem</h4>
                <p className="text-sm text-gray-500 leading-relaxed">Connect your account to allow Gemini to reference common patterns in your music taste and history.</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 border-t border-white/5 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h5 className="font-bold text-white">TuneSync AI</h5>
            <p className="text-sm text-gray-500 mt-1 italic">Intelligent Music Discovery & YouTube Integration</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-medium text-gray-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-xs font-medium text-gray-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-xs font-medium text-gray-500 hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
