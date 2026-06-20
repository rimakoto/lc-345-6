import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Word } from '../data/words';
import { getLibraryById, getAllTagsForLibrary } from '../data/libraries';

export type SortMode = 'random' | 'alphabetical';
export type ViewMode = 'study' | 'mastered' | 'pending';
export type WordStatus = 'mastered' | 'pending' | 'new';

interface WordProgress {
  status: 'mastered' | 'pending';
  reviewCount: number;
  lastReviewed: number;
}

interface LibraryProgress {
  progress: Record<number, WordProgress>;
  currentIndex: number;
}

interface AppState {
  currentLibraryId: string;
  libraryProgress: Record<string, LibraryProgress>;
  sortMode: SortMode;
  activeFilter: string | null;
  currentView: ViewMode;
  isFlipped: boolean;
  showEtymology: boolean;
  
  getCurrentLibrary: () => ReturnType<typeof getLibraryById>;
  getCurrentLibraryId: () => string;
  getLibProgress: () => Record<number, WordProgress>;
  getLibraryWords: () => Word[];
  getFilteredWords: () => Word[];
  getMasteredWords: () => Word[];
  getPendingWords: () => Word[];
  getCurrentWord: () => Word | null;
  getCurrentIndex: () => number;
  getStats: () => { total: number; mastered: number; pending: number; progress: number };
  getAllTags: () => string[];
  
  setCurrentLibrary: (id: string) => void;
  markAsMastered: () => void;
  markAsPending: () => void;
  goToNext: () => void;
  goToPrev: () => void;
  goToIndex: (index: number) => void;
  setSortMode: (mode: SortMode) => void;
  setActiveFilter: (filter: string | null) => void;
  setCurrentView: (view: ViewMode) => void;
  toggleFlip: () => void;
  resetFlip: () => void;
  resetProgress: () => void;
  toggleEtymology: () => void;
  setShowEtymology: (show: boolean) => void;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const getDefaultLibraryProgress = (): LibraryProgress => ({
  progress: {},
  currentIndex: 0,
});

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentLibraryId: 'cet4',
      libraryProgress: {
        cet4: getDefaultLibraryProgress(),
        cet6: getDefaultLibraryProgress(),
        kaoyan: getDefaultLibraryProgress(),
        gre: getDefaultLibraryProgress(),
        toefl: getDefaultLibraryProgress(),
      },
      sortMode: 'alphabetical',
      activeFilter: null,
      currentView: 'study',
      isFlipped: false,
      showEtymology: false,

      getCurrentLibrary: () => {
        const { currentLibraryId } = get();
        return getLibraryById(currentLibraryId);
      },

      getCurrentLibraryId: () => {
        return get().currentLibraryId;
      },

      getLibProgress: () => {
        const { currentLibraryId, libraryProgress } = get();
        return libraryProgress[currentLibraryId]?.progress || {};
      },

      getLibraryWords: () => {
        const library = get().getCurrentLibrary();
        return library?.words || [];
      },

      getFilteredWords: () => {
        const { sortMode, activeFilter, getLibraryWords } = get();
        let result = [...getLibraryWords()];
        
        if (activeFilter) {
          result = result.filter(word => word.tags.includes(activeFilter));
        }
        
        if (sortMode === 'alphabetical') {
          result.sort((a, b) => a.word.localeCompare(b.word));
        } else {
          result = shuffleArray(result);
        }
        
        return result;
      },

      getMasteredWords: () => {
        const { getFilteredWords, getLibProgress } = get();
        const progress = getLibProgress();
        return getFilteredWords().filter(word => progress[word.id]?.status === 'mastered');
      },

      getPendingWords: () => {
        const { getFilteredWords, getLibProgress } = get();
        const progress = getLibProgress();
        return getFilteredWords().filter(word => {
          const p = progress[word.id];
          return !p || p.status === 'pending';
        });
      },

      getCurrentIndex: () => {
        const { currentLibraryId, libraryProgress } = get();
        return libraryProgress[currentLibraryId]?.currentIndex || 0;
      },

      getCurrentWord: () => {
        const { currentView, getCurrentIndex, getFilteredWords, getMasteredWords, getPendingWords } = get();
        let list: Word[];
        
        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          default:
            list = getFilteredWords();
        }
        
