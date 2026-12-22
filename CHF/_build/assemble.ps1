$ErrorActionPreference = "Stop"
$root = "C:\Users\USER\Desktop\CHF"
$utf8 = New-Object System.Text.UTF8Encoding($false)

$index = [IO.File]::ReadAllText("$root\index.html", $utf8)
$mainStart = $index.IndexOf('<main id="main">')
$mainEnd = $index.IndexOf('</main>')
if ($mainStart -lt 0 -or $mainEnd -lt 0) { throw "Could not find main in index.html" }

$prefix = $index.Substring(0, $mainStart)
$suffix = $index.Substring($mainEnd + '</main>'.Length)
$dash = [char]0x2014

function Set-First($text, $needle, $replacement) {
  $i = $text.IndexOf($needle)
  if ($i -lt 0) { throw "Pattern not found: $needle" }
  return $text.Substring(0, $i) + $replacement + $text.Substring($i + $needle.Length)
}

$pages = @(
  @{ file = 'about.html';        nav = 'about.html';        label = 'About';        num = '01'; title = "About CHF $dash A heart for people";            desc = "Learn who Charming Hearts Foundation is, why it exists, and how CESI grew from its social welfare work with women, children and communities."; og = "A foundation for families. An institute for futures." },
  @{ file = 'programmes.html';   nav = 'programmes.html';   label = 'Programmes';   num = '02'; title = "Programmes $dash Care in action";                 desc = "Explore the four programme areas of Charming Hearts Foundation: social welfare, women's empowerment, child development and community services."; og = "Four connected pillars, one shared purpose." },
  @{ file = 'cesi.html';         nav = 'cesi.html';         label = 'Charming Education &amp; Skills Institute'; num = '03'; title = "CESI $dash Skills that open doors";               desc = "Charming Education and Skills Institute offers beginner-friendly IT, digital, office, web and work-readiness courses, internships and skill development."; og = "Practical courses, patient teaching and supervised internships." },
  @{ file = 'gallery.html';      nav = 'gallery.html';      label = 'Gallery';      num = '04'; title = "Gallery $dash Moments that matter";               desc = "Photographs from Charming Hearts Foundation programmes, learning days and community moments with CESI."; og = "A quiet record of the people and patience behind the work." },
  @{ file = 'get-involved.html'; nav = 'get-involved.html'; label = 'Get involved'; num = '05'; title = "Get involved $dash Give, volunteer, partner";      desc = "Support Charming Hearts Foundation and CESI by giving, volunteering, offering materials or partnering on community and learning programmes."; og = "One hour, one skill, one contribution." },
  @{ file = 'contact.html';      nav = 'contact.html';      label = 'Contact';      num = '06'; title = "Contact $dash Say hello";                         desc = "Send an enquiry to Charming Hearts Foundation or CESI about family support, courses, internships, giving or any general question."; og = "A real person will reply. No pressure, just a conversation." }
)

foreach ($p in $pages) {
  $body = ([IO.File]::ReadAllText("$root\_build\$($p.file)", $utf8)).TrimEnd()

  $pagePrefix = $prefix
  # Desktop primary nav: first occurrence only (the footer is outside this prefix)
  $desktopNeedle = '<a href="' + $p.nav + '">' + $p.label + '</a>'
  $desktopReplacement = '<a href="' + $p.nav + '" aria-current="page">' + $p.label + '</a>'
  $pagePrefix = Set-First $pagePrefix $desktopNeedle $desktopReplacement

  # Mobile nav
  $mobileNeedle = '<a href="' + $p.nav + '"><span>' + $p.num + '</span>' + $p.label + '</a>'
  $mobileReplacement = '<a href="' + $p.nav + '" aria-current="page"><span>' + $p.num + '</span>' + $p.label + '</a>'
  $pagePrefix = Set-First $pagePrefix $mobileNeedle $mobileReplacement

  $page = $pagePrefix + $body + $suffix

  $page = $page -replace '<title>.*?</title>', ('<title>' + $p.title + '</title>')
  $page = $page -replace 'name="description" content="[^"]*"', ('name="description" content="' + $p.desc + '"')
  $page = $page -replace 'property="og:title" content="[^"]*"', ('property="og:title" content="' + $p.title + '"')
  $page = $page -replace 'property="og:description" content="[^"]*"', ('property="og:description" content="' + $p.og + '"')

  [IO.File]::WriteAllText("$root\$($p.file)", $page, $utf8)
  Write-Host "Built $($p.file)"
}
