import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { TrendingUp, TrendingDown, Users, Eye, MousePointerClick, Clock } from 'lucide-react'

const stats = [
  { label: '총 방문자', value: '24,512', change: '+12%', up: true, icon: Users },
  { label: '페이지뷰', value: '89,341', change: '+8%', up: true, icon: Eye },
  { label: '클릭률', value: '3.24%', change: '-0.3%', up: false, icon: MousePointerClick },
  { label: '평균 체류 시간', value: '2m 14s', change: '+5%', up: true, icon: Clock },
]

type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive'

const trafficSources: { source: string; percent: number; badge: BadgeVariant }[] = [
  { source: '검색 엔진', percent: 52, badge: 'default' },
  { source: '직접 방문', percent: 28, badge: 'secondary' },
  { source: '소셜 미디어', percent: 13, badge: 'outline' },
  { source: '기타', percent: 7, badge: 'outline' },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="애널리틱스"
        description="트래픽 및 사용자 행동 데이터를 확인하세요."
      />

      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className="mt-1 flex items-center gap-1 text-sm">
                  {stat.up ? (
                    <TrendingUp className="size-3 text-green-500" />
                  ) : (
                    <TrendingDown className="size-3 text-red-500" />
                  )}
                  <span className={stat.up ? 'text-green-500' : 'text-red-500'}>
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">지난 달 대비</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 트래픽 소스 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">트래픽 소스</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {trafficSources.map((row) => (
            <div key={row.source} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Badge variant={row.badge}>
                    {row.source}
                  </Badge>
                </div>
                <span className="text-muted-foreground">{row.percent}%</span>
              </div>
              <Progress value={row.percent} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
