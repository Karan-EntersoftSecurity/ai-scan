export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: "active" | "inactive";
  createdAt: string;
  createdBy?: string; // ID or email of the user who created this user
}

export type ViewMode = "cards" | "table";

