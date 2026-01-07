# user-report.ps1
# This script exports local user and group information to CSV files.

$users = Get-LocalUser | Select-Object Name, Enabled, LastLogon
$groups = Get-LocalGroup | Select-Object Name, Description

$users | Export-Csv -Path "local-users.csv" -NoTypeInformation
$groups | Export-Csv -Path "local-groups.csv" -NoTypeInformation

Write-Host "User and group reports generated."