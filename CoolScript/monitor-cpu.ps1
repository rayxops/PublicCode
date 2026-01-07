# monitor-cpu.ps1
# This script logs CPU usage every minute for 10 minutes.

$logFile = "cpu-log.txt"

for ($i = 0; $i -lt 10; $i++) {
    $cpu = Get-Counter '\Processor(_Total)\% Processor Time'
    $usage = $cpu.CounterSamples[0].CookedValue
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    "$timestamp - CPU Usage: {0:N2}%" -f $usage | Out-File -Append $logFile
    Start-Sleep -Seconds 60
}

Write-Host "CPU monitoring completed. Log saved to $logFile"