const EmailTemplateBuilder = {
  defaults: {
    studentName: 'Dear Student,',
    daysLeft: 'Only 2 Days Left',
    deadlineDate: '26th July 2026',
    deadlineTime: '11:59 PM',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeGp8z-QaeDX5fZNsqCBSy3Gyq50hfcL3GJEodgq0lXAS10Ng/viewform?usp=header',
    coord1Name: 'Divish Jain',
    coord1Email: 'divish.24bcg10059@vitbhopal.ac.in',
    coord1Phone: '+91 94141 25301',
    coord2Name: 'Kritika Maurya',
    coord2Email: 'kritika.24bce10437@vitbhopal.ac.in',
    coord2Phone: '+91 73555 54741',
    facultyName: 'Dr. Velmurugan L'
  },

  build: function(customData = {}) {
    const data = { ...this.defaults, ...customData };
    
    // Process studentName greeting format
    let greeting = data.studentName;
    if (greeting && !greeting.endsWith(',') && !greeting.endsWith('.') && !greeting.endsWith('!')) {
      greeting += ',';
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light only">
<title>DSC Recruitment 2026–27 — Reminder</title>
<!--[if mso]>
<style>
  * { font-family: Arial, sans-serif !important; }
</style>
<![endif]-->
<style>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Grand+Hotel&family=Montserrat:wght@800&display=swap');
  :root { color-scheme: light only; supported-color-schemes: light only; }
  body, table, td, p, a, span, div, h2 {
    font-family: 'Poppins', Arial, Helvetica, sans-serif !important;
  }
  /* Lock colors against Gmail/Outlook mobile auto dark-mode inversion */
  [data-ogsc] .force-navy, [data-ogsb] .force-navy { color: #1a1a1a !important; }
  [data-ogsc] .force-gray, [data-ogsb] .force-gray { color: #4a4a4a !important; }
  [data-ogsc] .force-red, [data-ogsb] .force-red { color: #3450b8 !important; }
  [data-ogsc] .force-white, [data-ogsb] .force-white { color: #ffffff !important; }
  [data-ogsc] .bg-white, [data-ogsb] .bg-white { background: #eef3fb !important; }
  [data-ogsc] .bg-navy, [data-ogsb] .bg-navy { background: #1747a6 !important; }
  [data-ogsc] .bg-blue-btn, [data-ogsb] .bg-blue-btn { background: #3450b8 !important; }
  [data-ogsc] .bg-alert, [data-ogsb] .bg-alert { background: #fff4e5 !important; }
  [data-ogsc] a, [data-ogsb] a { color: inherit !important; }
  @media (prefers-color-scheme: dark) {
    body, .bg-white { background: #eef3fb !important; }
    .force-navy { color: #1a1a1a !important; }
    .force-gray { color: #4a4a4a !important; }
    .force-red { color: #3450b8 !important; }
    .bg-navy { background: #1747a6 !important; }
    .bg-blue-btn { background: #3450b8 !important; }
    .bg-alert { background: #fff4e5 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#eef3fb;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="bg-white" style="max-width:600px;width:100%;background:#eef3fb;font-family:'Poppins', Arial, Helvetica, sans-serif;margin:0 auto;" bgcolor="#eef3fb">

<!-- REMINDER BANNER -->
<tr>
<td class="mob-full-pad" style="padding:24px 24px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-alert" style="background:#fff4e5;border:1px solid #f3d9a8;border-radius:8px;" bgcolor="#fff4e5">
<tr>
<td style="padding:12px 18px;" align="center">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:13px;color:#9a6400;letter-spacing:.3px;">⏰ REMINDER — ${data.daysLeft} to Apply</p>
</td>
</tr>
</table>
</td>
</tr>

<!-- INTRO -->
<tr>
<td class="mob-full-pad" style="padding:24px 24px 8px;">
<p class="force-navy" style="margin:0 0 12px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:16px;color:#1a1a1a;">${greeting}</p>
<p class="force-gray" style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#4a4a4a;">This is a quick reminder that applications for the Data Science Club's 2026–27 team recruitment close in just ${data.daysLeft.toLowerCase().replace('only ', '').replace(' left', '') || 'few days'}. If you haven't applied yet, take a moment to review the open roles below and submit your application before the deadline.</p>
</td>
</tr>

<!-- TEAMS HEAD -->
<tr>
<td class="mob-full-pad" style="padding:24px 24px 4px;">
<h2 class="force-navy" style="margin:0 0 6px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:18px;color:#1a1a1a;">Open Positions</h2>
<div style="width:36px;height:3px;background:#3450b8;border-radius:2px;"></div>
</td>
</tr>

<tr>
<td class="mob-full-pad" style="padding:8px 24px 24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #d9dee6;border-top:3px solid #3450b8;border-radius:8px;box-shadow:0 2px 6px rgba(52,80,184,0.08);"><tr><td style="padding:8px 18px;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:18px 0;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">01</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">💻 Software Development</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Lead, Co-Lead, Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Build and maintain the club's website &amp; tools.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">02</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">🤝 Human Resources</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Recruitment, onboarding &amp; member records.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">03</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">📱 Social Media</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Co-Lead, Core Members</span></p>
<p style="margin:10px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">• <strong style="color:#1a1a1a;">Editor:</strong> video editing, reels, promo videos, highlight clips &amp; post edits.</p><p style="margin:6px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">• <strong style="color:#1a1a1a;">Creative Wing:</strong> campaign content, scripts &amp; on-camera reels/videos.</p><p style="margin:6px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">• <strong style="color:#1a1a1a;">Management Wing:</strong> manages Instagram, LinkedIn &amp; YouTube.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">04</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">🎨 Design</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Posters, graphics &amp; the club's visual identity.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">05</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">🛠️ Technical</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Co-Lead, Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Workshops, projects &amp; hackathon support.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">06</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">✍️ Content</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Copy, newsletters &amp; official announcements.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">07</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">📸 Photography</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Event photography &amp; the media archive.</p>
</td>
</tr></table>
</td>
</tr>
<tr>
<td style="padding:18px 0;border-top:1px solid #e6ebf2;box-sizing:border-box;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="22" valign="top" style="width:22px;padding-top:2px;"><span style="display:inline-block;width:20px;height:20px;line-height:20px;text-align:center;background:#eef2fb;color:#3450b8;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:700;font-size:10px;border-radius:5px;">08</span></td>
<td valign="top" style="padding-left:8px;">
<p style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:bold;font-size:15px;color:#1a1a1a;">🌐 PR &amp; Outreach</p>
<p style="margin:6px 0 0;"><span style="display:inline-block;font-weight:600;color:#3450b8;background:#eef2fb;padding:3px 10px;border-radius:10px;font-size:11px;font-family:'Poppins', Arial, Helvetica, sans-serif;">Core Members</span></p>
<p style="margin:8px 0 0;font-family:'Poppins', Arial, Helvetica, sans-serif;color:#4a4a4a;font-size:13px;line-height:1.6;">Sponsorships, speakers &amp; external outreach.</p>
</td>
</tr></table>
</td>
</tr>
</table>
</td></tr></table>
</td>
</tr>

<!-- APPLY NOW BUTTON -->
<tr>
<td class="mob-full-pad" style="padding:28px 24px 4px;" align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
<tr>
<td align="center" bgcolor="#3450b8" class="bg-blue-btn apply-btn" style="border-radius:8px;background:#3450b8;">
<a href="${data.formUrl}" target="_blank" class="force-white" style="display:inline-block;padding:14px 40px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:6px;">APPLY NOW</a>
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td class="mob-full-pad" style="padding:14px 24px 0;" align="center">
<p class="force-red" style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:14px;font-weight:bold;color:#3450b8;text-align:center;">Last Date to Apply: ${data.deadlineDate}, ${data.deadlineTime}</p>
</td>
</tr>

<tr>
<td class="mob-full-pad" style="padding:14px 24px 20px;" align="center">
<p class="force-gray" style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:13px;color:#4a4a4a;text-align:center;">Selected candidates will have an Offline Interview.</p>
</td>
</tr>

<!-- FOOTER -->
<tr>
<td class="bg-navy mob-full-pad" style="background:#1747a6;padding:32px 24px;" bgcolor="#1747a6">
<div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.14);">
<p style="margin:0 0 10px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:11px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:.6px;">Student Coordinator</p>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
<tr>
<td valign="top" style="padding-left:0;">
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#ffffff;font-weight:bold;font-size:14px;">${data.coord1Name}</div>
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#c3d3f0;font-size:12px;">${data.coord1Email}</div>
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#c3d3f0;font-size:13px;">${data.coord1Phone}</div>
</td>
</tr>
</table>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:0;">
<tr>
<td valign="top" style="padding-left:0;">
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#ffffff;font-weight:bold;font-size:14px;">${data.coord2Name}</div>
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#c3d3f0;font-size:12px;">${data.coord2Email}</div>
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#c3d3f0;font-size:13px;">${data.coord2Phone}</div>
</td>
</tr>
</table>
</div>

<div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.14);">
<p style="margin:0 0 10px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:11px;font-weight:800;color:#ffffff;text-transform:uppercase;letter-spacing:.6px;">Faculty Coordinator</p>
<div class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;color:#ffffff;font-weight:bold;font-size:14px;">${data.facultyName}</div>
</div>

<div style="margin-top:6px;padding-top:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:12.5px;color:#a9bde3;line-height:1.7;">
<strong class="force-white" style="color:#ffffff;">Note on Lead &amp; Co-Lead selection:</strong> These positions are not applied for separately. All applicants are pooled within their team, and whoever is judged best suited on merit is elevated directly to Lead or Co-Lead. Apply as a Core Member — leadership is earned from the pool.
</div>

<div style="border-top:1px solid rgba(255,255,255,.14);margin-top:16px;padding-top:18px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:10px;">
<tr>
<td valign="middle">
<span class="force-white" style="font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:20px;font-weight:bold;color:#ffffff;">Data Science Club</span>
</td>
</tr>
</table>
<p class="force-white" style="margin:0 0 4px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:13px;color:#a9bde3;">Empowering students through Data Science, AI, ML &amp; Innovation.</p>
<p class="force-white" style="margin:0;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:13px;color:#a9bde3;">VIT Bhopal University</p>
</div>

<div style="margin-top:4px;font-family:'Poppins', Arial, Helvetica, sans-serif;font-size:12.5px;color:#a9bde3;line-height:1.7;">
Bhopal – Indore Highway, Kothari Kalan, Sehore (Dt)<br>
Bhopal, 466 114, MP, India
</div>

<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:22px auto 0;">
<tr>
<td style="padding:0 14px;">
<a href="mailto:dsc.vitb@vitbhopal.ac.in" style="display:inline-block;text-decoration:none;font-family:'Poppins', Arial, Helvetica, sans-serif;font-weight:600;font-size:13px;color:#ffffff;letter-spacing:.3px;">Email</a>
</td>
<td style="padding:0 14px;border-left:1px solid rgba(255,255,255,.25);">
<a href="https://www.instagram.com/dsc_vitb?igsh=c2ttemQzanRxd282" target="_blank" style="display:inline-block;text-decoration:none;font-family:'Grand Hotel', cursive;font-size:13px;color:#ffffff;line-height:1;">Instagram</a>
</td>
<td style="padding:0 14px;border-left:1px solid rgba(255,255,255,.25);">
<a href="https://www.linkedin.com/company/dsc-vitb/" target="_blank" style="display:inline-block;text-decoration:none;font-family:'Montserrat', Arial, Helvetica, sans-serif;font-weight:800;font-size:13px;color:#ffffff;letter-spacing:.2px;">LinkedIn</a>
</td>
</tr>
</table>
</td>
</tr>

</table>
</body>
</html>`;
  }
};
window.EmailTemplateBuilder = EmailTemplateBuilder;
