# backup.ps1
# This script backs up a folder by compressing it into a timestamped ZIP file.

$source = "C:\Path\To\Source"
$destination = "C:\Path\To\Backup"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$zipName = "backup-$timestamp.zip"
$zipPath = Join-Path $destination $zipName

Compress-Archive -Path $source -DestinationPath $zipPath

Write-Host "Backup completed: $zipPath"
