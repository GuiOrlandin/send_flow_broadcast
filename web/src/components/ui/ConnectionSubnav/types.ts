export type ConnectionSubnavTab = "contacts" | "messages";

export type ConnectionSubnavProps = {
  connectionId: string;
  activeTab: ConnectionSubnavTab;
};
