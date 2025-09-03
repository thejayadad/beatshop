
export type ClassItem = {
  id: string;
  title: string;
  owner: string;
  stacks: number;
  docs: number;
  rating: number; // 0–5
  color?: string; // optional tag color (e.g. "bg-yellow-400")
};
