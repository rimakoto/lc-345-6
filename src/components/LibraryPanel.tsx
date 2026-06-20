import React from 'react';
import { BookOpen, Check, ChevronRight, Library } from 'lucide-react';
import { useStore } from '../store/useStore';
import { getAllLibraries, WordLibrary } from '../data/libraries';
import { cn } from '../lib/utils';

export const LibraryPanel: React.FC = () => {
  const { currentLibraryId, setCurrentLibrary, libraryProgress } = useStore();
  const libraries = getAllLibraries();

  const getLibraryStats = (lib: WordLibrary) => {
    const progress = libraryProgress[lib.id]?.progress || {};
    const total = lib.words.length;
    let mastered = 0;
    lib.words.forEach(word => {
      if (progress[word.id]?.status === 'mastered') {
        mastered++;
      }
    });
    const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, percent };
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900/60 via-primary-800/40 to-primary-900/60 border border-primary-700/30 backdrop-blur-xl p-6 shadow-card">
        <div className="absolute top-0 right-0 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-success-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-600/10 border border-accent-500/30">
              <Library size={20} className="text-accent-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">词库管理</h3>
              <p className="text-primary-300/70 text-sm">切换不同词库，独立统计进度</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {libraries.map((lib) => {
              const stats = getLibraryStats(lib);
              const isActive = currentLibraryId === lib.id;
              
              return (
                <button
                  key={lib.id}
                  onClick={() => setCurrentLibrary(lib.id)}
                  className={cn(
                    'relative group text-left p-4 rounded-xl border transition-all duration-300',
                    'hover:-translate-y-0.5 hover:shadow-lg',
                    isActive
                      ? 'bg-accent-500/10 border-accent-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                      : 'bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.05] hover:border-white/[0.15]'
                  )}
                >
                  {isActive && (
                    <div className="absolute top-3 right-3">
                      <div className="w-5 h-5 rounded-full bg-accent-500 flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{lib.icon}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className={cn(
                        'font-semibold text-base truncate',
                        isActive ? 'text-accent-300' : 'text-white'
                      )}>
                        {lib.name}
                      </h4>
                      <p className="text-xs text-primary-400/70 truncate">
                        {lib.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-primary-400/70">词汇量</span>
                      <span className="text-primary-200 font-medium">{stats.total} 词</span>
                    </div>
                    
                    <div className="relative h-2 rounded-full bg-primary-950/60 overflow-hidden">
                      <div
                        className={cn(
                          'absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out',
                          isActive
                            ? 'bg-gradient-to-r from-accent-500 to-accent-400'
                            : 'bg-gradient-to-r from-primary-500 to-primary-400'
                        )}
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-primary-400/70">
                        已掌握 {stats.mastered}
                      </span>
                      <span className={cn(
                        'font-semibold',
                        isActive ? 'text-accent-400' : 'text-primary-300'
                      )}>
                        {stats.percent}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className={cn(
                      'text-xs font-medium',
                      isActive ? 'text-accent-400' : 'text-primary-400/70'
                    )}>
                      {isActive ? '当前学习中' : '点击切换'}
                    </span>
                    <ChevronRight size={14} className={cn(
                      'transition-colors',
                      isActive ? 'text-accent-400' : 'text-primary-500/60'
                    )} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
