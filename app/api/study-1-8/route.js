import { NextResponse } from 'next/server';
import { find, source } from '@/lib/db.mjs';
import { topics18 } from '@/lib/topics.mjs';
import { withIntro } from '@/lib/chapterIntro.mjs';

export const dynamic = 'force-dynamic';

// GET /api/study-1-8?class=5&subject=Maths
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const cls = searchParams.get('class');
  const subject = searchParams.get('subject');
  if (!cls || !subject) return NextResponse.json({ error: 'class and subject are required' }, { status: 400 });
  const chapters = await find('study_1_8', { class: cls, subject }, { sort: { chapterNo: 1 } });
  return NextResponse.json({ class: cls, subject, source: await source(), chapters: chapters.map((c) => ({ ...c, topics: withIntro(c, c.topics?.length ? c.topics : topics18(c), chapters) })) });
}
