import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Plus, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react'

const posts = [
  { id: 1, title: 'Next.js 16 새로운 기능 소개', author: '김철수', status: 'published', views: 1240, date: '2024-12-01' },
  { id: 2, title: 'Tailwind CSS v4 마이그레이션 가이드', author: '이영희', status: 'published', views: 870, date: '2024-12-05' },
  { id: 3, title: 'React 19 주요 변경사항', author: '박민준', status: 'draft', views: 0, date: '2024-12-10' },
  { id: 4, title: 'shadcn/ui 컴포넌트 커스터마이징', author: '최지아', status: 'published', views: 2100, date: '2024-12-12' },
  { id: 5, title: 'TypeScript 5.x 팁 & 트릭', author: '정우성', status: 'draft', views: 0, date: '2024-12-15' },
]

const statusVariant = {
  published: 'default',
  draft: 'secondary',
} as const

export default function PostsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="게시글 관리"
        description="작성된 게시글을 관리합니다."
        actions={
          <Button size="sm">
            <Plus className="mr-1.5 size-4" />
            새 게시글
          </Button>
        }
      />

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>제목</TableHead>
              <TableHead>작성자</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>조회수</TableHead>
              <TableHead>작성일</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((post) => (
              <TableRow key={post.id}>
                <TableCell className="font-medium max-w-xs truncate">{post.title}</TableCell>
                <TableCell className="text-muted-foreground text-sm">{post.author}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[post.status as keyof typeof statusVariant]}>
                    {post.status === 'published' ? '게시됨' : '초안'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="size-3" />
                    {post.views.toLocaleString()}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{post.date}</TableCell>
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
                        <Edit className="mr-2 size-4" />편집
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 size-4" />삭제
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
