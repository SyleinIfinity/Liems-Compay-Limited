import { cpSync, mkdirSync, writeFileSync } from 'node:fs';

const email = 'admin@liems.io.vn';
const icons = {
  upRight: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v18m-7-7 7 7 7-7',
  right: 'M3 12h18m-7-7 7 7-7 7',
  left: 'M21 12H3m7 7-7-7 7-7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z',
  chevron: 'M6 9l6 6 6-6',
  menu: 'M3 8h18M3 16h18',
  close: 'm5 5 14 14M5 19 19 5',
  cloud: 'M6 18a5 5 0 0 1-.6-10A7 7 0 0 1 19 10a4 4 0 0 1-1 8H6Z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
  stack: 'm2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
  copy: 'M9 8h10q2 0 2 2v10q0 2-2 2H9q-2 0-2-2V10q0-2 2-2ZM3 16V4q0-2 2-2h10',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
};
const icon = name => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const logo = '<a class="brand" href="#home"><img src="/assets/mark.svg" width="38" height="38" alt="">Liems</a>';
const tech = ['AWS', 'Docker', 'Kubernetes', 'React', 'Flutter', 'PostgreSQL'];

function page(lang) {
  const vi = lang === 'vi';
  const t = (v, e) => vi ? v : e;
  const nav = {home:t('Trang chủ','Home'), solutions:t('Giải pháp','Solutions'), product:t('Sản phẩm','Product'), about:t('Về Liems','About Liems')};
  const links = Object.entries(nav).map(([id,title]) => `<a href="#${id}">${title}</a>`).join('');
  const contact = t('Liên hệ','Contact us');
  const title = t('Liems — Hạ tầng Cloud & Ứng dụng số','Liems — Cloud Infrastructure & Digital Applications');
  const description = t('Công ty TNHH Liems thiết kế hạ tầng đám mây, phát triển ứng dụng web và di động, đồng thời xây dựng sản phẩm AI Story Studio.', 'Liems Company Limited designs cloud infrastructure, develops web and mobile apps, and builds AI Story Studio.');
  const canonical = 'https://liems.io.vn/' + t('', 'en/');
  const status = t('Đang phát triển', 'In development');
  const slides = [
    {
      label:'Liems Company Limited', main:t('Hạ tầng Cloud &','Cloud & Digital'), accent:t('Ứng dụng số.','Applications.'),
      text:t('Liems xây dựng hạ tầng đám mây, phát triển ứng dụng web và di động giúp doanh nghiệp vận hành hiệu quả và dễ dàng mở rộng quy mô.', 'Liems builds cloud infrastructure, web and mobile applications that help businesses run efficiently and grow.'),
      action:t('Khám phá giải pháp','Explore solutions'), target:'solutions', art:'main'
    },
    {
      label:t('Phát triển ứng dụng','Application development'), main:t('Ứng dụng web','Web & mobile'),accent:t('và di động.','development.'),
      text:t('Từ bản mẫu giao diện đến hệ thống API, Liems cùng doanh nghiệp xây dựng và triển khai ứng dụng trên web, iOS và Android.', 'From interface prototypes to backend APIs, we help businesses build and launch applications on the web, iOS and Android.'),
      action:t('Xem dịch vụ','View services'), target:'solutions', art:'slide2'
    },
    {
      label:status, main:'AI Story', accent:'Studio.',
      text:t('Sản phẩm AI của Liems hướng đến việc hỗ trợ người viết phát triển ý tưởng, xây dựng nhân vật và sắp xếp mạch truyện.', 'Our AI product in development aims to help writers explore ideas, develop characters and structure storylines.'),
      action:t('Xem sản phẩm','Explore product'), target:'product', art:'slide1'
    }
  ];
  const services = [
    ['cloud', t('Hạ tầng đám mây','Cloud infrastructure'), t('Thiết kế mạng, máy chủ và lưu trữ theo nhu cầu tải thực tế. Thiết lập phân quyền, sao lưu và khôi phục dữ liệu.', 'Plan networks, compute and storage around workload needs. Configure access controls, backups and data recovery.'), 'AWS · Docker · Kubernetes'],
    ['code', t('Ứng dụng web & di động','Web & mobile apps'), t('Xây dựng giao diện, API và cơ sở dữ liệu cho ứng dụng web, iOS và Android. Kiểm thử các luồng sử dụng trước khi phát hành.', 'Build interfaces, APIs and databases for web, iOS and Android apps. Test user journeys before release.'),'React · Flutter · PostgreSQL'],
    ['stack',t('DevOps & vận hành','DevOps & operations'),t('Tự động hóa kiểm thử và triển khai. Theo dõi hiệu năng, cấu hình cảnh báo và chuẩn bị phương án quay về phiên bản ổn định.', 'Automate testing and deployment. Monitor performance, configure alerts and prepare rollback plans for releases.'),'CI/CD · Monitoring · Logging']
  ];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="vi" href="https://liems.io.vn/">
<link rel="alternate" hreflang="en" href="https://liems.io.vn/en/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="https://liems.io.vn/assets/main.webp">
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" as="font" href="/assets/manrope-latin-wght-normal.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script defer src="/site.js"></script>
</head>
<body>
<header>
  <div class="wrap bar">
    ${logo}
    <nav id="nav" aria-label="${t('Điều hướng chính','Main navigation')}">${links}</nav>
    <div class="actions">
      <details class="language">
        <summary aria-label="${t('Ngôn ngữ, tiếng Việt','Language, English')}">${icon('globe')}${lang.toUpperCase()}${icon('chevron')}</summary>
        <div><a href="/" lang="vi">Tiếng Việt</a><a href="/en/" lang="en">English</a></div>
      </details>
      <a href="#contact" class="btn black">${contact}${icon('upRight')}</a>
      <button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>
<main>
  <section id="home" aria-label="Liems">
    <div class="wrap hero">
      <div class="slides" aria-live="polite">
        ${slides.map((slide,i)=>`<div class="slide"${i?' hidden':''}>
          <div class="eyebrow"><span class="dot"></span>${slide.label}</div>
          <h${i?2:1} class="headline">${slide.main}<br><span>${slide.accent}</span></h${i?2:1}>
          <p>${slide.text}</p>
          <div class="cta"><a href="#${slide.target}" class="btn green">${slide.action}${icon('down')}</a><a href="#about" class="btn outline">${nav.about}${icon('upRight')}</a></div>
        </div>`).join('')}
      </div>
      <div class="visual" aria-hidden="true">
        <img class="circuit" src="/assets/circuit.svg" alt="">
        ${slides.map(({art},i)=>`<img class="art" src="/assets/${art}.webp" alt="" width="1100" height="1100"${i?' hidden':' fetchpriority="high"'}>`).join('')}
      </div>
      <div class="controls">
        <button aria-label="${t('Trang trước','Previous slide')}">${icon('left')}</button>
        <button aria-label="${t('Trang sau','Next slide')}">${icon('right')}</button>
        <span id="count">01</span><progress max="3" value="1" aria-label="${t('Vị trí','Slide')}"></progress><span>03</span>
      </div>
    </div>
  </section>
  <div class="tech"><div class="wrap">
    <strong>${t('Công nghệ<br>sử dụng','Our technology<br>stack')}</strong>
    ${tech.map(name=>`<div><img src="/assets/${name==='AWS'?'amazonaws':name.toLowerCase()}.svg" alt="${name==='AWS'?name:''}">${name==='AWS'?'':name}</div>`).join('')}
  </div></div>
  <section class="wrap block" id="solutions">
    <div class="eyebrow">${nav.solutions}</div>
    <h2>${t('Giải pháp của Liems','What we build')}</h2>
    <div class="cards">${services.map(([symbol,name,body,tools])=>`<article>
      ${icon(symbol)}<h3>${name}</h3><p>${body}</p><small>${tools}</small>
    </article>`).join('')}</div>
  </section>
  <section class="wrap studio" id="product">
    <div>
      <div class="eyebrow"><span class="dot"></span>${status}</div>
      <h2>AI Story Studio</h2>
      <p>${t('Liems đang phát triển một không gian sáng tác dành cho người viết truyện và nhà sáng tạo nội dung. Từ một ý tưởng ban đầu, người viết có thể thử nhiều hướng kể chuyện cùng AI.', 'Liems is developing a creative workspace for writers and content creators to explore different narratives with AI, starting with a single idea.')}</p>
      <p>${t('Mục tiêu của sản phẩm là giúp người viết quản lý hồ sơ nhân vật, lập dàn ý theo chương và giữ các chi tiết nhất quán khi chỉnh sửa.', 'The product aims to help writers organize character profiles, outline chapters and keep details consistent across revisions.')}</p>
      <a class="btn" href="mailto:${email}?subject=AI%20Story%20Studio">${t('Trao đổi về sản phẩm','Discuss the product')}${icon('upRight')}</a>
    </div>
    <div class="cover" aria-hidden="true"><div>${icon('book')}AI Story<br>Studio</div></div>
  </section>
  <section class="wrap block split" id="about">
    <div><div class="eyebrow">${nav.about}</div><h2>${t('Công ty TNHH Liems','Liems Company Limited')}</h2></div>
    <div>
      <p>${t('Liems Company Limited là công ty công nghệ phát triển phần mềm và hạ tầng đám mây. Chúng tôi làm việc cùng các doanh nghiệp cần đưa ứng dụng mới ra thị trường hoặc nâng cấp hệ thống hiện có.', 'Liems Company Limited is a software and cloud infrastructure company. We work with businesses launching new applications or modernizing their existing systems.')}</p>
      <p>${t('Bên cạnh các dự án cho doanh nghiệp, Liems phát triển AI Story Studio, sản phẩm riêng ứng dụng trí tuệ nhân tạo vào quá trình sáng tác.', 'Alongside our work with businesses, we are building AI Story Studio, our own product that brings artificial intelligence into the writing process.')}</p>
    </div>
  </section>
  <section id="contact"><div class="wrap block split">
    <div><div class="eyebrow">${contact}</div><h2>${t('Trò chuyện với Liems','Talk to Liems')}</h2></div>
    <div class="address"><a href="mailto:${email}">${email}${icon('upRight')}</a>
    <button id="copy" aria-label="${t('Sao chép email','Copy email')}">${icon('copy')}</button><output></output></div>
  </div></section>
</main>
<footer class="wrap">${logo}<small>© ${new Date().getFullYear()} Liems Company Limited</small><a href="#home" aria-label="${t('Lên đầu trang','Back to top')}">${icon('up')}</a></footer>
</body></html>`;
}

cpSync('public','dist',{recursive:true});
mkdirSync('dist/en',{recursive:true});
writeFileSync('dist/index.html',page('vi'));
writeFileSync('dist/en/index.html',page('en'));
