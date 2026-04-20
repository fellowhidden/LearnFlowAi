import { create } from "zustand";
import type { AssessmentQuestion, AssessmentResult } from "@/types";

interface AssessmentState {
  questions: AssessmentQuestion[];
  currentIndex: number;
  answers: (number | null)[];
  isLoading: boolean;
  isEvaluating: boolean;
  result: AssessmentResult | null;
  topicSlug: string;
  topicName: string;

  setQuestions: (questions: AssessmentQuestion[]) => void;
  setAnswer: (index: number, answer: number) => void;
  nextQuestion: () => void;
  setLoading: (loading: boolean) => void;
  setEvaluating: (evaluating: boolean) => void;
  setResult: (result: AssessmentResult) => void;
  setTopic: (slug: string, name: string) => void;
  reset: () => void;
}

export const useAssessmentStore = create<AssessmentState>((set) => ({
  questions: [],
  currentIndex: 0,
  answers: [],
  isLoading: false,
  isEvaluating: false,
  result: null,
  topicSlug: "",
  topicName: "",

  setQuestions: (questions) =>
    set({
      questions,
      answers: new Array(questions.length).fill(null),
      currentIndex: 0,
    }),

  setAnswer: (index, answer) =>
    set((state) => {
      const newAnswers = [...state.answers];
      newAnswers[index] = answer;
      return { answers: newAnswers };
    }),

  nextQuestion: () =>
    set((state) => ({ currentIndex: state.currentIndex + 1 })),

  setLoading: (isLoading) => set({ isLoading }),
  setEvaluating: (isEvaluating) => set({ isEvaluating }),
  setResult: (result) => set({ result }),
  setTopic: (topicSlug, topicName) => set({ topicSlug, topicName }),

  reset: () =>
    set({
      questions: [],
      currentIndex: 0,
      answers: [],
      isLoading: false,
      isEvaluating: false,
      result: null,
    }),
}));
