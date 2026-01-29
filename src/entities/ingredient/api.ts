import { supabase } from '@/lib/supabase';
import type { Ingredient, IngredientFormData } from '@/types';

export async function fetchIngredients(): Promise<Ingredient[]> {
  const { data, error } = await supabase
    .from('ingredient')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    ...row,
    quantity: Number(row.quantity),
  }));
}

export async function createIngredient(
  formData: IngredientFormData,
): Promise<Ingredient> {
  const { data, error } = await supabase
    .from('ingredient')
    .insert({
      name: formData.name,
      quantity: formData.quantity,
      unit: formData.unit || '개',
      category: formData.category || '기타',
      expiry_date: formData.expiry_date || null,
    })
    .select()
    .single();

  if (error) throw error;
  return { ...data, quantity: Number(data.quantity) };
}

export async function updateQuantity(
  id: string,
  quantity: number,
): Promise<Ingredient> {
  const { data, error } = await supabase
    .from('ingredient')
    .update({ quantity, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return { ...data, quantity: Number(data.quantity) };
}

export async function deleteIngredient(id: string): Promise<void> {
  const { error } = await supabase
    .from('ingredient')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
