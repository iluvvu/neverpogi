export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string | null;
  category: string | null;
  storage_type: string | null;
  expiry_date: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface IngredientFormData {
  name: string;
  quantity: number;
  unit: string;
  category: string;
  expiry_date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
}
