import { create } from 'zustand';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate: string;
}

interface AchievementStore {
  achievements: Achievement[];
  addAchievement: (achievement: Omit<Achievement, 'id' | 'earnedDate'>) => void;
  getAchievements: () => Achievement[];
  hasAchievement: (name: string) => boolean;
  clearAchievements: () => void;
}

const useAchievementStore = create<AchievementStore>((set, get) => ({
  achievements: [
    {
      id: '1',
      name: '数据分析新手',
      description: '完成第一个数据分析练习',
      icon: '🏆',
      earnedDate: '2026-04-11'
    },
    {
      id: '2',
      name: '课程完成者',
      description: '完成第一个课程模块',
      icon: '📚',
      earnedDate: '2026-04-10'
    }
  ],
  
  addAchievement: (achievement) => {
    const { achievements } = get();
    const newAchievement: Achievement = {
      ...achievement,
      id: Date.now().toString(),
      earnedDate: new Date().toISOString().split('T')[0]
    };
    
    // 检查是否已存在相同名称的成就
    if (!achievements.some(a => a.name === achievement.name)) {
      set({ achievements: [...achievements, newAchievement] });
    }
  },
  
  getAchievements: () => {
    return get().achievements;
  },
  
  hasAchievement: (name) => {
    const { achievements } = get();
    return achievements.some(a => a.name === name);
  },
  
  clearAchievements: () => {
    set({ achievements: [] });
  }
}));

export default useAchievementStore;