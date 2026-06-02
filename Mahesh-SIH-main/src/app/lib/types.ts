import { LucideIcon } from "lucide-react";

export type Role = "student" | "faculty" | "alumni" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: Role;
  graduationYear?: number;
  department?: string;
  company?: string;
  status?: "approved" | "pending" | "rejected";
};

export type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
  status: "upcoming" | "recent";
  imageUrl: string;
  imageHint: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
};

export type Post = {
  id: string;
  author: Pick<User, "id" | "name" | "avatarUrl">;
  content: string;
  tags: string[];
  createdAt: string;
};

export type ResearchOpportunity = {
  id: string;
  title: string;
  faculty: Pick<User, "id" | "name">;
  description: string;
  postedAt: string;
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  active?: boolean;
};
