export interface Item {
  id: number;
  title: string;
  description?: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ItemCreateInput {
  title: string;
  description?: string;
  status?: string;
}

export interface ItemUpdateInput {
  title?: string;
  description?: string;
  status?: string;
}
