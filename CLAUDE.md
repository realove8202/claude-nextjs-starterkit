# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 성격

바로 개발을 시작할 수 있는 **재사용 가능한 웹 베이스 템플릿**입니다. 새 프로젝트의 출발점으로 복제해서 쓰는 것을 전제로, 레이아웃·다크모드·shadcn/ui 컴포넌트가 미리 세팅되어 있습니다.

## 명령어

```bash
npm run dev     # 개발 서버 (Turbopack)
npm run build   # 프로덕션 빌드 (Turbopack)
npm run start   # 빌드 결과 실행
npm run lint    # ESLint 검사
```

테스트 프레임워크는 설정되어 있지 않습니다(테스트 없음).

## 아키텍처 핵심

이 스택은 흔한 Next.js 세팅과 몇 가지 결정적인 지점에서 다릅니다. 코드를 수정하기 전에 아래를 반드시 인지해야 합니다.

### 1. shadcn/ui가 Radix가 아니라 Base UI 기반이다

`components.json`의 style은 `base-nova` preset이며, `src/components/ui/`의 컴포넌트들은 **`@base-ui/react`** primitive로 구현되어 있습니다(Radix 아님). 이 차이가 API에 직접 드러납니다.

- **트리거를 다른 요소로 렌더링할 때 Radix의 `asChild`가 아니라 Base UI의 `render` prop을 쓴다.**
  ```tsx
  // 올바름 (이 프로젝트)
  <DropdownMenuTrigger render={<Button variant="outline" />}>...
  <Button render={<Link href="/x" />}>...

  // 틀림 (Radix 패턴 — 여기선 동작 안 함)
  <DropdownMenuTrigger asChild><Button /></DropdownMenuTrigger>
  ```
- 컴포넌트 props 타입은 `MenuPrimitive.Item.Props`처럼 Base UI 네임스페이스에서 온다.
- 상태는 Radix의 `data-state=open` 대신 Base UI 관례인 `data-open` / `data-closed` / `data-popup-open` 등을 쓴다. Tailwind 클래스를 작성할 때 이 속성명을 맞춰야 한다.
- 새 컴포넌트는 `npx shadcn@latest add <이름>`으로 추가하며, base-nova preset이 Base UI 버전을 생성한다. Radix 기반 예제 코드를 그대로 붙여넣으면 안 된다.

### 2. Tailwind CSS v4 — 설정 파일이 없다

`tailwind.config.*`가 존재하지 않습니다. 모든 테마 설정은 `src/app/globals.css` 한 곳에 있습니다.

- 색상·반경 토큰: `:root`(라이트)와 `.dark`(다크) 블록의 CSS 변수. 색상은 **oklch**로 정의된 무채색 뉴트럴 팔레트다.
- Tailwind 유틸리티 매핑: `@theme inline` 블록이 CSS 변수를 `--color-*`, `--radius-*` 등 유틸리티로 노출한다.
- 다크모드는 클래스 전략(`@custom-variant dark (&:is(.dark *))`).
- 색/반경을 바꾸려면 이 파일을 수정한다. 별도 config를 만들지 않는다.

### 3. 레이아웃과 다크모드는 루트에 이미 배선되어 있다

`src/app/layout.tsx`가 앱 전체 골격을 잡는다:
- `ThemeProvider`(next-themes 래퍼, `attribute="class"` `defaultTheme="system"`)가 전체를 감싼다. `<html>`에 `suppressHydrationWarning`이 붙어 있는 이유가 이것이다 — 제거하지 말 것.
- `SiteHeader` / `<main>` / `SiteFooter` 구조와 `Toaster`(sonner)가 전역으로 마운트되어 있다. 토스트는 어디서든 `sonner`의 `toast()`로 띄우면 된다.
- 폰트는 `geist/font`의 `GeistSans` / `GeistMono`를 CSS 변수(`--font-geist-sans` 등)로 주입하며 globals.css의 `--font-sans`/`--font-mono`와 연결된다.

## 규약

- import 별칭 `@/*` → `src/*` (tsconfig `paths`). 상대경로 대신 이 별칭을 쓴다.
- 클래스 병합은 항상 `cn()`(`@/lib/utils`, clsx + tailwind-merge)을 쓴다.
- 파일 배치: 커스텀 컴포넌트 `src/components/`, shadcn 생성물 `src/components/ui/`, 유틸 `src/lib/`, 훅 `src/hooks/`.
- 브라우저 API/상태/훅을 쓰는 컴포넌트는 `"use client"`를 선언한다(기본은 서버 컴포넌트).
- TypeScript `strict` 모드.

## 사내망 (`.npmrc`)

`.npmrc`에 회사망/백신 환경용 다운로드 안정화 옵션(`maxsockets=3`, `prefer-offline`, 재시도 여유 확대)이 설정되어 있다. 느린 사내망에서 `npm install`이 멈추는 것을 막기 위한 것으로, 일반 네트워크에서는 삭제해도 무방하다. geist 폰트를 self-host로 쓰는 것도 Google Fonts 차단 대응이다.
