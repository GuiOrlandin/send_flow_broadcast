export type MessageStatus = "scheduled" | "sent";

export type Connection = {
  id: string;
  userId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Contact = {
  id: string;
  userId: string;
  connectionId: string;
  name: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Message = {
  id: string;
  userId: string;
  connectionId: string;
  contactIds: string[];
  body: string;
  status: MessageStatus;
  scheduledAt: Date | null;
  sentAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};
