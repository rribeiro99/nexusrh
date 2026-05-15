
import React, { useState } from 'react';
import { AppView } from '../../types';
import { Icons, MOCK_CUT_POSTS, MOCK_BARBERS } from '../../constants';

interface Props {
  onNavigate: (v: AppView) => void;
}

const FILTERS = ['Todos', 'Fade', 'Barba', 'Clássico', 'Color', 'Design'];

export const CutsFeed: React.FC<Props> = ({ onNavigate }) => {
  const [posts, setPosts] = useState(MOCK_CUT_POSTS);
  const [filter, setFilter] = useState('Todos');

  const toggleLike = (id: string) => {
    setPosts(prev => prev.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ));
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-5 pt-6 pb-2 sticky top-0 bg-[#0A0A0A] z-10">
        <h1 className="text-white font-display font-black text-2xl mb-4">Feed de Cortes</h1>

        {/* Barber stories */}
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1" style={{ scrollbarWidth: 'none' }}>
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="w-14 h-14 rounded-full border-2 border-dashed border-[#D4AF37]/50 flex items-center justify-center bg-[#111111]">
              <Icons.Plus className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <span className="text-[10px] text-[#6B7280]">Seu estilo</span>
          </div>
          {MOCK_BARBERS.map(b => (
            <div key={b.id} className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="w-14 h-14 rounded-full p-0.5 gold-bg">
                <img src={b.avatar} alt={b.name} className="w-full h-full rounded-full object-cover border-2 border-[#0A0A0A]" />
              </div>
              <span className="text-[10px] text-[#9CA3AF]">{b.name.split(' ')[0]}</span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-3" style={{ scrollbarWidth: 'none' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                filter === f ? 'gold-bg text-[#0A0A0A] border-transparent' : 'border-[#2A2A2A] text-[#6B7280] bg-[#111111]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="px-5 space-y-5 pb-6">
        {posts.map(post => (
          <div key={post.id} className="bg-[#111111] border border-[#1A1A1A] rounded-2xl overflow-hidden">
            {/* Post header */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <img src={post.barberAvatar} alt={post.barberName} className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/30" />
                <div>
                  <p className="text-white font-bold text-sm">{post.barberName}</p>
                  <p className="text-[#6B7280] text-xs">{post.postedAt}</p>
                </div>
              </div>
              <button className="text-[#4A4A4A]">
                <Icons.Share className="w-4 h-4" />
              </button>
            </div>

            {/* Image area — styled gradient with cut info */}
            <div
              className="mx-4 rounded-xl overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${post.gradientFrom}, ${post.gradientTo})`, height: 240 }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Icons.Scissors className="w-32 h-32 text-white" style={{ transform: 'rotate(-30deg)' }} />
                </div>
                <div className="relative z-10 text-center px-6">
                  <p className="text-white font-display font-black text-2xl leading-tight mb-2">{post.style}</p>
                  <div className="flex flex-wrap justify-center gap-1">
                    {post.tags.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded-full bg-white/10 text-white/70 text-[10px] font-semibold">#{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="px-4 pt-3 pb-2">
              <p className="text-[#9CA3AF] text-sm">{post.description}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1.5 transition-all active:scale-110"
                >
                  {post.liked
                    ? <Icons.Heart className="w-5 h-5 text-[#C41E3A]" />
                    : <Icons.HeartOutline className="w-5 h-5 text-[#6B7280]" />}
                  <span className={`text-sm font-semibold ${post.liked ? 'text-[#C41E3A]' : 'text-[#6B7280]'}`}>{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-[#6B7280]">
                  <Icons.Bookmark className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={() => onNavigate(AppView.BOOKING)}
                className="px-4 py-2 rounded-xl gold-bg text-[#0A0A0A] text-xs font-black flex items-center gap-1.5"
              >
                <Icons.Scissors className="w-3.5 h-3.5" />
                Quero esse corte
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
