import Link from 'next/link'
import {
  Zap,
  Shield,
  Paintbrush,
  Layers,
  Code2,
  Package,
  ArrowRight,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PageContainer } from '@/components/layout/page-container'

const techStack = [
  'Next.js 16',
  'React 19',
  'TypeScript',
  'Tailwind CSS v4',
  'shadcn/ui',
  'Lucide Icons',
  'next-themes',
  'Sonner',
  'React Hook Form',
  'Zod',
]

const features = [
  {
    icon: Zap,
    title: '빠른 시작',
    description: '설치 즉시 사용 가능한 레이아웃과 컴포넌트로 개발을 바로 시작하세요.',
  },
  {
    icon: Paintbrush,
    title: '다크 모드',
    description: 'next-themes를 활용한 시스템 테마 연동 및 수동 전환을 지원합니다.',
  },
  {
    icon: Shield,
    title: '타입 안전성',
    description: 'TypeScript와 Zod 스키마로 런타임 오류를 사전에 방지합니다.',
  },
  {
    icon: Layers,
    title: '컴포넌트 계층',
    description: 'Providers → Layout → Common → UI 의 명확한 컴포넌트 계층 구조.',
  },
  {
    icon: Code2,
    title: '모던 스택',
    description: 'App Router, Server Components, Streaming 등 Next.js 최신 기능 활용.',
  },
  {
    icon: Package,
    title: '검증된 라이브러리',
    description: '바퀴를 재발명하지 않습니다. 각 역할에 최적화된 라이브러리를 사용합니다.',
  },
]

export default function HomePage() {
  return (
    <PageContainer className="py-16">
      {/* Hero 섹션 */}
      <section className="mx-auto max-w-3xl text-center">
        <Badge variant="secondary" className="mb-4">
          모던 웹 스타터킷
        </Badge>
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          빠르게 시작하는
          <br />
          <span className="text-primary">웹 개발 스타터킷</span>
        </h1>
        <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
          Next.js 16 · TypeScript · Tailwind CSS v4 · shadcn/ui로
          <br className="hidden sm:inline" />
          {' '}프로덕션 수준의 웹 앱을 빠르게 시작하세요.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/dashboard">
              대시보드 보기
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 size-4" />
              GitHub
            </a>
          </Button>
        </div>
      </section>

      <Separator className="my-16" />

      {/* 기술 스택 뱃지 섹션 */}
      <section className="text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          기술 스택
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-sm">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      <Separator className="my-16" />

      {/* Features 카드 그리드 */}
      <section>
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-3xl font-bold tracking-tight">주요 기능</h2>
          <p className="text-muted-foreground">스타터킷에 포함된 핵심 기능들을 확인하세요.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="border bg-card">
                <CardHeader className="pb-2">
                  <div className="mb-2 flex size-10 items-center justify-center rounded-md bg-primary/10">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator className="my-16" />

      {/* CTA 섹션 */}
      <section className="rounded-xl border bg-muted/50 px-6 py-12 text-center">
        <h2 className="mb-2 text-2xl font-bold tracking-tight">지금 바로 시작하세요</h2>
        <p className="mb-6 text-muted-foreground">
          대시보드에서 설치된 컴포넌트를 직접 확인해보세요.
        </p>
        <Button asChild size="lg">
          <Link href="/dashboard">
            컴포넌트 쇼케이스 보기
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </section>
    </PageContainer>
  )
}
