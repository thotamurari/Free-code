#requires -Version 5.1
<#
.SYNOPSIS
    Installs the Windows version of FocusCode from the repository.

.DESCRIPTION
    Copies the Windows files to the install directory, joins the split
    focuscode.zip.part* files, extracts focuscode.exe, verifies its SHA-256,
    and adds the install directory to the user PATH.

.PARAMETER InstallDir
    Destination directory. Defaults to $env:FOCUSCODE_HOME,
    or %LOCALAPPDATA%\FocusCode if that variable is not set.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\install-windows.ps1

.EXAMPLE
    .\install-windows.ps1 -InstallDir "D:\FocusCode"
#>
param(
    [string]$InstallDir = $env:FOCUSCODE_HOME
)

$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($InstallDir)) {
    $InstallDir = Join-Path $env:LOCALAPPDATA 'FocusCode'
}

$SourceDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ExpectedSha256 = '5947d48fa5da2e5a43f3144c02945224b0b32a81d340ce172265bd6195b14af4'

Write-Host "Installing FocusCode for Windows..."
Write-Host "  Source: $SourceDir"
Write-Host "  Target: $InstallDir"

if (-not (Test-Path -LiteralPath $SourceDir)) {
    throw "Source directory not found: $SourceDir"
}

New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null

# Copy the small Windows files and launchers.
foreach ($name in @('wslsh.exe', 'focuscode.cmd', 'focuscode.brand', 'focuscode.version')) {
    $src = Join-Path $SourceDir $name
    if (Test-Path -LiteralPath $src) {
        Copy-Item -LiteralPath $src -Destination (Join-Path $InstallDir $name) -Force
    }
}

# Join the split ZIP parts, extract, and remove the temporary archive.
$parts = Get-ChildItem -LiteralPath $SourceDir -Filter 'focuscode.zip.part*' |
    Sort-Object Name
if ($parts.Count -eq 0) {
    throw "focuscode.zip.part* files were not found in $SourceDir"
}

$zipPath = Join-Path $InstallDir 'focuscode.zip'
$outStream = [System.IO.File]::Open($zipPath, [System.IO.FileMode]::Create)
try {
    foreach ($part in $parts) {
        $inStream = [System.IO.File]::OpenRead($part.FullName)
        try {
            $inStream.CopyTo($outStream)
        }
        finally {
            $inStream.Close()
        }
    }
}
finally {
    $outStream.Close()
}

$exePath = Join-Path $InstallDir 'focuscode.exe'
try {
    Expand-Archive -LiteralPath $zipPath -DestinationPath $InstallDir -Force
}
finally {
    Remove-Item -LiteralPath $zipPath -Force -ErrorAction SilentlyContinue
}

if (-not (Test-Path -LiteralPath $exePath)) {
    throw "Extraction completed but focuscode.exe was not found at $exePath"
}

# Verify the extracted executable.
$actualSha256 = (Get-FileHash -Algorithm SHA256 -LiteralPath $exePath).Hash.ToLowerInvariant()
if ($actualSha256 -ne $ExpectedSha256) {
    throw "SHA-256 verification failed. Expected $ExpectedSha256, got $actualSha256"
}

# Remove the downloaded-file zone marker if present.
try {
    Unblock-File -LiteralPath $exePath -ErrorAction SilentlyContinue
    Unblock-File -LiteralPath (Join-Path $InstallDir 'wslsh.exe') -ErrorAction SilentlyContinue
}
catch {
}

# Add the install directory to the user PATH if it is not already there.
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
$pathEntries = @()
if (-not [string]::IsNullOrWhiteSpace($userPath)) {
    $pathEntries = $userPath -split ';'
}
$normalizedInstall = $InstallDir.TrimEnd('\')
$alreadyInPath = $false
foreach ($entry in $pathEntries) {
    if ($entry.TrimEnd('\') -ieq $normalizedInstall) {
        $alreadyInPath = $true
        break
    }
}
if (-not $alreadyInPath) {
    $newUserPath = if ([string]::IsNullOrWhiteSpace($userPath)) {
        $InstallDir
    }
    else {
        "$userPath;$InstallDir"
    }
    [Environment]::SetEnvironmentVariable('Path', $newUserPath, 'User')
    $env:Path = "$InstallDir;$env:Path"
    Write-Host "Added to user PATH: $InstallDir"
}
else {
    $env:Path = "$InstallDir;$env:Path"
}

Write-Host ""
Write-Host "FocusCode for Windows installed successfully."
Write-Host "  Executable: $exePath"
Write-Host "  Launcher:   $(Join-Path $InstallDir 'focuscode.cmd')"
Write-Host ""
Write-Host "Open a NEW terminal and run:"
Write-Host "  focuscode --version"
Write-Host "  focuscode"
Write-Host ""
Write-Host "Or run it right now:"
Write-Host "  & `"$(Join-Path $InstallDir 'focuscode.cmd')`" --version"
