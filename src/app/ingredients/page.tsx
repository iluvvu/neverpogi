'use client';

import { useState } from 'react';
import { Plus, Refrigerator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IngredientCard } from '@/components/ingredient-card';
import { IngredientFormSheet } from '@/features/ingredient-form';
import { useIngredients } from '@/entities/ingredient';

export default function IngredientsPage() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const { data: ingredients, isLoading } = useIngredients();

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">내 냉장고</h2>
        <Button size="sm" onClick={() => setSheetOpen(true)}>
          <Plus className="mr-1 h-4 w-4" />
          추가
        </Button>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center gap-2 py-16 text-muted-foreground">
          <p className="text-sm">불러오는 중...</p>
        </div>
      )}

      {!isLoading && (!ingredients || ingredients.length === 0) && (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted-foreground">
          <Refrigerator className="h-12 w-12" />
          <p className="text-sm">냉장고가 비어있어요.</p>
          <Button variant="outline" size="sm" onClick={() => setSheetOpen(true)}>
            재료 추가하기
          </Button>
        </div>
      )}

      {ingredients && ingredients.length > 0 && (
        <div className="grid gap-3">
          {ingredients.map((item) => (
            <IngredientCard key={item.id} ingredient={item} />
          ))}
        </div>
      )}

      <IngredientFormSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </div>
  );
}
