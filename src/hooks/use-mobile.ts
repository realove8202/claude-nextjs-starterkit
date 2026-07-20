import * as React from "react"

const MOBILE_BREAKPOINT = 768

/**
 * 현재 뷰포트가 모바일 크기(768px 미만)인지 반환하는 훅.
 * 반응형 UI 분기에 사용하는 예시 커스텀 훅입니다.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
