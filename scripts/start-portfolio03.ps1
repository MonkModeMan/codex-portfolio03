$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$port = 4182
$hostName = "127.0.0.1"
$nodePath = "C:\nvm4w\nodejs\node.exe"
$logDir = Join-Path $projectRoot "logs"
$stdoutLog = Join-Path $logDir "portfolio03-node.out.log"
$stderrLog = Join-Path $logDir "portfolio03-node.err.log"

New-Item -ItemType Directory -Force -Path $logDir | Out-Null

$listener = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
  Where-Object { $_.State -eq "Listen" } |
  Select-Object -First 1

if ($listener) {
  Add-Content -Path $stdoutLog -Value "$(Get-Date -Format s) Already listening on http://${hostName}:$port/"
  exit 0
}

if (-not (Test-Path $nodePath)) {
  $nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
  if (-not $nodeCommand) {
    Add-Content -Path $stderrLog -Value "$(Get-Date -Format s) node.exe was not found."
    exit 1
  }
  $nodePath = $nodeCommand.Source
}

$command = 'cmd.exe /c cd /d "{0}" && "{1}" server.mjs >> "{2}" 2>> "{3}"' -f $projectRoot, $nodePath, $stdoutLog, $stderrLog
$shell = New-Object -ComObject WScript.Shell
$null = $shell.Run($command, 0, $false)

Add-Content -Path $stdoutLog -Value "$(Get-Date -Format s) Started portfolio03 at http://${hostName}:$port/"
