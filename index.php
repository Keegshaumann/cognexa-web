<?php
// ─────────────────────────────────────────────────────────────
// Cognexa — AI Business Solutions
// Single-file Hostinger drop-in: index.php
// ─────────────────────────────────────────────────────────────

$flash = null;
$flash_type = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $form = $_POST['form'] ?? '';
    $name = trim($_POST['name'] ?? '');
    $email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
    $phone = trim($_POST['phone'] ?? '');
    $business = trim($_POST['business'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name && $email && $phone) {
        $to = 'info@cognexa.co.za';
        $subject = $form === 'booking'
            ? 'New booking request — ' . $name
            : 'New contact — ' . $name;
        $body = "Name: $name\nEmail: $email\nPhone: $phone\nBusiness: $business\nMessage: $message\n";
        $headers = "From: no-reply@cognexa.co.za\r\nReply-To: $email\r\n";
        @mail($to, $subject, $body, $headers);
        $flash = "Signal received. We'll be in touch within 24 hours.";
        $flash_type = 'ok';
    } else {
        $flash = "Please fill name, email, and phone.";
        $flash_type = 'err';
    }
}

$site_url = 'https://cognexa.co.za/';
$og_image = $site_url . 'assets/logo-full.png';
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">

<!-- ─── SEO: Primary ─────────────────────────────────────── -->
<title>Cognexa | 24/7 AI Voice Receptionist &amp; Chatbots for South African Business</title>
<meta name="description" content="Cognexa builds 24/7 AI voice receptionists and WhatsApp chatbots that answer every call, qualify leads and book appointments straight to your calendar.">
<meta name="keywords" content="AI voice receptionist, AI receptionist South Africa, 24/7 call answering, AI chatbot, WhatsApp chatbot, AI appointment booking, lead qualification, AI business solutions, virtual receptionist South Africa, Cognexa">
<meta name="author" content="Cognexa">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="theme-color" content="#02091A">
<meta name="format-detection" content="telephone=yes">
<link rel="canonical" href="<?= $site_url ?>">

<!-- ─── SEO: Open Graph ─────────────────────────────────── -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="Cognexa">
<meta property="og:title" content="Cognexa — 24/7 AI Voice Receptionist for Your Business">
<meta property="og:description" content="AI that answers calls, qualifies leads and books appointments while you sleep. Built for South African businesses. 30-day money-back guarantee.">
<meta property="og:url" content="<?= $site_url ?>">
<meta property="og:image" content="<?= $og_image ?>">
<meta property="og:image:alt" content="Cognexa — AI Business Solutions">
<meta property="og:locale" content="en_ZA">

<!-- ─── SEO: Twitter / X ────────────────────────────────── -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Cognexa — 24/7 AI Voice Receptionist">
<meta name="twitter:description" content="AI that answers every call, qualifies every lead, books every appointment. South Africa's AI business solutions.">
<meta name="twitter:image" content="<?= $og_image ?>">

<!-- ─── SEO: Geo ────────────────────────────────────────── -->
<meta name="geo.region" content="ZA">
<meta name="geo.placename" content="South Africa">

<!-- ─── SEO: JSON-LD Organization + LocalBusiness ──────── -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "<?= $site_url ?>#organization",
      "name": "Cognexa",
      "url": "<?= $site_url ?>",
      "logo": "<?= $og_image ?>",
      "description": "Cognexa is an AI Business Solutions partner providing 24/7 AI voice receptionists, chatbots, lead qualification and appointment-booking automation for businesses in South Africa.",
      "email": "info@cognexa.co.za",
      "telephone": "+27662412155",
      "areaServed": "ZA",
      "foundingDate": "2024",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+27662412155",
        "contactType": "customer service",
        "email": "info@cognexa.co.za",
        "availableLanguage": ["English"]
      }
    },
    {
      "@type": "ProfessionalService",
      "@id": "<?= $site_url ?>#service",
      "name": "Cognexa AI Voice Receptionist",
      "image": "<?= $og_image ?>",
      "url": "<?= $site_url ?>",
      "telephone": "+27662412155",
      "priceRange": "$$",
      "address": {"@type": "PostalAddress", "addressCountry": "ZA"},
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "4"
      }
    },
    {
      "@type": "WebSite",
      "url": "<?= $site_url ?>",
      "name": "Cognexa",
      "publisher": {"@id": "<?= $site_url ?>#organization"},
      "inLanguage": "en-ZA"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {"@type":"Question","name":"What is Cognexa?","acceptedAnswer":{"@type":"Answer","text":"Cognexa is an AI Business Solutions partner that builds and deploys 24/7 AI voice receptionists and chatbots so businesses never miss a call, lead or appointment."}},
        {"@type":"Question","name":"How does the AI receptionist work?","acceptedAnswer":{"@type":"Answer","text":"You choose whether the Cognexa AI answers every call or only the ones you miss. It gathers leads, qualifies them and books appointments automatically into your calendar or CRM."}},
        {"@type":"Question","name":"Can I customize my AI's responses?","acceptedAnswer":{"@type":"Answer","text":"Yes. We tailor the AI's scripts, tone and behaviour to match your brand and business needs."}},
        {"@type":"Question","name":"Is there a free trial?","acceptedAnswer":{"@type":"Answer","text":"There is no free trial, but Cognexa offers a 30-day money-back guarantee."}},
        {"@type":"Question","name":"What plans do you have?","acceptedAnswer":{"@type":"Answer","text":"Cognexa offers Starter, Growth, Premium and Enterprise plans, designed for businesses from a one-person operation to a full corporate structure."}},
        {"@type":"Question","name":"How secure is my data with Cognexa?","acceptedAnswer":{"@type":"Answer","text":"Cognexa uses advanced encryption and complies with data-protection laws to keep your and your clients' information safe."}}
      ]
    },
    {
      "@type": "Review",
      "itemReviewed": {"@id": "<?= $site_url ?>#service"},
      "reviewRating": {"@type":"Rating","ratingValue":5,"bestRating":5},
      "author": {"@type":"Person","name":"Stiaan van der Merwe"},
      "reviewBody": "This AI receptionist changed our lives. No more missed calls and appointments booked directly to my Google calendar."
    }
  ]
}
</script>

