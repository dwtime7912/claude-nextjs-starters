import { Separator } from '@/components/ui/separator'

const footerLinks = [
  { href: 'https://nextjs.org', label: 'Next.js' },
  { href: 'https://ui.shadcn.com', label: 'shadcn/ui' },
  { href: 'https://tailwindcss.com', label: 'Tailwind CSS' },
  { href: 'https://www.typescriptlang.org', label: 'TypeScript' },
]

/**
 * 사이트 푸터 컴포넌트
 * 저작권 정보 + 기술 스택 링크
 */
export function Footer() {
  return (
    <footer className="mt-auto bg-background">
      <div className="container mx-auto px-4">
        <Separator />
        <div className="flex flex-col items-center justify-between gap-4 py-6 pb-12 sm:flex-row sm:pb-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} StarterKit. Built with modern web technologies.
          </p>
          <nav className="flex w-full flex-wrap items-center justify-end gap-4">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
