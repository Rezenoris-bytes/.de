# ---------------------------------------------------------------------------
# Fetches the real Laser Experts assets from the current website
# (https://www.laserxprts.com) and the self-hosted web fonts, and stores
# them under /assets with predictable kebab-case names.
#
# Run from the /website folder:
#   powershell -ExecutionPolicy Bypass -File tools\fetch-assets.ps1
#
# After running: optimise images (WebP/AVIF, max. 1920 px wide) and
# update width/height attributes in the HTML to the real dimensions.
# ---------------------------------------------------------------------------

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$src  = "https://www.laserxprts.com/images/"

# source path on laserxprts.com  =>  target path in this project
$map = [ordered]@{
  "laser_expert_logo.png"                   = "assets/logos/laser-experts-logo.png"
  "laser-expert-circle.png"                 = "assets/logos/laser-experts-logo-footer.png"
  "laser_expert_logo.ico"                   = "assets/logos/favicon.ico"

  "amada-hero/amada-cutting-head-sparks.jpg" = "assets/images/hero-laser-cutting-head.jpg"
  "amada-hero/amada-fo-3015-retrofit.jpg"    = "assets/images/case-amada-fo-3015-retrofit.jpg"
  "amada-hero/amada-quattro-team.jpg"        = "assets/images/case-amada-quattro-team.jpg"
  "amada-hero/amada-quattro-full-team.jpg"   = "assets/images/case-amada-quattro-full-team.jpg"
  "amada-hero/amada-quattro-engineer.jpg"    = "assets/images/case-amada-quattro-engineer.jpg"

  "2017 home.jpg"                           = "assets/images/company-service-engineer.jpg"
  "2017 home2.jpg"                          = "assets/images/company-workshop.jpg"
  "innovation future smart about us.jpg"    = "assets/images/company-about.jpg"

  "fiberlaser.webp"                         = "assets/images/service-fiber-laser-source.webp"
  "fiber-upgrade.webp"                      = "assets/images/service-fiber-laser-upgrade.webp"
  "co2fiber.webp"                           = "assets/images/service-co2-fiber.webp"
  "periodic-img.webp"                       = "assets/images/service-maintenance.webp"
  "consultation.webp"                       = "assets/images/service-pre-purchase.webp"
  "branded-laser.png"                       = "assets/images/service-field.png"
  "remanufacturing.webp"                    = "assets/images/service-remanufacturing.webp"
  "turbo-img.webp"                          = "assets/images/service-turbo-blower.webp"
  "fanuc-img.webp"                          = "assets/images/service-fanuc-vacuum-pump.webp"
  "oem-img.webp"                            = "assets/images/service-mirror-analysis.webp"
  "adaptive-1.webp"                         = "assets/images/service-adaptive-optics.webp"
  "laser-expert-ipg.png"                    = "assets/images/source-ipg.png"
  "laser-expert-max.png"                    = "assets/images/source-max.png"
  "laser-expert-raycus.png"                 = "assets/images/source-raycus.png"
}

# Gallery (real project photographs) — kept 1:1, renamed to kebab-case
$gallery = "ls1.jpeg ls2.jpeg ls3.jpg ls4.jpg ls5.jpeg ls6.webp ls7.jpeg ls8.jpg ls9.jpg " +
           "r1.jpeg r2.jpeg r3.jpeg r4.jpeg r5.jpeg r6.jpeg r7.jpeg r8.jpeg r9.jpg r10.jpg re1.jpg " +
           "gal1.jpg gal2.JPG gal3.jpg gal4.jpeg gal5.jpeg gal6.jpeg gal7.jpeg gal8.jpeg gal9.jpeg gal10.jpeg " +
           "gal11.jpeg gal12.jpeg gal13.jpeg gal14.jpeg gal15.jpeg gal16.jpeg off1.webp off2.jpeg off3.jpeg"
foreach ($g in $gallery.Split(" ", [StringSplitOptions]::RemoveEmptyEntries)) {
  $map["gallery/$g"] = "assets/images/gallery/" + ($g.ToLower() -replace '\.jpeg$', '.jpg')
}

$fonts = [ordered]@{
  "https://cdn.jsdelivr.net/npm/@fontsource-variable/archivo@5.1.0/files/archivo-latin-wght-normal.woff2" = "assets/fonts/archivo-latin-wght-normal.woff2"
  "https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.1.0/files/inter-latin-wght-normal.woff2"     = "assets/fonts/inter-latin-wght-normal.woff2"
  "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-mono@5.1.0/files/ibm-plex-mono-latin-500-normal.woff2" = "assets/fonts/ibm-plex-mono-latin-500-normal.woff2"
}

function Get-File($url, $target) {
  $dest = Join-Path $root $target
  New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
  try {
    Invoke-WebRequest -UseBasicParsing -UserAgent "Mozilla/5.0" -Uri $url -OutFile $dest
    "{0,10:N0}  {1}" -f (Get-Item $dest).Length, $target
  } catch {
    "    FAILED  $target  <=  $url"
  }
}

foreach ($entry in $map.GetEnumerator()) {
  Get-File ($src + [uri]::EscapeUriString($entry.Key)) $entry.Value
}
foreach ($entry in $fonts.GetEnumerator()) {
  Get-File $entry.Key $entry.Value
}
