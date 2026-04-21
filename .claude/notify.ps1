param(
    [string]$Type = "Notification"
)

[Console]::InputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$raw = [Console]::In.ReadToEnd()
$data = $raw | ConvertFrom-Json -ErrorAction SilentlyContinue

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$notify = New-Object System.Windows.Forms.NotifyIcon
$notify.Visible = $true

if ($Type -eq "Stop") {
    $notify.Icon = [System.Drawing.SystemIcons]::Information
    $notify.BalloonTipTitle = "Claude Code - 작업 완료"
    $notify.BalloonTipText = "Claude 작업이 완료되었습니다."
    $notify.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Info
    $notify.ShowBalloonTip(6000)
    [System.Media.SystemSounds]::Asterisk.Play()
    Start-Sleep -Seconds 6
} else {
    $msg = if ($data.message) { $data.message } else { "Claude가 입력을 기다립니다!" }
    $notify.Icon = [System.Drawing.SystemIcons]::Warning
    $notify.BalloonTipTitle = "Claude Code - 권한 요청"
    $notify.BalloonTipText = $msg
    $notify.BalloonTipIcon = [System.Windows.Forms.ToolTipIcon]::Warning
    $notify.ShowBalloonTip(10000)
    [System.Media.SystemSounds]::Exclamation.Play()
    Start-Sleep -Seconds 10
}

$notify.Dispose()
