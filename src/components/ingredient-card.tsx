'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Ingredient } from '@/types';
import {
  getExpiryStatus,
  getExpiryLabel,
  formatQuantity,
  useUpdateQuantity,
  useDeleteIngredient,
} from '@/entities/ingredient';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const expiryBadgeStyles: Record<string, string> = {
  expired: 'bg-red-100 text-red-700 border-red-200',
  danger: 'bg-orange-100 text-orange-700 border-orange-200',
  warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  safe: 'bg-green-100 text-green-700 border-green-200',
};

interface IngredientCardProps {
  ingredient: Ingredient;
}

export function IngredientCard({ ingredient }: IngredientCardProps) {
  const { toast } = useToast();
  const updateQuantity = useUpdateQuantity();
  const deleteIngredient = useDeleteIngredient();

  const status = getExpiryStatus(ingredient.expiry_date);
  const label = getExpiryLabel(ingredient.expiry_date);

  function handleQuantityChange(delta: number) {
    const next = ingredient.quantity + delta;
    if (next < 0) return;
    updateQuantity.mutate({ id: ingredient.id, quantity: next });
  }

  function handleDelete() {
    deleteIngredient.mutate(ingredient.id, {
      onSuccess: () => toast({ description: `${ingredient.name}을(를) 삭제했습니다.` }),
    });
  }

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-medium">{ingredient.name}</h3>
            {status !== 'none' && (
              <Badge
                variant="outline"
                className={cn('shrink-0 text-[10px]', expiryBadgeStyles[status])}
              >
                {label}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {ingredient.category ?? '기타'}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
          onClick={handleDelete}
          disabled={deleteIngredient.isPending}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm font-medium">
          {formatQuantity(ingredient.quantity, ingredient.unit)}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleQuantityChange(-1)}
            disabled={ingredient.quantity <= 0 || updateQuantity.isPending}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => handleQuantityChange(1)}
            disabled={updateQuantity.isPending}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
