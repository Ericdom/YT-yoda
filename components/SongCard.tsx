
import React from 'react';
import { Song } from '../types';
import { Play, ExternalLink, Bot, Music as MusicIcon, Clock } from 'lucide-react';

interface Props {
  song: Song;
}

const SongCard: React.FC<Props> = ({ song }) => {
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/[0.08] transition-all hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-black">
      {/* Thumbnail */}
      <div className="aspect-video relative overflow-hidden bg-gray-900">
        <img 
          src={song.thumbnail} 
          alt={song.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <a 
            href={song.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-4 bg-red-600 rounded-full text-white shadow-xl transform hover:scale-110 transition-all"
          >
            <Play className="w-6 h-6 fill-current" />
          </a>
        </div>
        
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-[10px] font-bold text-white flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {song.duration}
        </div>

        {song.isAI && (
          <div className="absolute top-2 left-2 px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-[10px] font-bold text-white flex items-center gap-1.5 border border-white/20 shadow-lg">
            <Bot className="w-3 h-3" />
            AI GENERATED
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-gray-100 line-clamp-1 group-hover:text-white transition-colors">
            {song.title}
          </h3>
          <a href={song.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 text-gray-500 hover:text-white cursor-pointer" />
          </a>
        </div>
        <p className="text-sm text-gray-400 mt-1">{song.artist}</p>
        
        <div className="flex items-center gap-3 mt-4">
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
            song.source === 'YouTube Music' ? 'bg-white/10 text-red-400' : 'bg-red-600/10 text-red-500'
          }`}>
            <MusicIcon className="w-3 h-3" />
            {song.source.toUpperCase()}
          </div>
          <span className="text-[10px] text-gray-600 font-medium">FOUND VIA SEARCH GROUNDING</span>
        </div>
      </div>
    </div>
  );
};

export default SongCard;
