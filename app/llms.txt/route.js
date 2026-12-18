import { posts } from '@/lib/posts'

// AI 검색·답변 서비스(ChatGPT, Claude, Perplexity 등)가 사이트를 빠르게 파악하도록 돕는 요약 파일.
// https://llmstxt.org 형식. 블로그 목록은 lib/posts.js에서 자동 생성됩니다.
export const dynamic = 'force-static'

const BASE = 'https://www.ideal-tech.co.kr'
const oneLine = (s = '') => String(s).replace(/\s+/g, ' ').trim()

export function GET() {
  const lines = [
    '# Ideal AI',
    '',
    '> RAG, LLM, AI Agent, 업무 자동화를 직접 설계·개발하는 AI 솔루션 기업. 기획부터 배포까지 평균 8주. 한양대학교 AI 공학대학원 석사 출신 연구진이 만듭니다.',
    '',
    '- 문의: 전화 010-7652-9798, 이메일 eunseon@ideal-tech.co.kr',
    '',
    '## 주요 페이지',
    '',
    `- [서비스](${BASE}/services): AI 제품 개발, 업무 프로세스 자동화, 데이터 엔지니어링, AI 컨설팅`,
    `- [산업별 솔루션](${BASE}/solutions): 금융·제조·유통·의료·법률·교육 업무에 맞춘 RAG 검색, AI 에이전트, 비전 AI, 자동화`,
    `- [사례](${BASE}/cases): 산업별로 AI가 해결할 수 있는 문제와 접근 방식`,
    `- [회사 소개](${BASE}/about): NLP, RAG, LLM 파인튜닝, MLOps 전공 석사 전문가 팀`,
    `- [블로그](${BASE}/blog): RAG, LLM, AI Agent, 자동화 프로젝트의 실제 문제와 실험 결과`,
    '',
    '## 블로그',
    '',
    ...[...posts]
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .map((p) => `- [${oneLine(p.title)}](${BASE}/blog/${p.id}): ${oneLine(p.summary)}`),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
