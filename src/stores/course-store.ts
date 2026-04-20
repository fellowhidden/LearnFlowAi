import { create } from "zustand";
import type { CourseData, ModuleData } from "@/types";

interface CourseState {
  currentCourse: CourseData | null;
  currentModule: ModuleData | null;
  isLoadingCourse: boolean;
  isLoadingModule: boolean;
  isGeneratingContent: boolean;

  setCourse: (course: CourseData) => void;
  setModule: (module: ModuleData) => void;
  setLoadingCourse: (loading: boolean) => void;
  setLoadingModule: (loading: boolean) => void;
  setGeneratingContent: (generating: boolean) => void;
  updateModuleStatus: (moduleId: string, status: string) => void;
  reset: () => void;
}

export const useCourseStore = create<CourseState>((set) => ({
  currentCourse: null,
  currentModule: null,
  isLoadingCourse: false,
  isLoadingModule: false,
  isGeneratingContent: false,

  setCourse: (currentCourse) => set({ currentCourse }),
  setModule: (currentModule) => set({ currentModule }),
  setLoadingCourse: (isLoadingCourse) => set({ isLoadingCourse }),
  setLoadingModule: (isLoadingModule) => set({ isLoadingModule }),
  setGeneratingContent: (isGeneratingContent) => set({ isGeneratingContent }),

  updateModuleStatus: (moduleId, status) =>
    set((state) => {
      if (!state.currentCourse) return state;
      const modules = state.currentCourse.modules.map((m) =>
        m.id === moduleId ? { ...m, status } : m
      );
      return {
        currentCourse: { ...state.currentCourse, modules },
      };
    }),

  reset: () =>
    set({
      currentCourse: null,
      currentModule: null,
      isLoadingCourse: false,
      isLoadingModule: false,
      isGeneratingContent: false,
    }),
}));
