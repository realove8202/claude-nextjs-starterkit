# Next.js 15 Starter Kit

바로 개발을 시작할 수 있는 재사용 가능한 웹 베이스 템플릿입니다.
레이아웃 · 다크모드 · shadcn/ui 컴포넌트가 미리 세팅되어 있습니다.

## 스택

| 영역 | 기술 |
|------|------|
| 프레임워크 | **Next.js 15** (App Router, Turbopack) |
| 언어 | **TypeScript** (strict, `@/*` 경로 별칭) |
| 스타일 | **Tailwind CSS v4** (설정 파일 없이 `globals.css`의 `@theme`으로 관리) |
| UI | **shadcn/ui** (base-nova preset, Base UI 기반) + **lucide-react** 아이콘 |
| 다크모드 | **next-themes** (라이트 / 다크 / 시스템) |
| 패키지 매니저 | **npm** |

## 요구 사항

- Node.js 20.9 이상

## 시작하기

```bash
npm install
npm run dev
```

http://localhost:3000 접속.

## 명령어

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (Turbopack) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

## 폴더 구조

```
src/
  app/                # 라우트 (layout.tsx, page.tsx, globals.css)
  components/          # 커스텀 컴포넌트
    site-header.tsx    #   상단 헤더 (네비 + 테마 토글)
    site-footer.tsx    #   하단 푸터
    mode-toggle.tsx    #   라이트/다크/시스템 전환 버튼
    theme-provider.tsx #   next-themes 래퍼
    ui/                #   shadcn/ui 생성 컴포넌트
  lib/
    utils.ts           # cn() 등 공용 유틸
  hooks/
    use-mobile.ts      # 반응형 분기용 예시 훅
components.json        # shadcn/ui 설정
```

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add <컴포넌트명>
# 예) npx shadcn@latest add dialog table tooltip
```

생성된 컴포넌트는 `src/components/ui/`에 추가되며, 코드를 직접 소유하므로 자유롭게 수정할 수 있습니다.

> 이 프로젝트는 **Base UI** 기반 preset(base-nova)을 사용합니다. 트리거를 다른 요소로 렌더링할 때는 Radix의 `asChild` 대신 Base UI의 **`render` prop**을 사용합니다.
>
> ```tsx
> <DropdownMenuTrigger render={<Button variant="outline" />}>...</DropdownMenuTrigger>
> ```

## 다크모드

- `theme-provider.tsx`가 `next-themes`의 `ThemeProvider`를 감싸며 `layout.tsx`에 적용되어 있습니다 (`attribute="class"`, `defaultTheme="system"`).
- 우상단 토글(`mode-toggle.tsx`)로 라이트 / 다크 / 시스템을 전환하며, 선택은 새로고침 후에도 유지됩니다.
- 색상 토큰은 `globals.css`의 `:root`(라이트)와 `.dark`(다크) 블록에 정의되어 있습니다.

## 테마 커스터마이징

Tailwind v4는 설정 파일이 없습니다. 색상·반경 등은 `src/app/globals.css`의 CSS 변수(`:root` / `.dark`)와 `@theme inline` 매핑에서 수정합니다.

## 사내망 참고 (`.npmrc`)

느린 사내망/백신 환경에서 다운로드 안정성을 위해 `.npmrc`에 동시 연결 수 축소(`maxsockets=3`)와 캐시 우선(`prefer-offline`) 옵션이 설정되어 있습니다. 일반 네트워크에서는 삭제해도 무방합니다.
