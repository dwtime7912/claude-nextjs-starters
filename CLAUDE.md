# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 주요 명령어

```bash
npm run dev      # 개발 서버 실행 (localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 검사
```

테스트 프레임워크는 설정되어 있지 않음.

## 기술 스택

- **Next.js 16.2.3** (App Router) — AGENTS.md 경고 참조: 훈련 데이터와 다른 Breaking Change 존재
- **React 19.2.4**, TypeScript 5
- **Tailwind CSS v4** (`@tailwindcss/postcss` 방식, `tailwind.config.js` 없음)
- **shadcn/ui** (`radix-nova` 스타일, `components.json` 설정)
- 경로 별칭: `@/*` → 프로젝트 루트

## 아키텍처 구조

### 레이아웃 계층

```
app/layout.tsx (루트)
  └─ Providers (ThemeProvider + TooltipProvider + Toaster)
       └─ Header (모든 페이지 공통)
            ├─ app/(public)/layout.tsx  → 랜딩 등 공개 페이지 + Footer
            └─ app/dashboard/layout.tsx → Sidebar + 메인 콘텐츠
```

- **공개 페이지** (`app/(public)/`): Header + 콘텐츠 + Footer
- **대시보드** (`app/dashboard/`): Header + Sidebar + 콘텐츠 (Footer 없음)
- 대시보드 하위 라우트: analytics, notifications, posts, settings, users

### 컴포넌트 구성

- `components/providers.tsx` — ThemeProvider(next-themes), TooltipProvider, Toaster(sonner) 전역 Provider
- `components/layout/` — Header, Footer, Sidebar, PageContainer
- `components/common/` — Logo, PageHeader, ThemeToggle (재사용 공통 컴포넌트)
- `components/ui/` — shadcn/ui 생성 컴포넌트 (직접 편집 가능)
- `lib/utils.ts` — `cn()` 유틸리티만 존재 (clsx + tailwind-merge)
- `hooks/use-mobile.ts` — 768px 기준 모바일 감지 훅

### shadcn/ui 컴포넌트 추가

```bash
npx shadcn add <컴포넌트명>
```

`components/ui/`에 자동 생성됨.

## 주요 라이브러리 용법

- 클래스 조합: `cn()` (`@/lib/utils`)
- 폼: `react-hook-form` + `@hookform/resolvers` + `zod`
- 토스트: `sonner` (`toast.success()`, `toast.error()`)
- 아이콘: `lucide-react`
- 모바일 감지: `useMobile()` (`@/hooks/use-mobile`)