<!-- ─── Fonts ───────────────────────────────────────────── -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,300;1,9..144,500&family=JetBrains+Mono:wght@300;400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="assets/logo-full.png">
<link rel="apple-touch-icon" href="assets/logo-full.png">

<style>
/* ─── Reset & Tokens (Brand Palette) ─────────────────────── */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#02091A;
  --bg-2:#06122B;
  --bg-3:#0A1A3A;
  --ink:#E8EEF7;
  --ink-dim:#7B8FB1;
  --ink-faint:#243651;
  --line:rgba(232,238,247,.07);
  --line-strong:rgba(232,238,247,.16);

  /* Cognexa brand */
  --brand-core:#1C357E;     /* Core Blue */
  --brand-deep:#063A6D;     /* Foundation */
  --brand-tech:#16588B;     /* Tech Blue */
  --accent:#4989C0;         /* Accent Blue */
  --accent-soft:#548EC8;    /* Light Accent */
  --accent-glow:#7AB8F0;    /* Brighter glow */

  --grad: radial-gradient(1100px 600px at 80% -10%, rgba(73,137,192,.18), transparent 60%),
          radial-gradient(900px 500px at -10% 110%, rgba(28,53,126,.22), transparent 55%),
          radial-gradient(700px 400px at 50% 50%, rgba(6,58,109,.12), transparent 70%);
  --serif:'Fraunces',Georgia,serif;
  --serif-alt:'Instrument Serif',Georgia,serif;
  --mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;
  --edge: clamp(20px, 4vw, 56px);
}
html,body{background:var(--bg);color:var(--ink);font-family:var(--mono);font-weight:400;font-size:15px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:hidden}
body{background-image:var(--grad);background-attachment:fixed}
a{color:inherit;text-decoration:none}
img,svg{display:block;max-width:100%}
button,input,textarea{font:inherit;color:inherit}
::selection{background:var(--accent);color:#02091A}

/* ─── Blueprint grid background ──────────────────────────── */
body::before{
  content:'';position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.18;
  background-image:
    linear-gradient(rgba(73,137,192,.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(73,137,192,.08) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse at 50% 30%, #000 30%, transparent 80%);
}
/* ─── Subtle scanline + grain ────────────────────────────── */
body::after{
  content:'';position:fixed;inset:0;pointer-events:none;z-index:2;opacity:.4;
  background:repeating-linear-gradient(to bottom,transparent 0,transparent 3px,rgba(0,0,0,.06) 3px,rgba(0,0,0,.06) 4px);
}

/* ─── Layout ─────────────────────────────────────────────── */
.wrap{max-width:1440px;margin:0 auto;padding:0 var(--edge);position:relative;z-index:5}
section{padding:clamp(80px,12vh,180px) 0;position:relative;z-index:5}
.eyebrow{font-family:var(--mono);font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--ink-dim);display:inline-flex;align-items:center;gap:10px}
.eyebrow::before{content:'';width:6px;height:6px;background:var(--accent);border-radius:50%;box-shadow:0 0 14px var(--accent-glow);animation:pulse 2.2s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}

/* ─── Floating ambient orbs ──────────────────────────────── */
.ambient{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
.ambient i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.5;mix-blend-mode:screen;animation:float 22s ease-in-out infinite}
.ambient i:nth-child(1){width:520px;height:520px;background:#1C357E;top:-10%;left:-5%;animation-delay:0s}
.ambient i:nth-child(2){width:420px;height:420px;background:#16588B;top:30%;right:-8%;animation-delay:-7s}
.ambient i:nth-child(3){width:360px;height:360px;background:#4989C0;bottom:-10%;left:30%;animation-delay:-14s}
@keyframes float{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(40px,-30px) scale(1.05)}66%{transform:translate(-30px,40px) scale(.95)}}

/* ─── Nav ────────────────────────────────────────────────── */
.nav{position:fixed;top:0;left:0;right:0;z-index:50;backdrop-filter:blur(20px) saturate(160%);background:rgba(2,9,26,.55);border-bottom:1px solid var(--line)}
.nav-inner{max-width:1440px;margin:0 auto;padding:14px var(--edge);display:flex;align-items:center;justify-content:space-between;gap:24px}
.brand{display:flex;align-items:center;gap:10px}
.brand img{height:36px;width:auto}
.nav-links{display:flex;gap:28px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-dim)}
.nav-links a{transition:color .2s;position:relative}
.nav-links a:hover{color:var(--accent)}
.nav-cta{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border:1px solid var(--accent);color:var(--accent);font-size:11px;letter-spacing:.18em;text-transform:uppercase;border-radius:999px;transition:all .25s;background:rgba(73,137,192,.05)}
.nav-cta:hover{background:var(--accent);color:#02091A;box-shadow:0 0 30px rgba(73,137,192,.5)}
@media (max-width:820px){.nav-links{display:none}}

/* ─── Buttons ────────────────────────────────────────────── */
.btn{display:inline-flex;align-items:center;gap:10px;padding:16px 28px;border-radius:999px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;transition:transform .25s cubic-bezier(.2,.8,.2,1),background .25s,color .25s,box-shadow .25s;cursor:pointer;border:1px solid transparent;will-change:transform;font-family:var(--mono);font-weight:500}
.btn-primary{background:linear-gradient(135deg,var(--accent),var(--brand-tech));color:#fff;box-shadow:0 0 0 rgba(73,137,192,0)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 40px -8px var(--accent),0 0 60px -10px var(--accent-glow)}
.btn-ghost{border-color:var(--line-strong);color:var(--ink);background:rgba(255,255,255,.02)}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent);background:rgba(73,137,192,.08)}
.btn .arrow{transition:transform .25s}
.btn:hover .arrow{transform:translateX(4px)}

/* ─── Hero ───────────────────────────────────────────────── */
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding-top:120px;position:relative}
.hero-grid{display:grid;grid-template-columns:1fr;gap:64px;align-items:end}
@media (min-width:980px){.hero-grid{grid-template-columns:1.3fr 1fr;gap:80px}}
.hero-kicker{display:flex;align-items:center;gap:16px;margin-bottom:40px;flex-wrap:wrap}
.hero-kicker .tick{font-family:var(--mono);font-size:11px;color:var(--ink-dim);letter-spacing:.16em}
.hero h1{font-family:var(--serif);font-weight:300;font-size:clamp(48px,9vw,148px);line-height:.92;letter-spacing:-.035em;color:var(--ink)}
.hero h1 em{font-family:var(--serif-alt);font-style:italic;font-weight:400;background:linear-gradient(120deg,var(--accent-glow),var(--accent),var(--brand-tech));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:var(--accent)}
.hero h1 .slash{color:var(--ink-faint);font-weight:300;font-style:normal;-webkit-text-fill-color:var(--ink-faint)}
.hero-sub{margin-top:40px;max-width:520px;font-size:15px;color:var(--ink-dim);line-height:1.7}
.hero-sub strong{color:var(--ink);font-weight:400}
.hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:40px}

/* ─── Hero call panel ────────────────────────────────────── */
.orb{position:relative;border:1px solid var(--line-strong);border-radius:24px;padding:28px;background:linear-gradient(180deg,rgba(73,137,192,.05),rgba(2,9,26,.5));overflow:hidden;backdrop-filter:blur(8px)}
.orb::before{content:'';position:absolute;inset:-1px;border-radius:24px;padding:1px;background:linear-gradient(135deg,rgba(73,137,192,.55),transparent 40%,transparent 60%,rgba(28,53,126,.45));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.orb::after{content:'';position:absolute;width:200%;height:200%;top:-50%;left:-50%;background:conic-gradient(from 0deg,transparent 0deg,rgba(73,137,192,.08) 90deg,transparent 180deg);animation:spin 18s linear infinite;pointer-events:none}
@keyframes spin{to{transform:rotate(360deg)}}
.orb > *{position:relative;z-index:2}
.orb-head{display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:11px;color:var(--ink-dim);letter-spacing:.12em;text-transform:uppercase;margin-bottom:18px}
.orb-dot{display:inline-flex;align-items:center;gap:8px;color:var(--accent)}
.orb-dot::before{content:'';width:8px;height:8px;background:var(--accent);border-radius:50%;box-shadow:0 0 12px var(--accent-glow);animation:pulse 1.6s infinite}
.wave{width:100%;height:150px}
.orb-caption{margin-top:16px;font-family:var(--serif-alt);font-style:italic;font-size:22px;line-height:1.4;color:var(--ink);letter-spacing:-.01em}
.orb-caption .hl{color:var(--accent-glow)}
.orb-caption span.meta{color:var(--ink-dim);font-family:var(--mono);font-size:11px;font-style:normal;letter-spacing:.12em;text-transform:uppercase;display:block;margin-top:10px}
.orb-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:20px;padding-top:20px;border-top:1px solid var(--line)}
.orb-stats div{font-family:var(--mono);font-size:11px;color:var(--ink-dim);letter-spacing:.1em}
.orb-stats b{display:block;font-family:var(--serif);font-weight:500;font-size:24px;color:var(--ink);letter-spacing:-.01em;margin-bottom:4px}

/* ─── Ticker ─────────────────────────────────────────────── */
.ticker{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:22px 0;overflow:hidden;white-space:nowrap;margin-top:80px;background:rgba(2,9,26,.4)}
.ticker-track{display:inline-flex;gap:60px;animation:scroll 42s linear infinite;font-family:var(--serif-alt);font-style:italic;font-size:26px;color:var(--ink-dim);letter-spacing:-.01em}
.ticker-track span{display:inline-flex;align-items:center;gap:60px}
.ticker-track span::after{content:'◆';color:var(--accent);font-size:9px}
@keyframes scroll{to{transform:translateX(-50%)}}

/* ─── Section heads ──────────────────────────────────────── */
.shead{display:grid;grid-template-columns:1fr;gap:20px;margin-bottom:64px;align-items:end}
@media (min-width:900px){.shead{grid-template-columns:1fr 1fr}}
.shead h2{font-family:var(--serif);font-weight:300;font-size:clamp(38px,5.4vw,72px);line-height:1;letter-spacing:-.03em}
.shead h2 em{font-family:var(--serif-alt);font-style:italic;background:linear-gradient(120deg,var(--accent-glow),var(--accent));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.shead p{color:var(--ink-dim);max-width:420px;line-height:1.7}

/* ─── Services ───────────────────────────────────────────── */
#services{border-top:1px solid var(--line)}
.svc-grid{display:grid;grid-template-columns:1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:20px;overflow:hidden}
@media (min-width:760px){.svc-grid{grid-template-columns:1fr 1fr}}
.svc{padding:40px;background:rgba(2,9,26,.6);display:flex;flex-direction:column;gap:20px;position:relative;transition:background .3s;min-height:340px}
.svc:hover{background:rgba(10,26,58,.8)}
.svc-num{font-family:var(--mono);font-size:11px;color:var(--accent);letter-spacing:.16em}
.svc h3{font-family:var(--serif);font-weight:400;font-size:32px;line-height:1.1;letter-spacing:-.02em}
.svc h3 em{font-family:var(--serif-alt);font-style:italic;color:var(--accent-glow)}
.svc p{color:var(--ink-dim);line-height:1.7;flex:1}
.svc-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.svc-tags span{font-size:10px;padding:5px 10px;border:1px solid var(--line-strong);border-radius:999px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-dim);background:rgba(73,137,192,.04)}
.svc-icon{position:absolute;top:36px;right:36px;width:36px;height:36px;opacity:.85}

/* ─── Manifesto ──────────────────────────────────────────── */
#manifesto{text-align:center;padding:clamp(100px,18vh,220px) 0;border-top:1px solid var(--line);position:relative}
.manifesto h2{font-family:var(--serif);font-weight:300;font-size:clamp(42px,7.5vw,110px);line-height:.98;letter-spacing:-.035em;max-width:1100px;margin:0 auto}
.manifesto h2 em{font-family:var(--serif-alt);font-style:italic;background:linear-gradient(120deg,var(--accent-glow),var(--accent));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.manifesto h2 .dim{color:var(--ink-faint)}
.manifesto-sub{margin-top:48px;display:inline-flex;align-items:center;gap:20px;flex-wrap:wrap;justify-content:center;color:var(--ink-dim);font-family:var(--mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase}
.manifesto-sub b{color:var(--accent);font-weight:400}

/* ─── Features strip ─────────────────────────────────────── */
.feat{display:grid;grid-template-columns:1fr;gap:48px;border-top:1px solid var(--line);padding-top:64px;margin-top:80px}
@media (min-width:760px){.feat{grid-template-columns:repeat(3,1fr)}}
.feat-item{display:flex;flex-direction:column;gap:12px;text-align:left}
.feat-item h4{font-family:var(--serif);font-weight:400;font-size:24px;letter-spacing:-.01em}
.feat-item h4 em{font-family:var(--serif-alt);font-style:italic;color:var(--accent-glow)}
.feat-item p{color:var(--ink-dim);line-height:1.7;font-size:14px}
.feat-item .glyph{width:48px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line-strong);border-radius:14px;margin-bottom:12px;background:rgba(73,137,192,.05);box-shadow:inset 0 0 20px rgba(73,137,192,.08)}

/* ─── Testimonials ──────────────────────────────────────── */
#voices{border-top:1px solid var(--line)}
.voices-grid{display:grid;grid-template-columns:1fr;gap:20px}
@media (min-width:760px){.voices-grid{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1100px){.voices-grid{grid-template-columns:repeat(4,1fr)}}
.voice{border:1px solid var(--line);border-radius:18px;padding:28px;display:flex;flex-direction:column;gap:20px;background:linear-gradient(180deg,rgba(73,137,192,.04),transparent);transition:transform .3s,border-color .3s,box-shadow .3s;min-height:320px}
.voice:hover{transform:translateY(-4px);border-color:var(--accent);box-shadow:0 20px 60px -20px rgba(73,137,192,.4)}
.voice .stars{color:var(--accent);font-size:14px;letter-spacing:3px}
.voice blockquote{font-family:var(--serif);font-weight:300;font-size:17px;line-height:1.5;letter-spacing:-.01em;color:var(--ink);flex:1}
.voice blockquote em{font-family:var(--serif-alt);font-style:italic;color:var(--accent-glow)}
.voice cite{font-style:normal;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-dim);border-top:1px solid var(--line);padding-top:16px}
.voice cite b{display:block;font-family:var(--serif);font-weight:500;font-size:14px;color:var(--ink);text-transform:none;letter-spacing:-.01em;margin-bottom:3px}

/* ─── Pricing ────────────────────────────────────────────── */
#plans{border-top:1px solid var(--line)}
.tier-grid{display:grid;grid-template-columns:1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:20px;overflow:hidden}
@media (min-width:760px){.tier-grid{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1100px){.tier-grid{grid-template-columns:repeat(4,1fr)}}
.tier{background:rgba(2,9,26,.6);padding:36px 28px;display:flex;flex-direction:column;gap:20px;transition:background .3s}
.tier:hover{background:rgba(10,26,58,.8)}
.tier.hot{background:linear-gradient(180deg,rgba(73,137,192,.12),rgba(2,9,26,.6) 60%);position:relative}
.tier.hot::before{content:'';position:absolute;inset:0;border-radius:0;background:linear-gradient(180deg,var(--accent),transparent 30%);opacity:.5;height:2px}
.tier.hot:hover{background:linear-gradient(180deg,rgba(73,137,192,.18),rgba(10,26,58,.8) 60%)}
.tier-tag{font-family:var(--mono);font-size:10px;letter-spacing:.2em;color:var(--ink-dim);text-transform:uppercase;display:flex;justify-content:space-between;align-items:center}
.tier-tag b{color:var(--accent);font-weight:400}
.tier h3{font-family:var(--serif);font-weight:400;font-size:28px;letter-spacing:-.02em}
.tier h3 em{font-family:var(--serif-alt);font-style:italic}
.tier .price{font-family:var(--serif);font-size:18px;color:var(--ink-dim);letter-spacing:-.01em}
.tier ul{list-style:none;display:flex;flex-direction:column;gap:12px;font-size:13px;color:var(--ink-dim);flex:1}
.tier li{display:flex;gap:10px;align-items:flex-start;line-height:1.5}
.tier li::before{content:'';width:5px;height:5px;background:var(--accent);border-radius:50%;margin-top:8px;flex:none;box-shadow:0 0 8px var(--accent-glow)}

/* ─── FAQ (alignment fixed) ──────────────────────────────── */
#faq{border-top:1px solid var(--line)}
.qa{border-top:1px solid var(--line)}
.qa:last-of-type{border-bottom:1px solid var(--line)}
.qa summary{list-style:none;cursor:pointer;padding:28px 0;display:flex;justify-content:space-between;align-items:center;gap:24px;transition:color .2s}
.qa summary::-webkit-details-marker{display:none}
.qa summary:hover{color:var(--accent)}
.qa .q{font-family:var(--serif);font-weight:400;font-size:clamp(20px,2.4vw,28px);letter-spacing:-.01em;flex:1;text-align:left}
.qa .q em{font-family:var(--serif-alt);font-style:italic;color:var(--accent-glow)}
.qa .plus{width:32px;height:32px;border:1px solid var(--line-strong);border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:14px;color:var(--ink-dim);transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .2s,color .2s,background .2s;flex:none}
.qa[open] .plus{transform:rotate(45deg);color:var(--accent);border-color:var(--accent);background:rgba(73,137,192,.1)}
.qa-body{padding:0 0 28px 0;color:var(--ink-dim);max-width:720px;line-height:1.7}

/* ─── Contact / Booking ─────────────────────────────────── */
#contact{border-top:1px solid var(--line);background:linear-gradient(180deg,transparent,rgba(73,137,192,.04))}
.contact-grid{display:grid;grid-template-columns:1fr;gap:56px}
@media (min-width:960px){.contact-grid{grid-template-columns:1fr 1fr;gap:80px}}
.contact-copy h2{font-family:var(--serif);font-weight:300;font-size:clamp(38px,5.5vw,80px);line-height:1;letter-spacing:-.03em}
.contact-copy h2 em{font-family:var(--serif-alt);font-style:italic;background:linear-gradient(120deg,var(--accent-glow),var(--accent));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.contact-copy p{color:var(--ink-dim);margin-top:24px;max-width:440px;line-height:1.7}
.contact-meta{margin-top:44px;display:flex;flex-direction:column;gap:18px;font-family:var(--mono);font-size:12px;letter-spacing:.1em}
.contact-meta a,.contact-meta div{display:flex;align-items:center;gap:14px;color:var(--ink);transition:color .2s}
.contact-meta a:hover{color:var(--accent)}
.contact-meta .lbl{color:var(--ink-dim);font-size:10px;letter-spacing:.22em;text-transform:uppercase;min-width:70px}
form.book{display:flex;flex-direction:column;gap:18px;padding:36px;border:1px solid var(--line-strong);border-radius:20px;background:rgba(2,9,26,.5);backdrop-filter:blur(10px);position:relative}
form.book::before{content:'';position:absolute;inset:-1px;border-radius:20px;padding:1px;background:linear-gradient(135deg,rgba(73,137,192,.5),transparent 50%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
form.book .fhead{font-family:var(--serif);font-weight:400;font-size:26px;letter-spacing:-.01em;margin-bottom:4px;position:relative}
form.book .fhead em{font-family:var(--serif-alt);font-style:italic;color:var(--accent-glow)}
form.book label{font-family:var(--mono);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-dim);display:flex;flex-direction:column;gap:8px;position:relative}
form.book input,form.book textarea{background:transparent;border:none;border-bottom:1px solid var(--line-strong);padding:10px 0;font-family:var(--mono);font-size:14px;color:var(--ink);transition:border-color .2s;letter-spacing:.01em}
form.book input:focus,form.book textarea:focus{outline:none;border-color:var(--accent)}
form.book textarea{resize:vertical;min-height:80px}
form.book button{margin-top:12px;align-self:flex-start}
.flash{padding:14px 18px;border-radius:12px;font-family:var(--mono);font-size:12px;letter-spacing:.08em;margin-bottom:6px;position:relative}
.flash.ok{background:rgba(73,137,192,.1);border:1px solid rgba(73,137,192,.4);color:var(--accent-glow)}
.flash.err{background:rgba(255,120,120,.08);border:1px solid rgba(255,120,120,.3);color:#ff9e9e}

/* ─── Footer ─────────────────────────────────────────────── */
footer{border-top:1px solid var(--line);padding:80px 0 40px;position:relative}
.foot-logo{margin-bottom:60px;display:flex;justify-content:center}
.foot-logo img{height:80px;width:auto;opacity:.95;filter:brightness(1.4) saturate(1.2)}
@media (min-width:760px){.foot-logo img{height:120px}}
.foot{display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between;align-items:flex-start;border-top:1px solid var(--line);padding-top:48px}
.foot-cols{display:flex;gap:56px;flex-wrap:wrap;font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase}
.foot-col{display:flex;flex-direction:column;gap:10px}
.foot-col b{color:var(--ink-dim);font-weight:400;margin-bottom:6px;font-size:10px;letter-spacing:.22em}
.foot-col a{color:var(--ink);transition:color .2s}
.foot-col a:hover{color:var(--accent)}
.foot-tag{font-family:var(--serif-alt);font-style:italic;font-size:18px;color:var(--ink-dim);max-width:300px;line-height:1.4}
.foot-bar{margin-top:48px;padding-top:24px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:10px;color:var(--ink-dim);letter-spacing:.16em;text-transform:uppercase;flex-wrap:wrap;gap:16px}
.foot-bar b{color:var(--accent);font-weight:400}

/* ─── Reveals ────────────────────────────────────────────── */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
.reveal.in{opacity:1;transform:none}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:0s !important;transition:none !important}
  .reveal{opacity:1;transform:none}
}
</style>
</head>
<body>

<!-- Ambient orbs -->
<div class="ambient" aria-hidden="true"><i></i><i></i><i></i></div>

<!-- Nav -->
<nav class="nav">
  <div class="nav-inner">
    <a href="#" class="brand" aria-label="Cognexa home">
      <img src="assets/logo-full.png" alt="Cognexa — AI Business Solutions">
    </a>
    <div class="nav-links">
      <a href="#services">Services</a>
      <a href="#voices">Clients</a>
      <a href="#plans">Plans</a>
      <a href="#faq">FAQ</a>
    </div>
    <a href="#contact" class="nav-cta">Book a call →</a>
  </div>
</nav>

<!-- Hero -->
<section class="hero">
  <div class="wrap">
    <div class="hero-kicker reveal">
      <span class="eyebrow">AI Business Solutions · EST. 2024</span>
      <span class="tick">[ZA · +27]</span>
    </div>
    <div class="hero-grid">
      <div>
        <h1 class="reveal">
          Automating <em>conversations.</em><br>
          Accelerating <span class="slash">/</span> <em>growth.</em>
        </h1>
        <p class="hero-sub reveal">
          Cognexa builds <strong>24/7 AI voice receptionists</strong> and chatbots that answer every ring, qualify every lead, and drop bookings straight into your calendar. <strong>No sick days. No missed calls. No lost revenue.</strong>
        </p>
        <div class="hero-actions reveal">
          <a href="#contact" class="btn btn-primary">Book a call <span class="arrow">→</span></a>
          <a href="#services" class="btn btn-ghost">See what it does</a>
        </div>
      </div>

      <!-- Live call panel -->
      <div class="orb reveal">
        <div class="orb-head">
          <span class="orb-dot">LIVE · Incoming call</span>
          <span>00:24</span>
        </div>
        <svg class="wave" viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="wg" x1="0" x2="1">
              <stop offset="0" stop-color="#4989C0" stop-opacity=".25"/>
              <stop offset=".5" stop-color="#7AB8F0"/>
              <stop offset="1" stop-color="#1C357E" stop-opacity=".35"/>
            </linearGradient>
          </defs>
          <g id="bars"></g>
        </svg>
        <div class="orb-caption">
          "Hi, I'd like to book a consultation for <span class="hl">next Tuesday</span> around 2pm."
          <span class="meta">— Transcribing · Confidence 98%</span>
        </div>
        <div class="orb-stats">
          <div><b>24/7</b>Always on</div>
          <div><b>0.8s</b>Response</div>
          <div><b>98%</b>Accuracy</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Ticker -->
  <div class="ticker" aria-hidden="true">
    <div class="ticker-track">
      <span>Never miss a call</span>
      <span>Book while you sleep</span>
      <span>Qualify every lead</span>
      <span>Zero human error</span>
      <span>Zero burnout</span>
      <span>Scale without hiring</span>
      <span>Never miss a call</span>
      <span>Book while you sleep</span>
      <span>Qualify every lead</span>
      <span>Zero human error</span>
      <span>Zero burnout</span>
      <span>Scale without hiring</span>
    </div>
  </div>
</section>

<!-- Services -->
<section id="services">
  <div class="wrap">
    <div class="shead reveal">
      <h2>Our main<br><em>services.</em></h2>
      <p>Voice, text, and every channel in between. We deploy, tune, and babysit the AI so you keep your hands on the business.</p>
    </div>
    <div class="svc-grid">
      <div class="svc reveal">
        <div class="svc-num">01 / Voice</div>
        <svg class="svc-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 4v10M20 20a6 6 0 006-6V10a6 6 0 10-12 0v4a6 6 0 006 6zM8 20a12 12 0 0024 0M20 32v6M14 36h12" stroke="#7AB8F0" stroke-width="1.5" stroke-linecap="round"/></svg>
        <h3>AI Voice <em>Agents</em></h3>
        <p>A round-the-clock receptionist that picks up when you can't, talks like a human, qualifies the lead, and drops the booking into Google Calendar or your CRM. Handles overflow or every call — you pick.</p>
        <div class="svc-tags">
          <span>Calls</span><span>Bookings</span><span>CRM sync</span><span>Calendar</span>
        </div>
      </div>
      <div class="svc reveal">
        <div class="svc-num">02 / Chat</div>
        <svg class="svc-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 12a4 4 0 014-4h20a4 4 0 014 4v14a4 4 0 01-4 4H16l-8 6v-6a4 4 0 01-2-4V12zM14 18h12M14 22h8" stroke="#7AB8F0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>Chat <em>Bots</em></h3>
        <p>Deploy an AI chatbot onto your WhatsApp number, your existing website, or a fresh site we build for you. Answers FAQs, captures leads, escalates humans when it matters.</p>
        <div class="svc-tags">
          <span>WhatsApp</span><span>Web widget</span><span>Custom build</span>
        </div>
      </div>
      <div class="svc reveal">
        <div class="svc-num">03 / Growth</div>
        <svg class="svc-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 28l8-8 6 6 14-14M26 12h8v8" stroke="#7AB8F0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>Lead <em>qualification</em></h3>
        <p>Your AI asks the right questions, scores the fit, and only routes hot prospects to you. Your time stops leaking to tyre-kickers.</p>
        <div class="svc-tags">
          <span>Scripted</span><span>Custom scoring</span><span>Routing rules</span>
        </div>
      </div>
      <div class="svc reveal">
        <div class="svc-num">04 / Booking</div>
        <svg class="svc-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="6" y="10" width="28" height="24" rx="2" stroke="#7AB8F0" stroke-width="1.5"/><path d="M6 18h28M14 6v8M26 6v8M14 26l4 4 8-8" stroke="#7AB8F0" stroke-width="1.5" stroke-linecap="round"/></svg>
        <h3>Appointment <em>booking</em></h3>
        <p>Never lose a client to a competitor just because you couldn't pick up. The AI confirms availability and locks the slot on the spot.</p>
        <div class="svc-tags">
          <span>Google Cal</span><span>Outlook</span><span>SMS reminders</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Manifesto -->
<section id="manifesto">
  <div class="wrap manifesto">
    <h2 class="reveal">
      AI that works <em>while you don't.</em><br>
      <span class="dim">Because you </span>shouldn't<span class="dim"> be<br>the one picking up at 2am.</span>
    </h2>
    <div class="manifesto-sub reveal">
      <span>No sick days</span><b>·</b>
      <span>No leave requests</span><b>·</b>
      <span>No bad moods</span><b>·</b>
      <span>No mistakes</span>
    </div>

    <div class="feat">
      <div class="feat-item reveal">
        <div class="glyph"><svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="#7AB8F0" stroke-width="1.4"/><path d="M11 6v5l3 2" stroke="#7AB8F0" stroke-width="1.4" stroke-linecap="round"/></svg></div>
        <h4>Always <em>on.</em></h4>
        <p>Midnight, public holiday, load-shedding — the AI answers. Your clients never hit voicemail again.</p>
      </div>
      <div class="feat-item reveal">
        <div class="glyph"><svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 18V8a2 2 0 012-2h10a2 2 0 012 2v10l-4-3H6a2 2 0 01-2-2z" stroke="#7AB8F0" stroke-width="1.4"/></svg></div>
        <h4>Effortless <em>leads.</em></h4>
        <p>Cognexa connects you with the right clients and frees your team to focus on growth, not gatekeeping.</p>
      </div>
      <div class="feat-item reveal">
        <div class="glyph"><svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M3 11l5 5L19 5" stroke="#7AB8F0" stroke-width="1.4" stroke-linecap="round"/></svg></div>
        <h4>Bookings <em>locked.</em></h4>
        <p>A competitor doesn't get them because you were in a meeting. The slot is taken the moment it's asked for.</p>
      </div>
    </div>
  </div>
</section>

<!-- Testimonials -->
<section id="voices">
  <div class="wrap">
    <div class="shead reveal">
      <h2>What they're<br><em>saying.</em></h2>
      <p>Real operators across South Africa, sleeping better, booking more, hiring less.</p>
    </div>
    <div class="voices-grid">
      <div class="voice reveal">
        <div class="stars">★★★★★</div>
        <blockquote>"This AI receptionist <em>changed our lives.</em> No more missed calls and appointments booked directly to my Google calendar. Amazing work and well worth the price."</blockquote>
        <cite><b>Stiaan van der Merwe</b>Pretoria West</cite>
      </div>
      <div class="voice reveal">
        <div class="stars">★★★★★</div>
        <blockquote>"Since we've been using Cognexa, our business is <em>booming.</em> Calls and messages always answered. Lead qualification saves us loads of time and money every week. 11/10."</blockquote>
        <cite><b>Charlize Botha</b>Potchefstroom</cite>
      </div>
      <div class="voice reveal">
        <div class="stars">★★★★★</div>
        <blockquote>"We truly are blessed. Blessed to be living in a time where you can pay less than minimum wage and have someone work for you <em>24/7.</em> Now I can visit my home more and travel with family."</blockquote>
        <cite><b>Jabu Nkosi</b>Sandton</cite>
      </div>
      <div class="voice reveal">
        <div class="stars">★★★★★</div>
        <blockquote>"We LOVE having someone answer our calls for us. Clients call in and book their photo shoots with <em>no issues</em> — also helps that we hate answering phones, lol."</blockquote>
        <cite><b>Jonathan &amp; Victoria</b>Cape Town</cite>
      </div>
    </div>
  </div>
</section>

<!-- Pricing -->
<section id="pricing">
  <div class="wrap">
    <div class="shead reveal">
      <h2>Plans that<br><em>scale with you.</em></h2>
      <p>From one-person operations to corporate call centres.</p>
    </div>
    <div class="tier-grid">
      <div class="tier reveal">
        <div class="tier-tag"><span>01 / Starter</span><b>Solo</b></div>
        <h3>Starter</h3>
        <div class="price">Built for the one-man band.</div>
        <ul>
          <li>AI voice receptionist</li>
          <li>Basic call answering</li>
          <li>Google Calendar booking</li>
          <li>Email summary of every call</li>
        </ul>
        <a href="#contact" class="btn btn-ghost">Enquire →</a>
      </div>
      <div class="tier hot reveal">
        <div class="tier-tag"><span>02 / Growth</span><b>Popular</b></div>
        <h3>Growth</h3>
        <div class="price">For teams hitting the ceiling.</div>
        <ul>
          <li>Everything in Starter</li>
          <li>Lead qualification scripts</li>
          <li>CRM integration</li>
          <li>WhatsApp chatbot add-on</li>
        </ul>
        <a href="#contact" class="btn btn-primary">Start here →</a>
      </div>
      <div class="tier reveal">
        <div class="tier-tag"><span>03 / Premium</span><b>Scale</b></div>
        <h3>Premium</h3>
        <div class="price">When every minute costs money.</div>
        <ul>
          <li>Everything in Growth</li>
          <li>Multi-line routing</li>
          <li>Custom voice &amp; tone tuning</li>
          <li>Priority support</li>
        </ul>
        <a href="#contact" class="btn btn-ghost">Enquire →</a>
      </div>
      <div class="tier reveal">
        <div class="tier-tag"><span>04 / Enterprise</span><b>Custom</b></div>
        <h3>Enterprise</h3>
        <div class="price">Corporate structures, bespoke builds.</div>
        <ul>
          <li>Unlimited lines &amp; agents</li>
          <li>Full system integrations</li>
          <li>Dedicated success manager</li>
          <li>SLA + advanced reporting</li>
        </ul>
        <a href="#contact" class="btn btn-ghost">Talk to us →</a>
      </div>
    </div>
  </div>
</section>

<!-- FAQ -->
<section id="faq">
  <div class="wrap">
    <div class="shead reveal">
      <h2>Frequently<br><em>asked.</em></h2>
      <p>Still got questions? Get us on info@cognexa.co.za — a human answers, then the AI takes over.</p>
    </div>
    <details class="qa reveal"><summary><span class="q">What <em>is</em> Cognexa?</span><span class="plus">+</span></summary>
      <div class="qa-body">Cognexa is an AI Business Solutions partner. We deploy AI voice receptionists and chatbots that handle your front-of-house so your team can focus on higher-value work.</div>
    </details>
    <details class="qa reveal"><summary><span class="q">How does the AI receptionist <em>work?</em></span><span class="plus">+</span></summary>
      <div class="qa-body">You choose whether the AI answers every call, or only the ones you miss. It gathers leads, qualifies them, and books appointments automatically — directly into your calendar or CRM.</div>
    </details>
    <details class="qa reveal"><summary><span class="q">Can I <em>customize</em> my AI's responses?</span><span class="plus">+</span></summary>
      <div class="qa-body">Yes. Tell our team how you want it to sound. We tailor the AI's scripts to match your brand's tone, industry, and specific business needs.</div>
    </details>
    <details class="qa reveal"><summary><span class="q">Is there a <em>free trial?</em></span><span class="plus">+</span></summary>
      <div class="qa-body">No free trial — but we offer a 30-day money-back guarantee. If it's not paying for itself, you walk.</div>
    </details>
    <details class="qa reveal"><summary><span class="q">What <em>packages</em> do you have?</span><span class="plus">+</span></summary>
      <div class="qa-body">Starter, Growth, Premium, and Enterprise — designed to fit businesses from a one-man operation to a corporate structure.</div>
    </details>
    <details class="qa reveal"><summary><span class="q">How <em>secure</em> is my data?</span><span class="plus">+</span></summary>
      <div class="qa-body">We use advanced encryption and comply with data protection laws to keep your and your clients' information safe.</div>
    </details>
  </div>
</section>

<!-- Contact -->
<section id="contact">
  <div class="wrap">
    <div class="contact-grid">
      <div class="contact-copy reveal">
        <h2>Book a <em>call.</em><br>We'll answer <em>every</em> one.</h2>
        <p>Leave your details. A real human gets back to you within 24 hours to scope your AI build. Then the AI takes over the rest of your calls, forever.</p>
        <div class="contact-meta">
          <a href="mailto:info@cognexa.co.za"><span class="lbl">Email</span>info@cognexa.co.za</a>
          <a href="tel:+27662412155"><span class="lbl">Phone</span>+27 66 241 2155</a>
          <div><span class="lbl">Hours</span>24 / 7 · always on</div>
        </div>
      </div>

      <form class="book reveal" method="POST" action="#contact">
        <div class="fhead">Tell us about <em>you.</em></div>
        <?php if ($flash): ?>
          <div class="flash <?= htmlspecialchars($flash_type) ?>"><?= htmlspecialchars($flash) ?></div>
        <?php endif; ?>
        <input type="hidden" name="form" value="booking">
        <label>Full name*
          <input type="text" name="name" required autocomplete="name">
        </label>
        <label>Phone*
          <input type="tel" name="phone" required autocomplete="tel">
        </label>
        <label>Email*
          <input type="email" name="email" required autocomplete="email">
        </label>
        <label>Business name
          <input type="text" name="business" autocomplete="organization">
        </label>
        <label>What do you need the AI to do?
          <textarea name="message" rows="3" placeholder="e.g. answer after-hours calls and book into Google Calendar"></textarea>
        </label>
        <button class="btn btn-primary" type="submit">Send signal <span class="arrow">→</span></button>
      </form>
    </div>
  </div>
</section>

<!-- Footer -->
<footer>
  <div class="wrap">
    <div class="foot-logo reveal">
      <img src="assets/logo-wordmark.png" alt="Cognexa">
    </div>
    <div class="foot">
      <div class="foot-tag">AI that answers<br>while you don't.</div>
      <div class="foot-cols">
        <div class="foot-col">
          <b>Contact</b>
          <a href="mailto:info@cognexa.co.za">info@cognexa.co.za</a>
          <a href="tel:+27662412155">+27 66 241 2155</a>
        </div>
        <div class="foot-col">
          <b>Explore</b>
          <a href="#services">Services</a>
          <a href="#pricing">Plans</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Book a call</a>
        </div>
        <div class="foot-col">
          <b>Legal</b>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <div>© <?= date('Y') ?> Cognexa · All rights reserved</div>
      <div><b>Made in South Africa</b> · Answering the world</div>
    </div>
  </div>
</footer>

<script>
// ─── Waveform ─────────────────────────────────────────────
(function(){
  const g = document.getElementById('bars');
  if(!g) return;
  const N = 64, W = 400, H = 150;
  const bars = [];
  for(let i=0;i<N;i++){
    const x = (i/N)*W + 2;
    const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
    r.setAttribute('x', x);
    r.setAttribute('y', H/2);
    r.setAttribute('width', W/N - 3);
    r.setAttribute('height', 4);
    r.setAttribute('rx', 2);
    r.setAttribute('fill','url(#wg)');
    g.appendChild(r);
    bars.push(r);
  }
  let t = 0;
  function tick(){
    t += 0.12;
    for(let i=0;i<N;i++){
      const n = Math.sin(t + i*.35) * Math.sin(t*.6 + i*.12);
      const env = Math.sin((i/N)*Math.PI);
      const h = Math.abs(n) * 80 * env + 4;
      bars[i].setAttribute('height', h);
      bars[i].setAttribute('y', (H-h)/2);
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

// ─── Reveal on scroll ────────────────────────────────────
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },{threshold:.12, rootMargin:'0px 0px -40px 0px'});
  els.forEach((el,i)=>{ el.style.transitionDelay = (i%6)*40 + 'ms'; io.observe(el); });
})();

// ─── Smooth anchor ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});
</script>
</body>
</html>
