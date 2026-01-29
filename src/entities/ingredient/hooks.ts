import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  fetchIngredients,
  createIngredient,
  updateQuantity,
  deleteIngredient,
} from './api';
import type { IngredientFormData } from '@/types';

const INGREDIENTS_KEY = ['ingredients'] as const;

export function useIngredients() {
  return useQuery({
    queryKey: INGREDIENTS_KEY,
    queryFn: fetchIngredients,
  });
}

export function useCreateIngredient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IngredientFormData) => createIngredient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INGREDIENTS_KEY });
    },
  });
}

export function useUpdateQuantity() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      updateQuantity(id, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INGREDIENTS_KEY });
    },
  });
}

export function useDeleteIngredient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteIngredient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: INGREDIENTS_KEY });
    },
  });
}
