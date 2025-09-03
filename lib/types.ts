
export type ClassItem = {
  id: string;
  title: string;
  owner: string;
  stacks: number;
  docs: number;
  rating: number; // 0–5
  color?: string; // optional tag color (e.g. "bg-yellow-400")
};

export type Flashcard = {
  id: string;
  front: string; // question
  back: string;  // answer
  createdAt?: Date;
};

export type Lesson = {
  id: string;
  title: string;
  rating?: number;      // optional (you showed stars earlier)
  flashcards: Flashcard[];
  notesCount: number;
};
