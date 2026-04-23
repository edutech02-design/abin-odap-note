import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { Subject, AnalysisResult } from '@/types';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  const { imageBase64, subject, count }: { imageBase64: string; subject: Subject; count: number } = await req.json();

  if (!imageBase64 || !subject || !count) {
    return NextResponse.json({ error: '필수 파라미터가 없습니다.' }, { status: 400 });
  }

  const prompt = `당신은 중학교 ${subject} 선생님입니다.
업로드된 문제 이미지를 분석하여 아래 JSON 형식으로 정확하게 응답하세요.

분석 요구사항:
1. 문제의 주제와 핵심 개념을 파악하세요.
2. 관련 단원의 핵심 개념을 3~5개 요약하세요.
3. 핵심 개념을 이용한 빈칸 채우기 문장 3개를 만드세요 (빈칸은 ___ 로 표시).
4. 이 문제와 유사한 문제를 ${count}개 만드세요 (원본과 동일한 유형/난이도).

반드시 아래 JSON 형식만 출력하세요 (다른 텍스트 없이):
{
  "topic": "문제의 주제 (예: 이차방정식의 풀이)",
  "conceptAnalysis": "이 문제에서 다루는 개념과 핵심 내용 설명 (2~4문장)",
  "keyConcepts": [
    "핵심 개념 1 (구체적으로)",
    "핵심 개념 2",
    "핵심 개념 3"
  ],
  "fillInTheBlanks": [
    {
      "sentence": "___은/는 개념 설명 ___이다.",
      "blanks": ["빈칸1 정답", "빈칸2 정답"]
    }
  ],
  "generatedProblems": [
    {
      "number": 1,
      "question": "문제 내용",
      "options": ["선택지1", "선택지2", "선택지3", "선택지4"],
      "answer": "정답",
      "explanation": "풀이 설명"
    }
  ]
}

선택지가 없는 단답형/서술형인 경우 options 필드를 빈 배열로 두세요.`;

  const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
  const mimeMatch = imageBase64.match(/^data:(image\/\w+);base64,/);
  const mimeType = (mimeMatch?.[1] ?? 'image/jpeg') as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp';

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64Data}`, detail: 'high' } },
        ],
      },
    ],
    max_tokens: 4000,
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content ?? '';

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return NextResponse.json({ error: 'AI 응답 파싱 실패', raw: content }, { status: 500 });
  }

  const parsed = JSON.parse(jsonMatch[0]);
  const result: AnalysisResult = {
    subject,
    topic: parsed.topic,
    conceptAnalysis: parsed.conceptAnalysis,
    keyConcepts: parsed.keyConcepts,
    fillInTheBlanks: parsed.fillInTheBlanks ?? [],
    generatedProblems: parsed.generatedProblems ?? [],
  };

  return NextResponse.json(result);
}
