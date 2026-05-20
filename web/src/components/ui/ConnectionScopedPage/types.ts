import type { ReactNode } from "react";
import type { Connection } from "../../../shared/types";
import type { ConnectionSubnavTab } from "../ConnectionSubnav/types";

export type ConnectionScopedPageRenderProps = {
  connection: Connection;
  connectionId: string;
};

export type ConnectionScopedPageProps = {
  activeTab: ConnectionSubnavTab;
  children: (props: ConnectionScopedPageRenderProps) => ReactNode;
};
