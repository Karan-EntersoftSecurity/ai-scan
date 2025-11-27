export interface Organisation {
  id: string;
  name: string;
  email: string;
  phone: string;
  website: string;
  logo?: string;
  salesPerson?: string;
  status: "active" | "inactive";
  createdAt: string;
  projectsCount: number;
  industry: string;
}

export type ViewMode = "cards" | "table";

export interface OrganisationFormData {
  name: string;
  email: string;
  phone: string;
  website: string;
  logo: string;
  salesPerson: string;
  industry: string;
  status: "active" | "inactive";
}

