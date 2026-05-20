import type { ReactNode } from "react";

export type ListPaperProps = {
  loading: boolean;
  isEmpty: boolean;
  emptyTitle: string;
  emptyDescription: string;
  createLabel: string;
  onCreate: () => void;
  createIcon?: ReactNode;
  children: ReactNode;
};
