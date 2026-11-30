param(
  [string]$action = "shot",
  [int]$x = 0,
  [int]$y = 0,
  [string]$path = "C:\Users\ASUS\AppData\Local\Temp\opencode\pl.png",
  [string]$keys = ""
)

Add-Type -AssemblyName System.Windows.Forms, System.Drawing

Add-Type @"
using System;
using System.Runtime.InteropServices;
public class Win {
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int X, int Y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint dwFlags, uint dx, uint dy, uint dwData, IntPtr dwExtraInfo);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@

$proc = Get-Process ProjectLibre -ErrorAction SilentlyContinue | Select-Object -First 1
if ($proc) {
  [Win]::ShowWindow($proc.MainWindowHandle, 9) | Out-Null   # SW_RESTORE
  try { [Microsoft.VisualBasic.Interaction]::AppActivate($proc.Id) } catch {}
  [Win]::SetForegroundWindow($proc.MainWindowHandle) | Out-Null
  Start-Sleep -Milliseconds 900
}

switch ($action) {
  "shot" {
    $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
    $bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CopyFromScreen($b.Location, [System.Drawing.Point]::Empty, $b.Size)
    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose()
    Write-Output "saved $path $($b.Width)x$($b.Height)"
  }
  "click" {
    $sx = [int]($x * 1.25); $sy = [int]($y * 1.25)
    [Win]::SetCursorPos($sx, $sy) | Out-Null
    Start-Sleep -Milliseconds 250
    [Win]::mouse_event(0x0002, 0, 0, 0, [IntPtr]::Zero)
    Start-Sleep -Milliseconds 90
    [Win]::mouse_event(0x0004, 0, 0, 0, [IntPtr]::Zero)
    Start-Sleep -Milliseconds 500
    Write-Output "clicked $sx,$sy"
  }
  "keys" {
    [System.Windows.Forms.SendKeys]::SendWait($keys)
    Start-Sleep -Milliseconds 600
    Write-Output "sent keys"
  }
  "focus" { Write-Output "focused" }
}
