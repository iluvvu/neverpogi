import { z } from 'zod';

export const ingredientFormSchema = z.object({
  name: z.string().min(1, '재료명을 입력해주세요'),
  quantity: z.number().min(0, '수량은 0 이상이어야 합니다'),
  unit: z.string(),
  category: z.string(),
  expiry_date: z.string(),
});

export type IngredientFormValues = z.infer<typeof ingredientFormSchema>;
