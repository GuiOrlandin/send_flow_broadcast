import type { ReactNode } from "react";

export type PageHeaderProps = {
  title: string;
  subtitle: ReactNode;
  actionLabel: string;
  onAction: () => void;
  actionIcon?: ReactNode;
};
