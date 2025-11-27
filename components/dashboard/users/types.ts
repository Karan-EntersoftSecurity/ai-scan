export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: "active" | "inactive";
  createdAt: string;
}

export type ViewMode = "cards" | "table";