        if (list.length === 0) return null;
        const safeIndex = Math.min(getCurrentIndex(), list.length - 1);
        return list[safeIndex] || null;
      },

      getStats: () => {
        const { getFilteredWords, getLibProgress } = get();
        const filtered = getFilteredWords();
        const progress = getLibProgress();
        const total = filtered.length;
        let mastered = 0;
        let pending = 0;
        
        filtered.forEach(word => {
          const p = progress[word.id];
          if (p?.status === 'mastered') {
            mastered++;
          } else {
            pending++;
          }
        });
        
        const progressPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
        
        return { total, mastered, pending, progress: progressPercent };
      },

      getAllTags: () => {
        const { currentLibraryId } = get();
        return getAllTagsForLibrary(currentLibraryId);
      },

      setCurrentLibrary: (id: string) => {
        const { libraryProgress } = get();
        if (!libraryProgress[id]) {
          set({
            libraryProgress: {
              ...libraryProgress,
              [id]: getDefaultLibraryProgress(),
            },
          });
        }
        set({ 
          currentLibraryId: id, 
          activeFilter: null, 
          isFlipped: false,
          currentView: 'study',
        });
      },

      markAsMastered: () => {
        const { getCurrentWord, currentLibraryId, libraryProgress } = get();
        const word = getCurrentWord();
        if (!word) return;
        
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        const existing = libProgress.progress[word.id];
        
        const newProgress: Record<number, WordProgress> = {
          ...libProgress.progress,
          [word.id]: {
            status: 'mastered' as const,
            reviewCount: (existing?.reviewCount || 0) + 1,
            lastReviewed: Date.now(),
          },
        };
        
        const newLibProgress: LibraryProgress = {
          ...libProgress,
          progress: newProgress,
        };
        
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: newLibProgress,
          },
          isFlipped: false,
        });
        
        setTimeout(() => get().goToNext(), 300);
      },

      markAsPending: () => {
        const { getCurrentWord, currentLibraryId, libraryProgress } = get();
        const word = getCurrentWord();
        if (!word) return;
        
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        const existing = libProgress.progress[word.id];
        
        const newProgress: Record<number, WordProgress> = {
          ...libProgress.progress,
          [word.id]: {
            status: 'pending' as const,
            reviewCount: (existing?.reviewCount || 0) + 1,
            lastReviewed: Date.now(),
          },
        };
        
        const newLibProgress: LibraryProgress = {
          ...libProgress,
          progress: newProgress,
        };
        
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: newLibProgress,
          },
          isFlipped: false,
        });
        
        setTimeout(() => get().goToNext(), 300);
      },

      goToNext: () => {
        const { currentView, getCurrentIndex, getFilteredWords, getMasteredWords, getPendingWords, currentLibraryId, libraryProgress } = get();
        let list: Word[];
        
        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          default:
            list = getFilteredWords();
        }
        
        if (list.length === 0) return;
        const nextIndex = (getCurrentIndex() + 1) % list.length;
        
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: nextIndex,
            },
          },
          isFlipped: false,
        });
      },

      goToPrev: () => {
        const { currentView, getCurrentIndex, getFilteredWords, getMasteredWords, getPendingWords, currentLibraryId, libraryProgress } = get();
        let list: Word[];
        
        switch (currentView) {
          case 'mastered':
            list = getMasteredWords();
            break;
          case 'pending':
            list = getPendingWords();
            break;
          default:
            list = getFilteredWords();
        }
        
        if (list.length === 0) return;
        const prevIndex = (getCurrentIndex() - 1 + list.length) % list.length;
        
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: prevIndex,
            },
          },
          isFlipped: false,
        });
      },

      goToIndex: (index: number) => {
        const { currentLibraryId, libraryProgress } = get();
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: index,
            },
          },
          isFlipped: false,
        });
      },

      setSortMode: (mode: SortMode) => {
        const { currentLibraryId, libraryProgress } = get();
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({ 
          sortMode: mode, 
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: 0,
            },
          },
          isFlipped: false,
        });
      },

      setActiveFilter: (filter: string | null) => {
        const { currentLibraryId, libraryProgress } = get();
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({ 
          activeFilter: filter, 
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: 0,
            },
          },
          isFlipped: false,
        });
      },

      setCurrentView: (view: ViewMode) => {
        const { currentLibraryId, libraryProgress } = get();
        const libProgress = libraryProgress[currentLibraryId] || getDefaultLibraryProgress();
        set({ 
          currentView: view, 
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: {
              ...libProgress,
              currentIndex: 0,
            },
          },
          isFlipped: false,
        });
      },

      toggleFlip: () => {
        set(state => ({ isFlipped: !state.isFlipped }));
      },

      resetFlip: () => {
        set({ isFlipped: false });
      },

      resetProgress: () => {
        const { currentLibraryId, libraryProgress } = get();
        set({
          libraryProgress: {
            ...libraryProgress,
            [currentLibraryId]: getDefaultLibraryProgress(),
          },
          isFlipped: false,
        });
      },

      toggleEtymology: () => {
        set(state => ({ showEtymology: !state.showEtymology }));
      },

      setShowEtymology: (show: boolean) => {
        set({ showEtymology: show });
      },
    }),
    {
      name: 'vocab-flashcards-storage',
      partialize: (state) => ({
        currentLibraryId: state.currentLibraryId,
        libraryProgress: state.libraryProgress,
        sortMode: state.sortMode,
        activeFilter: state.activeFilter,
        showEtymology: state.showEtymology,
      }),
    }
  )
);
