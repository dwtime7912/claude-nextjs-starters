import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from '@/components/common/theme-toggle'

// next-themes mock
const mockSetTheme = vi.fn()
let mockTheme = 'light'

vi.mock('next-themes', () => ({
  useTheme: () => ({ theme: mockTheme, setTheme: mockSetTheme }),
}))

// lucide-react icon mock (SVG 아이콘 단순화)
vi.mock('lucide-react', () => ({
  Sun: (props: React.SVGProps<SVGSVGElement>) => <svg data-testid="icon-sun" {...props} />,
  Moon: (props: React.SVGProps<SVGSVGElement>) => <svg data-testid="icon-moon" {...props} />,
}))

describe('ThemeToggle', () => {
  beforeEach(() => {
    mockTheme = 'light'
    mockSetTheme.mockClear()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllMocks()
  })

  describe('마운트 전 hydration 방지', () => {
    it('마운트 직후(useEffect 실행 전)에는 disabled 버튼을 렌더링한다', () => {
      // useEffect는 비동기적으로 실행되므로 초기 렌더는 disabled 상태
      render(<ThemeToggle />)

      const button = screen.getByRole('button')
      // 첫 렌더에서는 disabled 버튼이 나타났다가 effect 후 전환됨
      // (jsdom에서 act 없이 확인하면 mounted=false 상태)
      expect(button).toBeDisabled()
    })

    it('마운트 완료 후에는 활성화된 버튼을 렌더링한다', async () => {
      render(<ThemeToggle />)

      // useEffect 실행 → setMounted(true)
      await act(async () => {
        vi.runAllTimers()
      })

      const button = screen.getByRole('button', { name: '테마 전환' })
      expect(button).not.toBeDisabled()
    })
  })

  describe('렌더링', () => {
    async function renderMounted() {
      const result = render(<ThemeToggle />)
      await act(async () => { vi.runAllTimers() })
      return result
    }

    it('aria-label="테마 전환" 버튼을 렌더링한다', async () => {
      await renderMounted()

      expect(screen.getByRole('button', { name: '테마 전환' })).toBeInTheDocument()
    })

    it('Sun 아이콘과 Moon 아이콘을 모두 렌더링한다', async () => {
      await renderMounted()

      expect(screen.getByTestId('icon-sun')).toBeInTheDocument()
      expect(screen.getByTestId('icon-moon')).toBeInTheDocument()
    })
  })

  describe('테마 전환 인터랙션', () => {
    async function renderMounted() {
      render(<ThemeToggle />)
      await act(async () => { vi.runAllTimers() })
    }

    it('라이트 테마에서 클릭하면 setTheme("dark")를 호출한다', async () => {
      mockTheme = 'light'
      await renderMounted()

      const user = userEvent.setup({ delay: null })
      await user.click(screen.getByRole('button', { name: '테마 전환' }))

      expect(mockSetTheme).toHaveBeenCalledWith('dark')
      expect(mockSetTheme).toHaveBeenCalledTimes(1)
    })

    it('다크 테마에서 클릭하면 setTheme("light")를 호출한다', async () => {
      mockTheme = 'dark'
      await renderMounted()

      const user = userEvent.setup({ delay: null })
      await user.click(screen.getByRole('button', { name: '테마 전환' }))

      expect(mockSetTheme).toHaveBeenCalledWith('light')
      expect(mockSetTheme).toHaveBeenCalledTimes(1)
    })

    it('[코드리뷰 이슈] system 테마에서 클릭하면 setTheme("dark")를 호출한다 (dark 아닌 모든 값 → dark)', async () => {
      // theme === 'dark' 비교이므로 'system'은 'dark'가 아니어서 → setTheme('dark')
      // 이는 잠재적 버그: system 테마에서 클릭 시 의도와 다를 수 있음
      mockTheme = 'system'
      await renderMounted()

      const user = userEvent.setup({ delay: null })
      await user.click(screen.getByRole('button', { name: '테마 전환' }))

      // 'system' !== 'dark' 이므로 'dark'가 아닌 쪽 → 'dark' 호출됨
      expect(mockSetTheme).toHaveBeenCalledWith('dark')
    })

    it('연속 클릭 시 클릭 횟수만큼 setTheme를 호출한다', async () => {
      mockTheme = 'light'
      await renderMounted()

      const user = userEvent.setup({ delay: null })
      const button = screen.getByRole('button', { name: '테마 전환' })

      await user.click(button)
      await user.click(button)

      expect(mockSetTheme).toHaveBeenCalledTimes(2)
    })
  })

  describe('접근성', () => {
    async function renderMounted() {
      render(<ThemeToggle />)
      await act(async () => { vi.runAllTimers() })
    }

    it('버튼에 aria-label이 있어 스크린 리더에서 접근 가능하다', async () => {
      await renderMounted()

      const button = screen.getByRole('button', { name: '테마 전환' })
      expect(button).toHaveAttribute('aria-label', '테마 전환')
    })

    it('마운트 전 비활성 버튼도 role="button"을 유지한다', () => {
      render(<ThemeToggle />)

      expect(screen.getByRole('button')).toBeInTheDocument()
    })
  })
})
