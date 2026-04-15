import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="설정"
        description="계정 및 앱 설정을 관리합니다."
      />

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">프로필</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
          <TabsTrigger value="security">보안</TabsTrigger>
        </TabsList>

        {/* 프로필 탭 */}
        <TabsContent value="profile" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">기본 정보</CardTitle>
              <CardDescription>프로필 정보를 수정합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">이름</Label>
                  <Input id="firstName" placeholder="홍" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">성</Label>
                  <Input id="lastName" placeholder="길동" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input id="email" type="email" placeholder="example@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">소개</Label>
                <Textarea id="bio" placeholder="간단한 소개를 입력하세요" rows={3} />
              </div>
              <div className="flex justify-end">
                <Button>변경사항 저장</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 알림 탭 */}
        <TabsContent value="notifications" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">알림 설정</CardTitle>
              <CardDescription>알림 수신 방법을 설정합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'email-notif', label: '이메일 알림', desc: '새 활동 시 이메일을 받습니다', defaultChecked: true },
                { id: 'push-notif', label: '푸시 알림', desc: '브라우저 푸시 알림을 받습니다', defaultChecked: false },
                { id: 'marketing', label: '마케팅 수신', desc: '새 기능 및 업데이트 소식을 받습니다', defaultChecked: true },
              ].map((item, i, arr) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch id={item.id} defaultChecked={item.defaultChecked} />
                  </div>
                  {i < arr.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 보안 탭 */}
        <TabsContent value="security" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">비밀번호 변경</CardTitle>
              <CardDescription>정기적으로 비밀번호를 변경하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-pw">현재 비밀번호</Label>
                <Input id="current-pw" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-pw">새 비밀번호</Label>
                <Input id="new-pw" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-pw">새 비밀번호 확인</Label>
                <Input id="confirm-pw" type="password" />
              </div>
              <div className="flex justify-end">
                <Button>비밀번호 변경</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
