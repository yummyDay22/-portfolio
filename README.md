# Hoseong — AI Product Builder portfolio

Next.js 15 (App Router) · static export-friendly · no backend.

```bash
npm install
npm run dev      # http://localhost:3001
npm run build
```

- 콘텐츠(프로젝트·소개 문구): `src/content/site.ts`
- 미디어: `public/media/`
- 홈 카드 비주얼: `src/components/CardVisual.tsx`
- 대회 프로젝트: `src/content/contests/<대회 id>.json` 파일 하나가 홈 카드와 `/work/<대회 id>` 페이지가 됩니다.
- 수상: `src/content/awards.json` (Story 페이지와 `/print` 표지)
- `contests/`, `awards.json`, `public/media/contests/`, `public/resume-hoseong.pdf`는 대회 기록에서 자동으로 만들어지니 여기서 직접 고치지 마세요. 직접 고치면 다음 자동 반영 때 덮어써집니다.
- 포트폴리오 PDF: `/print` 페이지를 A4로 인쇄한 것
