import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { AlertCircle, Info, Plus, MoreHorizontal, Trash2, Edit } from 'lucide-react'

// 테이블 예시 데이터
const tableData = [
  { id: 1, name: '김철수', email: 'kim@example.com', role: '관리자', status: 'active' },
  { id: 2, name: '이영희', email: 'lee@example.com', role: '편집자', status: 'active' },
  { id: 3, name: '박민준', email: 'park@example.com', role: '뷰어', status: 'inactive' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="컴포넌트 쇼케이스"
        description="shadcn/ui 기반으로 설치된 컴포넌트 예시 모음입니다."
        actions={
          <Button size="sm">
            <Plus className="mr-1.5 size-4" />
            새로 만들기
          </Button>
        }
      />

      {/* ── Tabs ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Tabs</h2>
        <Tabs defaultValue="buttons">
          <TabsList>
            <TabsTrigger value="buttons">버튼</TabsTrigger>
            <TabsTrigger value="badges">뱃지</TabsTrigger>
            <TabsTrigger value="avatars">아바타</TabsTrigger>
          </TabsList>

          {/* 버튼 탭 */}
          <TabsContent value="buttons" className="mt-4 space-y-4">
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Variants</p>
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm text-muted-foreground">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="lg">Large</Button>
                <Button size="default">Default</Button>
                <Button size="sm">Small</Button>
                <Button size="icon" aria-label="추가"><Plus className="size-4" /></Button>
              </div>
            </div>
          </TabsContent>

          {/* 뱃지 탭 */}
          <TabsContent value="badges" className="mt-4">
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </TabsContent>

          {/* 아바타 탭 */}
          <TabsContent value="avatars" className="mt-4">
            <div className="flex flex-wrap items-center gap-3">
              <Avatar className="size-16">
                <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>KS</AvatarFallback>
              </Avatar>
              <Avatar className="size-8">
                <AvatarFallback className="text-xs">LY</AvatarFallback>
              </Avatar>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      {/* ── 폼 컴포넌트 ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">폼 컴포넌트</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">기본 입력</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input id="name" placeholder="이름을 입력하세요" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input id="email" type="email" placeholder="email@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">소개</Label>
                <Textarea id="bio" placeholder="간단한 소개를 입력하세요" rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">토글 컴포넌트</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">이용약관에 동의합니다</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="marketing" defaultChecked />
                <Label htmlFor="marketing">마케팅 수신에 동의합니다</Label>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <Label htmlFor="notifications">알림 활성화</Label>
                <Switch id="notifications" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="darkmode">다크 모드</Label>
                <Switch id="darkmode" />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* ── Alert ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Alert</h2>
        <div className="space-y-3">
          <Alert>
            <Info className="size-4" />
            <AlertTitle>안내</AlertTitle>
            <AlertDescription>
              이것은 기본 알림 메시지입니다. 일반적인 정보를 전달할 때 사용하세요.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>오류 발생</AlertTitle>
            <AlertDescription>
              요청을 처리하는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <Separator />

      {/* ── Progress ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Progress</h2>
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>스토리지 사용량</span>
              <span className="text-muted-foreground">60%</span>
            </div>
            <Progress value={60} />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>업로드 진행</span>
              <span className="text-muted-foreground">85%</span>
            </div>
            <Progress value={85} />
          </div>
        </div>
      </section>

      <Separator />

      {/* ── 테이블 + DropdownMenu ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Table + DropdownMenu</h2>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell className="text-muted-foreground">{row.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{row.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={row.status === 'active' ? 'default' : 'secondary'}>
                      {row.status === 'active' ? '활성' : '비활성'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>작업</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Edit className="mr-2 size-4" />
                          편집
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 size-4" />
                          삭제
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>

      <Separator />

      {/* ── Accordion ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Accordion</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>스타터킷에는 무엇이 포함되어 있나요?</AccordionTrigger>
            <AccordionContent>
              Next.js 16 App Router 기반의 레이아웃, 다크모드, 25개 이상의 shadcn/ui 컴포넌트,
              폼 유효성 검사(react-hook-form + zod), 토스트 알림(sonner) 등이 포함되어 있습니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>커스터마이징은 어떻게 하나요?</AccordionTrigger>
            <AccordionContent>
              globals.css의 CSS 변수를 수정하여 색상 테마를 변경하고, components/layout의
              파일들을 편집하여 레이아웃을 조정할 수 있습니다.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>프로덕션에서 사용할 수 있나요?</AccordionTrigger>
            <AccordionContent>
              네. 모든 라이브러리는 프로덕션에서 검증된 안정 버전을 사용합니다.
              Vercel 또는 Docker를 통해 바로 배포 가능합니다.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Separator />

      {/* ── Skeleton / Tooltip ── */}
      <section>
        <h2 className="mb-4 text-lg font-semibold">Skeleton + Tooltip</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Skeleton */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">로딩 스켈레톤</CardTitle>
              <CardDescription>콘텐츠 로딩 중 표시되는 플레이스홀더</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-3">
                <Skeleton className="size-10 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </CardContent>
          </Card>

          {/* Tooltip */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tooltip</CardTitle>
              <CardDescription>호버 시 추가 정보를 표시</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-3">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">기본 툴팁</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>추가 정보입니다</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Info className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>아이콘 버튼 툴팁</p>
                </TooltipContent>
              </Tooltip>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
