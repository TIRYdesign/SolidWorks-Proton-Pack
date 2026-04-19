export type UserRole = "client" | "handyman";
export type TaskStatus = "open" | "in_progress" | "completed" | "cancelled";
export type BidStatus = "pending" | "accepted" | "rejected" | "withdrawn";

export interface Category {
  id: number;
  slug: string;
  name: string;
  icon: string | null;
}

export interface Task {
  id: string;
  client_id: string;
  category_id: number | null;
  title: string;
  description: string;
  address: string | null;
  scheduled_at: string | null;
  budget: number | null;
  status: TaskStatus;
  created_at: string;
}
