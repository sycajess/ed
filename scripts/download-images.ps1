$ErrorActionPreference = 'Continue'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'public\images'
$baseUrl = 'https://ekowdanielss.com/assets'

$files = @(
  'EK.JPG'
  'fire/main.jpg'
  'fire/fire1.jpg','fire/fire2.jpg','fire/fire3.jpg','fire/fire4.jpg','fire/fire5.jpg','fire/fire6.jpg','fire/fire7.jpg'
  'galamsey/main.jpg'
  'galamsey/galamsey1.jpg','galamsey/galamsey2.jpg','galamsey/galamsey3.jpg','galamsey/galamsey4.jpg','galamsey/galamsey5.jpg','galamsey/galamsey6.jpg','galamsey/galamsey7.jpg'
  'clock/main.jpg'
  'clock/clock1.jpg','clock/clock2.jpg','clock/clock3.jpg','clock/clock4.jpg','clock/clock5.jpg'
  'events/main.jpg'
  'events/events1.jpg','events/events2.jpg','events/events3.jpg'
  'tvet/main.jpg'
  'tvet/tvet1.jpg','tvet/tvet2.jpg','tvet/tvet3.jpg','tvet/tvet4.jpg'
  'grad/main.jpg'
  'grad/grad1.jpg','grad/grad2.jpg','grad/grad3.jpg','grad/grad4.jpg','grad/grad5.jpg','grad/grad6.jpg','grad/grad7.jpg'
  'family/family1.jpg','family/family2.jpg','family/family3.jpg'
  'conference/conference1.jpg','conference/conference2.jpg','conference/conference3.jpg','conference/conference4.jpg','conference/conference5.jpg'
)

function Get-OutputPath {
  param([string]$RelativePath)
  $name = [System.IO.Path]::GetFileName($RelativePath)
  if ($name -match '^EK\.JPG$') { return Join-Path $outDir 'EK.jpg' }
  return Join-Path $outDir ($RelativePath -replace '\.(jpg|jpeg|png)$', '.jpg')
}

function Save-CompressedImage {
  param(
    [byte[]]$Bytes,
    [string]$RelativePath
  )

  $maxWidth = if ($RelativePath -match 'EK\.JPG') { 1200 } else { 1600 }
  $jpegPath = Get-OutputPath $RelativePath
  $outFolder = Split-Path $jpegPath -Parent
  if (-not (Test-Path $outFolder)) {
    New-Item -ItemType Directory -Path $outFolder -Force | Out-Null
  }

  $ms = New-Object System.IO.MemoryStream(,$Bytes)
  $image = [System.Drawing.Image]::FromStream($ms)
  $ratio = $maxWidth / $image.Width
  if ($ratio -lt 1) {
    $newWidth = [int]$maxWidth
    $newHeight = [int]($image.Height * $ratio)
    $resized = New-Object System.Drawing.Bitmap $newWidth, $newHeight
    $graphics = [System.Drawing.Graphics]::FromImage($resized)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.DrawImage($image, 0, 0, $newWidth, $newHeight)
    $graphics.Dispose()
    $image.Dispose()
    $image = $resized
  }

  $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters 1
  $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, 78)
  $image.Save($jpegPath, $encoder, $encoderParams)
  $image.Dispose()
  $ms.Dispose()

  return $jpegPath
}

function Download-WithRetry {
  param(
    [string]$Url,
    [int]$MaxAttempts = 5
  )

  for ($attempt = 1; $attempt -le $MaxAttempts; $attempt++) {
    try {
      return (Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 120).Content
    } catch {
      if ($attempt -eq $MaxAttempts) { throw }
      Start-Sleep -Seconds (2 * $attempt)
    }
  }
}

$totalBefore = 0
$totalAfter = 0
$count = 0
$skipped = 0

foreach ($file in $files) {
  $outPath = Get-OutputPath $file
  if (Test-Path $outPath) {
    $skipped++
    continue
  }

  $url = "$baseUrl/$file"
  try {
    $bytes = Download-WithRetry -Url $url
    $totalBefore += $bytes.Length
    $saved = Save-CompressedImage -Bytes $bytes -RelativePath $file
    $totalAfter += (Get-Item $saved).Length
    $count++
    Write-Host "OK $file"
  } catch {
    Write-Warning "SKIP $file : $($_.Exception.Message)"
  }
}

Write-Host ""
Write-Host "Downloaded: $count | Skipped existing: $skipped | Total expected: $($files.Count)"
if ($count -gt 0) {
  Write-Host ("Compressed size this run: {0:N1} MB" -f ($totalAfter/1MB))
}
