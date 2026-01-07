# setup-pc.ps1
# Installs developer tools and logs output to setup-log.txt
# Require winget to be installed and available in PATH

$logFile = "setup-log.txt"
Start-Transcript -Path $logFile -Append

$packages = @(
    "Git.Git",
    "Microsoft.VisualStudioCode",
    "Docker.DockerDesktop",
    "Google.Chrome",
    "Postman.Postman",
    "Nodejs.Nodejs",
    "Python.Python.3",
    "7zip.7zip"
)

foreach ($pkg in $packages) {
    Write-Host "Installing $pkg..."
    winget install --id=$pkg --silent --accept-package-agreements --accept-source-agreements
}

Write-Host "✅ All packages installed!"

Stop-Transcript