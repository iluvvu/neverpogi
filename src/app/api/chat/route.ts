import { NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: '메시지를 입력해주세요.' },
        { status: 400 },
      );
    }

    const { data: ingredients } = await supabase
      .from('ingredient')
      .select('name, quantity, unit, category, expiry_date')
      .order('expiry_date', { ascending: true });

    const ingredientList =
      ingredients && ingredients.length > 0
        ? ingredients
            .map(
              (i) =>
                `- ${i.name}: ${i.quantity}${i.unit ?? '개'} (${i.category ?? '기타'})${i.expiry_date ? ` [유통기한: ${i.expiry_date}]` : ''}`,
            )
            .join('\n')
        : '(냉장고에 재료가 없습니다)';

    const systemPrompt = `당신은 친절한 요리 도우미 AI입니다.
사용자의 냉장고에 있는 재료를 기반으로 레시피를 추천해주세요.

현재 냉장고 재료:
${ingredientList}

규칙:
- 한국어로 답변하세요.
- 냉장고에 있는 재료를 최대한 활용하세요.
- 유통기한이 임박한 재료를 우선 사용하는 레시피를 추천하세요.
- 레시피는 간단하고 실용적이어야 합니다.
- 필요한 추가 재료가 있다면 명시해주세요.
- 답변은 간결하게 작성하세요.`;

    const response = await openai.responses.create({
      model: 'gpt-4.1-nano',
      instructions: systemPrompt,
      input: message,
    });

    return NextResponse.json({ message: response.output_text });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: '답변 생성 중 오류가 발생했습니다.' },
      { status: 500 },
    );
  }
}
