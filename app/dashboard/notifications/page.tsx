import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Bell, CheckCheck, User, FileText, AlertCircle, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const notifications = [
  {
    id: 1,
    type: 'user',
    title: '새 사용자 가입',
    message: '정우성 님이 가입했습니다.',
    time: '5분 전',
    read: false,
    icon: User,
  },
  {
    id: 2,
    type: 'post',
    title: '게시글 승인 요청',
    message: '"TypeScript 5.x 팁 & 트릭" 게시글 검토가 필요합니다.',
    time: '1시간 전',
    read: false,
    icon: FileText,
  },
  {
    id: 3,
    type: 'alert',
    title: '시스템 경고',
    message: '서버 응답 시간이 평소보다 느립니다.',
    time: '3시간 전',
    read: true,
    icon: AlertCircle,
  },
  {
    id: 4,
    type: 'system',
    title: '설정 변경',
    message: '보안 설정이 업데이트되었습니다.',
    time: '1일 전',
    read: true,
    icon: Settings,
  },
]

export default function NotificationsPage() {
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="space-y-6">
      <PageHeader
        title="알림"
        description="최근 알림을 확인하세요."
        actions={
          <Button variant="outline" size="sm">
            <CheckCheck className="mr-1.5 size-4" />
            모두 읽음 처리
          </Button>
        }
      />

      {unreadCount > 0 && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Bell className="size-4" />
          읽지 않은 알림
          <Badge>{unreadCount}</Badge>
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          {notifications.map((notification, index) => {
            const Icon = notification.icon
            return (
              <div key={notification.id}>
                <div
                  className={cn(
                    'flex items-start gap-4 p-4 transition-colors hover:bg-muted/50',
                    !notification.read && 'bg-muted/30'
                  )}
                >
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Icon className="size-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">{notification.title}</p>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-muted-foreground">{notification.time}</span>
                        {!notification.read && (
                          <span className="size-2 rounded-full bg-primary" />
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                  </div>
                </div>
                {index < notifications.length - 1 && <Separator />}
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
