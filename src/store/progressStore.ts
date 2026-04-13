import { create } from 'zustand';

interface CourseProgress {
  courseId: string;
  progress: number;
  completedLessons: number;
  lastAccessed: string;
}

interface ProgressStore {
  courseProgress: CourseProgress[];
  updateCourseProgress: (courseId: string, progress: number, completedLessons: number) => void;
  getCourseProgress: (courseId: string) => CourseProgress | undefined;
  getAllProgress: () => CourseProgress[];
  clearProgress: () => void;
}

const useProgressStore = create<ProgressStore>((set, get) => ({
  courseProgress: [
    {
      courseId: '1',
      progress: 100,
      completedLessons: 4,
      lastAccessed: '2026-04-10 09:45'
    },
    {
      courseId: '2',
      progress: 20,
      completedLessons: 1,
      lastAccessed: '2026-04-12 14:30'
    }
  ],
  
  updateCourseProgress: (courseId, progress, completedLessons) => {
    const { courseProgress } = get();
    const existingProgress = courseProgress.find(p => p.courseId === courseId);
    
    if (existingProgress) {
      const updatedProgress = courseProgress.map(p => 
        p.courseId === courseId 
          ? { ...p, progress, completedLessons, lastAccessed: new Date().toLocaleString() }
          : p
      );
      set({ courseProgress: updatedProgress });
    } else {
      const newProgress: CourseProgress = {
        courseId,
        progress,
        completedLessons,
        lastAccessed: new Date().toLocaleString()
      };
      set({ courseProgress: [...courseProgress, newProgress] });
    }
  },
  
  getCourseProgress: (courseId) => {
    const { courseProgress } = get();
    return courseProgress.find(p => p.courseId === courseId);
  },
  
  getAllProgress: () => {
    return get().courseProgress;
  },
  
  clearProgress: () => {
    set({ courseProgress: [] });
  }
}));

export default useProgressStore;