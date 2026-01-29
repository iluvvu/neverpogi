'use client';

import { Button } from '@/components/ui/button';

const QUICK_ACTIONS = [
  '오늘 뭐 해먹을까?',
  '재료 목록 알려줘',
  '유통기한 임박 재료로 추천해줘',
] as const;

interface QuickActionsProps {
  onSelect: (message: string) => void;
  disabled?: boolean;
}

export function QuickActions({ onSelect, disabled }: QuickActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUICK_ACTIONS.map((action) => (
        <Button
          key={action}
          variant="outline"
          size="sm"
          className="rounded-full text-xs"
          onClick={() => onSelect(action)}
          disabled={disabled}
        >
          {action}
        </Button>
      ))}
    </div>
  );
}
