import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useMobile } from '@/hooks/use-mobile'

// matchMedia mock 헬퍼
function createMatchMediaMock(matches: boolean) {
  const listeners: Array<(e: MediaQueryListEvent) => void> = []

  const mql = {
    matches,
    addEventListener: vi.fn((event: string, handler: (e: MediaQueryListEvent) => void) => {
      if (event === 'change') listeners.push(handler)
    }),
    removeEventListener: vi.fn((event: string, handler: (e: MediaQueryListEvent) => void) => {
      const idx = listeners.indexOf(handler)
      if (idx !== -1) listeners.splice(idx, 1)
    }),
    // 테스트에서 change 이벤트를 직접 발생시키기 위한 헬퍼
    _trigger: () => {
      listeners.forEach((fn) => fn({} as MediaQueryListEvent))
    },
    _listenerCount: () => listeners.length,
  }

  return mql
}

describe('useMobile()', () => {
  let mockMql: ReturnType<typeof createMatchMediaMock>

  beforeEach(() => {
    // 기본값: 데스크탑(1024px) 환경
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })

    mockMql = createMatchMediaMock(false)
    window.matchMedia = vi.fn().mockReturnValue(mockMql)
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('초기 상태', () => {
    it('마운트 전에는 false를 반환한다 (undefined → !!undefined === false)', () => {
      // renderHook 내부에서 useEffect 실행 전 첫 렌더 확인
      // jsdom은 동기적으로 effect를 실행하지 않으므로 초기값 검증
      const { result } = renderHook(() => useMobile())
      // !!undefined → false 이므로 boolean 타입이어야 함
      expect(typeof result.current).toBe('boolean')
    })

    it('데스크탑 너비(1024px)에서 false를 반환한다', () => {
      Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true, configurable: true })

      const { result } = renderHook(() => useMobile())

      expect(result.current).toBe(false)
    })

    it('모바일 너비(375px)에서 true를 반환한다', () => {
      Object.defineProperty(window, 'innerWidth', { value: 375, writable: true, configurable: true })
      mockMql = createMatchMediaMock(true)
      window.matchMedia = vi.fn().mockReturnValue(mockMql)

      const { result } = renderHook(() => useMobile())

      expect(result.current).toBe(true)
    })

    it('경계값 767px에서 true를 반환한다 (768px 미만이 모바일)', () => {
      Object.defineProperty(window, 'innerWidth', { value: 767, writable: true, configurable: true })
      mockMql = createMatchMediaMock(true)
      window.matchMedia = vi.fn().mockReturnValue(mockMql)

      const { result } = renderHook(() => useMobile())

      expect(result.current).toBe(true)
    })

    it('경계값 768px에서 false를 반환한다 (768px 이상은 데스크탑)', () => {
      Object.defineProperty(window, 'innerWidth', { value: 768, writable: true, configurable: true })
      mockMql = createMatchMediaMock(false)
      window.matchMedia = vi.fn().mockReturnValue(mockMql)

      const { result } = renderHook(() => useMobile())

      expect(result.current).toBe(false)
    })
  })

  describe('matchMedia 쿼리 등록', () => {
    it('(max-width: 767px) 쿼리로 matchMedia를 호출한다', () => {
      renderHook(() => useMobile())

      expect(window.matchMedia).toHaveBeenCalledWith('(max-width: 767px)')
    })

    it('change 이벤트 리스너를 등록한다', () => {
      renderHook(() => useMobile())

      expect(mockMql.addEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    })
  })

  describe('리사이즈 반응', () => {
    it('change 이벤트 발생 후 데스크탑으로 전환하면 false를 반환한다', () => {
      // 시작은 모바일
      Object.defineProperty(window, 'innerWidth', { value: 375, writable: true, configurable: true })
      mockMql = createMatchMediaMock(true)
      window.matchMedia = vi.fn().mockReturnValue(mockMql)

      const { result } = renderHook(() => useMobile())
      expect(result.current).toBe(true)

      // 데스크탑으로 너비 변경 후 change 이벤트 트리거
      act(() => {
        Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true, configurable: true })
        mockMql._trigger()
      })

      expect(result.current).toBe(false)
    })

    it('change 이벤트 발생 후 모바일로 전환하면 true를 반환한다', () => {
      // 시작은 데스크탑
      Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true, configurable: true })

      const { result } = renderHook(() => useMobile())
      expect(result.current).toBe(false)

      // 모바일로 너비 변경 후 change 이벤트 트리거
      act(() => {
        Object.defineProperty(window, 'innerWidth', { value: 375, writable: true, configurable: true })
        mockMql._trigger()
      })

      expect(result.current).toBe(true)
    })

    it('[코드리뷰 이슈] onChange는 mql.matches가 아닌 window.innerWidth로 상태를 결정한다', () => {
      // mql.matches=false이지만 window.innerWidth는 375px(모바일)인 불일치 상황
      // 현재 구현은 window.innerWidth를 기준으로 하므로 true를 반환해야 함
      Object.defineProperty(window, 'innerWidth', { value: 375, writable: true, configurable: true })
      mockMql = createMatchMediaMock(false) // mql.matches는 false로 불일치
      window.matchMedia = vi.fn().mockReturnValue(mockMql)

      const { result } = renderHook(() => useMobile())

      // onChange에서 window.innerWidth < 768 를 사용하므로 true
      act(() => {
        mockMql._trigger()
      })

      expect(result.current).toBe(true)
    })
  })

  describe('클린업', () => {
    it('언마운트 시 change 이벤트 리스너를 제거한다', () => {
      const { unmount } = renderHook(() => useMobile())

      unmount()

      expect(mockMql.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    })

    it('언마운트 후에는 리스너가 0개가 된다', () => {
      const { unmount } = renderHook(() => useMobile())

      expect(mockMql._listenerCount()).toBe(1)

      unmount()

      expect(mockMql._listenerCount()).toBe(0)
    })
  })

  describe('반환값 타입', () => {
    it('항상 boolean(true/false)을 반환하며 undefined를 반환하지 않는다', () => {
      // !!isMobile 변환으로 undefined → false 보장
      const { result } = renderHook(() => useMobile())

      expect(typeof result.current).toBe('boolean')
      expect(result.current).not.toBeUndefined()
    })
  })
})
