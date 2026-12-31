import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { JSDOM } from 'jsdom';

let document;

beforeAll(() => {
  // Pages are rendered by Astro: assert against the built output.
  // Run `npm run build` before executing these tests.
  const html = readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
  const dom = new JSDOM(html);
  document = dom.window.document;
});

describe('Hero Section', () => {
  it('has a profile image with descriptive alt text', () => {
    const img = document.querySelector('#hero img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('alt')).toContain('Mohammad Noor Abu Khlaif');
  });

  it('has an h1 with the correct name', () => {
    const h1 = document.querySelector('#hero h1');
    expect(h1).not.toBeNull();
    expect(h1.textContent).toContain('Mohammad');
    expect(h1.textContent).toContain('Noor');
  });

  it('has the tagline text', () => {
    const tagline = document.querySelector('.hero__tagline');
    expect(tagline).not.toBeNull();
    expect(tagline.textContent).toContain('I build the systems other engineers build on');
  });

  it('has the subtitle text', () => {
    // In the redesigned hero, the subtitle/role info lives in the terminal output
    const heroSection = document.querySelector('#hero');
    expect(heroSection.textContent).toContain('Software Engineer');
  });

  it('has a "Book a conversation" CTA linking to cal.com', () => {
    const cta = document.querySelector('#hero a[href="https://cal.com/mohammad-noor"]');
    expect(cta).not.toBeNull();
    expect(cta.textContent).toContain("Book a conversation");
  });

  it('has the editorial byline with name, pedigree, and portrait photo', () => {
    const byline = document.querySelector('#hero .hero__byline-role');
    expect(byline).not.toBeNull();
    expect(byline.textContent).toContain('Mohammad Noor Abu Khlaif');
    expect(byline.textContent).toContain('Expedia Group');
    expect(byline.textContent).toContain('Amazon');

    const img = document.querySelector('#hero .hero__portrait img');
    expect(img).not.toBeNull();
    expect(img.getAttribute('src')).toBe('/profile-pic.png');
  });

  it('has direct mailto link and inline email copy button in hero', () => {
    const emailLink = document.querySelector('#hero a[href="mailto:hi@bynoor.io"]');
    expect(emailLink).not.toBeNull();
    expect(emailLink.hasAttribute('data-copy-email')).toBe(false);
    expect(emailLink.textContent).toContain('hi@bynoor.io');

    const copyBtn = document.querySelector('#hero button[data-copy-email="hi@bynoor.io"]');
    expect(copyBtn).not.toBeNull();
    expect(copyBtn.textContent).toContain('Copy');
  });

  it('renders the hairline editorial proof rail', () => {
    const rail = document.querySelector('#hero .hero__rail');
    expect(rail).not.toBeNull();
    expect(rail.textContent).toContain('Weeks → Under 1 Hour');
    expect(rail.textContent).toContain('100s upskilled');
    expect(rail.textContent).toContain('18.7K learners');
    expect(document.querySelector('#hero').textContent).not.toContain('EG Wizard');
    expect(document.documentElement.innerHTML).not.toMatch(/eg\s*wizard/i);
  });

  it('renders the greeting, separate mantra, light canvas, zero Arabic, and show-only proof strip', () => {
    const hero = document.querySelector('#hero');
    const h1 = hero.querySelector('h1');
    expect(h1.textContent).toContain("Hi, I'm Noor.");
    // The portrait only covers a letter visually: it must not add its alt text to the heading
    expect(h1.querySelector('img')).toBeNull();
    expect(hero.querySelector('.hero__meaning').textContent).toContain('Noor is Arabic for light.');

    const tagline = hero.querySelector('.hero__tagline');
    expect(tagline).not.toBeNull();
    expect(tagline.tagName).toBe('P');
    expect(hero.querySelector('canvas.hero__canvas')).not.toBeNull();
    expect(hero.querySelector('[data-hero-stack]')).toBeNull();
    expect(hero.querySelector('[data-hero-drop]')).toBeNull();
    expect(hero.textContent).not.toMatch(/[\u0600-\u06FF]/);
    expect(hero.querySelectorAll('.hero-proof__item').length).toBe(3);
  });
});

describe('Highlights Section', () => {
  const text = (el) => el.textContent.trim();

  it('leads with the three values people get, not with titles', () => {
    const titles = Array.from(document.querySelectorAll('#highlights .value__title'), text);
    expect(titles).toEqual(['Time comes back.', 'Things keep running.', 'People get better.']);
  });

  it('shows all 11 proofs in the open, each with a figure and a source', () => {
    const proofs = Array.from(document.querySelectorAll('#highlights .value__proof'));
    expect(document.querySelector('#highlights details, #highlights [hidden]')).toBeNull();
    expect(proofs.map((proof) => text(proof.querySelector('.value__figure')))).toEqual([
      '50+ weeks', 'Weeks → under 1 hour', 'Under 1 month',
      '15 min', '0 incidents', '3+ years',
      '18.7K learners', '100s trained', '1st AI Champion', 'Tens hired', 'MIT',
    ]);
    proofs.forEach((proof) => {
      expect(text(proof.querySelector('.value__text'))).not.toBe('');
      expect(text(proof.querySelector('.value__where'))).not.toBe('');
    });
  });

  it('draws exactly as many marks as each picture claims', () => {
    const count = (selector) => document.querySelectorAll(`#highlights ${selector}`).length;
    expect(count('.value--time rect')).toBe(50);
    expect(count('.value--running line')).toBe(60);
    expect(count('.value--running line:not(.is-unlit)')).toBe(15);
    // Each line is a column of 11 dots, and each dot is 50 people
    expect(count('.value--people line') * 11 * 50).toBe(18700);
  });
});

describe('How I Work Section', () => {
  const texts = (selector) => Array.from(document.querySelectorAll(`#skills ${selector}`), (el) => el.textContent.trim());

  it('describes how, in four moves', () => {
    expect(texts('.move__title')).toEqual(['I untangle it.', 'I make it simple.', 'I teach it.', 'Then I step away.']);
    expect(document.querySelector('#skills .moves__list').tagName).toBe('OL');
  });

  it('keeps the tools in plain text people can scan', () => {
    const tools = texts('.tools__list').join(', ');
    ['Kotlin', 'Java', 'Python', 'TypeScript', 'JavaScript', 'Scala', 'Spring Boot', 'GraphQL', 'gRPC', 'OpenAPI', 'React', 'Node.js', 'AWS', 'Google Cloud', 'MCP servers']
      .forEach((tool) => expect(tools).toContain(tool));
  });

  it('draws the line as a knot that becomes seven, and hides it from screen readers', () => {
    document.querySelectorAll('#skills .moves__line').forEach((svg) => {
      expect(svg.querySelectorAll('[data-knot]')).toHaveLength(1);
      expect(svg.querySelectorAll('path:not([data-knot])')).toHaveLength(7);
      expect(svg.closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });

  it('does not repeat internal numbers', () => {
    expect(document.querySelector('#skills').textContent).not.toMatch(/500M|requests|repositories/i);
  });
});

describe('Channels (#links)', () => {
  it('keeps the #links anchor inside Work with me, with every profile opening in a new tab', () => {
    const links = Array.from(document.querySelectorAll('#work-with-me #links a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/mohnoor94',
      'https://www.instagram.com/bynoor.io',
      'https://www.youtube.com/@CodeWithNoor',
      'https://github.com/mohnoor94',
      'https://x.com/mohnoor94',
      'https://stackoverflow.com/users/2847543/mohammad-noor',
    ]);
    links.forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    });
  });
});

describe('Projects Section', () => {
  const room = (id) => document.querySelector(`#projects .room--${id}`);

  it('gives each product its own room, in narrative order', () => {
    const names = Array.from(document.querySelectorAll('#projects .room__name'), (el) => el.textContent);
    expect(names).toEqual(['The Wizard', 'Aura', 'Nebula', 'areej.io', 'HireFound']);
  });

  it('opens each room with what people can do now, and a described screenshot', () => {
    document.querySelectorAll('#projects .room').forEach((el) => {
      expect(el.querySelector('.room__value').textContent.trim()).not.toBe('');
    });
    ['aura', 'nebula', 'areej', 'hirefound'].forEach((id) => {
      expect(room(id).querySelector('.room__view img').alt.length).toBeGreaterThan(30);
      expect(room(id).querySelector('.room__stack').textContent).toContain('Built with');
    });
  });

  it('links each room to the right place in a new tab', () => {
    const links = (id) => Array.from(room(id).querySelectorAll('.room__btn'));
    const hrefs = (id) => links(id).map((a) => a.getAttribute('href'));
    expect(hrefs('aura')).toEqual(['https://aura.bynoor.io']);
    expect(hrefs('nebula')).toEqual(['https://nebula.bynoor.io', 'https://github.com/bynoorio/nebula']);
    expect(hrefs('areej')).toEqual(['https://areej.io/', 'https://areej.io/noise-to-signal']);
    expect(hrefs('hirefound')).toEqual(['https://hirefound.com/', 'https://hirefound.com/finding-the-seat/']);

    document.querySelectorAll('#projects .rooms a').forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    });
    expect(document.querySelector('#projects a[href="https://github.com/bynoorio/irec"]')).toBeNull();
  });

  it('tells The Wizard story in the open: one upgrade, how it grew, and what it is made of', () => {
    const texts = (selector) => Array.from(room('wizard').querySelectorAll(selector), (el) => el.textContent);
    expect(texts('.upgrade__name')).toEqual(['Check', 'Baseline', 'Edit', 'Validate', 'Report']);
    expect(texts('.stage__tech')).toEqual(['Prompts and context', 'Agents and tools', 'Skills and MCP', 'Hooks, telemetry and one plugin']);
    expect(texts('.parts__name')).toEqual(['Human in the loop', 'Unattended', 'Skills', 'MCP tools', 'Hooks', 'Evals']);
    expect(room('wizard').querySelector('details')).toBeNull();
  });

  it('keeps an employer’s internal details out of everything the site publishes', () => {
    const files = ['index.html', 'connect/index.html', 'speaking/index.html', 'ar/speaking/index.html', 'llms.txt', 'llms-full.txt'];
    files.forEach((file) => {
      const content = readFileSync(resolve(__dirname, '../../dist', file), 'utf-8');
      // Architecture, how telemetry is built, internal metrics and money
      expect(content, file).not.toMatch(/server-routed|fail-open|default-deny|[\d,]+ commits|\$\d+(\.\d+)?M\b/i);
    });
    expect(room('wizard').textContent).not.toMatch(/Expedia|Dropwizard|roadmap|\bv\d/i);
  });

  it('has zero em dashes anywhere in built site HTML or llms files, but the ones Samira and Yanal wrote', () => {
    const verbatim = /2:00 lecture—|at this stage—/g;
    const indexHtml = readFileSync(resolve(__dirname, '../../dist/index.html'), 'utf-8');
    const speakingHtml = readFileSync(resolve(__dirname, '../../dist/speaking/index.html'), 'utf-8');
    const connectHtml = readFileSync(resolve(__dirname, '../../dist/connect/index.html'), 'utf-8');
    const kitHtml = readFileSync(
      resolve(__dirname, '../../dist/technical-interview-preparation-kit/index.html'),
      'utf-8'
    );
    const writingPages = [
      'writing/index.html',
      'writing/build-your-first-website-with-ai/index.html',
      'writing/are-you-learning-the-wrong-things/index.html',
      'writing/how-to-review-ai-generated-code/index.html',
    ].map((file) => readFileSync(resolve(__dirname, '../../dist', file), 'utf-8'));
    const llmsTxt = readFileSync(resolve(__dirname, '../../dist/llms.txt'), 'utf-8');
    const llmsFullTxt = readFileSync(resolve(__dirname, '../../dist/llms-full.txt'), 'utf-8');
    [indexHtml, speakingHtml, connectHtml, kitHtml, ...writingPages, llmsTxt, llmsFullTxt].forEach((content) => {
      expect(content.replace(verbatim, '')).not.toMatch(/—|&mdash;|&#8212;/);
      expect(content).not.toMatch(/eg\s*wizard/i);
    });
  });
});

describe('Navigation', () => {
  const list = (selector) =>
    Array.from(document.querySelectorAll(selector), (a) => [a.textContent.trim(), a.getAttribute('href')]);
  const expected = [
    ['Impact', '#highlights'],
    ['Projects', '#projects'],
    ['Journey', '#journey'],
    ['Learn with me', '#teach'],
    ['Work with me', '#work-with-me'],
  ];

  it('lists the same five sections in the header and the phone menu, in page order', () => {
    expect(list('.nav__link')).toEqual(expected);
    expect(list('.mobile-menu__link')).toEqual(expected);

    const order = Array.from(document.querySelectorAll('main > section[id]'), (el) => `#${el.id}`);
    const places = expected.map(([, href]) => order.indexOf(href));
    expect(places).not.toContain(-1);
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it('reaches the speaking page, writing, the kit and every other site from both menus, each with its own drawing', () => {
    for (const menu of ['.nav__dropdown-menu', '#mobile-menu']) {
      const el = document.querySelector(menu);
      expect(el.querySelector('a[href="/technical-interview-preparation-kit/"]'), menu).not.toBeNull();
      expect(el.querySelector('a[href="/speaking/"]'), menu).not.toBeNull();
      expect(el.querySelector('a[href="/writing/"]'), menu).not.toBeNull();
      const drawings = Array.from(el.querySelectorAll('.mark'), (svg) => svg.innerHTML.trim());
      expect(drawings.every((drawing) => drawing.includes('mark__light')), menu).toBe(true);
      expect(new Set(drawings).size, menu).toBe(8);
      ['https://aura.bynoor.io', 'https://nebula.bynoor.io', 'https://present.bynoor.io', 'https://void.bynoor.io', 'https://resheh.com'].forEach((href) => {
        const link = el.querySelector(`a[href="${href}"]`);
        expect(link, `${menu} ${href}`).not.toBeNull();
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toContain('noopener');
      });
    }
  });

  it('marks the page you are on', () => {
    for (const [path, href] of [
      ['technical-interview-preparation-kit', '/technical-interview-preparation-kit/'],
      ['writing', '/writing/'],
      ['speaking', '/speaking/'],
      ['ar/speaking', '/speaking/'],
      ['connect', '/#work-with-me'],
    ]) {
      const doc = new JSDOM(readFileSync(resolve(__dirname, `../../dist/${path}/index.html`), 'utf-8')).window.document;
      const current = Array.from(doc.querySelectorAll('.header [aria-current], #mobile-menu [aria-current]'));
      expect(current.map((a) => a.getAttribute('href')), path).toEqual([href, href]);
    }
  });

  it('links to the prep kit from its own section', () => {
    expect(document.querySelector('#prep-kit a[href="/technical-interview-preparation-kit/"]')).not.toBeNull();
  });
});

describe('Footer', () => {
  const load = (path) =>
    new JSDOM(readFileSync(resolve(__dirname, '../../dist', path), 'utf-8')).window.document.querySelector('footer.footer');

  it('lists every site by Noor, opening in a new tab', () => {
    const links = Array.from(document.querySelectorAll('footer .place a'));
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      'https://aura.bynoor.io',
      'https://nebula.bynoor.io',
      'https://present.bynoor.io',
      'https://void.bynoor.io',
      'https://resheh.com',
    ]);
    links.forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
      expect(a.querySelector('.place__text').textContent.trim()).not.toBe('');
    });
  });

  it('has the light switch and the year', () => {
    const footer = document.querySelector('footer.footer');
    expect(footer.querySelector('button.lamp').textContent.trim()).toBe('Turn off the light');
    expect(footer.querySelector('#year')).not.toBeNull();
  });

  it('asks for a call only on pages that do not already end with Work with me', () => {
    const asks = (path) => load(path).querySelectorAll('a[href="https://cal.com/mohammad-noor"]').length;
    expect(asks('index.html')).toBe(0);
    expect(asks('connect/index.html')).toBe(0);
    expect(asks('speaking/index.html')).toBe(1);
    expect(asks('technical-interview-preparation-kit/index.html')).toBe(1);
  });
});

describe('Interview kit section', () => {
  it('shows five cheat sheets, each linking to a part that exists in the kit', () => {
    const page = new JSDOM(
      readFileSync(resolve(__dirname, '../../dist/technical-interview-preparation-kit/index.html'), 'utf-8')
    ).window.document;
    const sheets = Array.from(document.querySelectorAll('#prep-kit .sheet'));
    expect(sheets.length).toBe(5);
    sheets.forEach((sheet) => {
      const id = sheet.querySelector('.sheet__title a').getAttribute('href').split('#')[1];
      expect(page.getElementById(id), id).not.toBeNull();
      expect(sheet.querySelectorAll('.sheet__steps li, .sheet__facts dt').length).toBeGreaterThanOrEqual(3);
    });
  });
});

describe('SEO', () => {
  it('has Open Graph tags present', () => {
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');

    expect(ogTitle).not.toBeNull();
    expect(ogDesc).not.toBeNull();
    expect(ogImage).not.toBeNull();
    expect(ogUrl).not.toBeNull();
  });

  it('has valid JSON-LD Person schema', () => {
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();

    const schema = JSON.parse(script.textContent);
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@type']).toBe('Person');
    expect(schema.name).toBe('Mohammad Noor Abu Khlaif');
    expect(schema.url).toBeDefined();
    expect(schema.jobTitle).toBeDefined();
    expect(schema.sameAs).toBeInstanceOf(Array);
    expect(schema.sameAs.length).toBeGreaterThan(0);
  });

  it('title is ≤ 60 characters', () => {
    const title = document.querySelector('title');
    expect(title).not.toBeNull();
    expect(title.textContent.length).toBeLessThanOrEqual(60);
  });

  it('meta description is between 50 and 160 characters', () => {
    const desc = document.querySelector('meta[name="description"]');
    expect(desc).not.toBeNull();
    const content = desc.getAttribute('content');
    expect(content.length).toBeGreaterThanOrEqual(50);
    expect(content.length).toBeLessThanOrEqual(160);
  });

  it('has valid JSON-LD across all pages with speaker, talks, LinkedIn, and @bynoor.io schema', () => {
    const indexScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
    expect(indexScripts.length).toBeGreaterThanOrEqual(6);
    const indexSchemas = indexScripts.map((s) => JSON.parse(s.textContent));

    const person = indexSchemas[0];
    expect(person['@type']).toBe('Person');
    expect(person.sameAs).toContain('https://www.linkedin.com/in/mohnoor94');
    expect(person.sameAs).toContain('https://www.instagram.com/bynoor.io');
    expect(person.sameAs).toContain('https://present.bynoor.io');
    expect(person.alternateName).toContain('Mohammad Noor AbuKhleif');
    expect(person.alternateName).toContain('@bynoor.io');
    expect(person.contactPoint.length).toBeGreaterThanOrEqual(3);

    const talks = indexSchemas.find((s) => s['@type'] === 'ItemList' && s['@id'] === 'https://bynoor.io/#talks');
    expect(talks).toBeDefined();
    const talkUrls = talks.itemListElement.map((el) => el.item.url);
    expect(talkUrls).toEqual([
      'https://present.bynoor.io/first-website/',
      'https://present.bynoor.io/learn-right/',
      'https://present.bynoor.io/ai-swe-2026/',
      'https://present.bynoor.io/market/',
      'https://present.bynoor.io/interview/',
      'https://present.bynoor.io/java/',
    ]);
    expect(talks.itemListElement[0].item.datePublished).toBe('2026-12-29');
    expect(talks.itemListElement[1].item.datePublished).toBe('2026-12-19');

    const connectDoc = new JSDOM(
      readFileSync(resolve(__dirname, '../../dist/connect/index.html'), 'utf-8')
    ).window.document;
    const connectTitle = connectDoc.querySelector('title').textContent;
    const connectDesc = connectDoc.querySelector('meta[name="description"]').getAttribute('content');
    expect(connectTitle.length).toBeLessThanOrEqual(60);
    expect(connectDesc.length).toBeGreaterThanOrEqual(50);
    expect(connectDesc.length).toBeLessThanOrEqual(160);
    const connectTypes = Array.from(connectDoc.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent)['@type']
    );
    expect(connectTypes).toContain('ContactPage');
    expect(connectTypes).toContain('BreadcrumbList');

    const kitDoc = new JSDOM(
      readFileSync(resolve(__dirname, '../../dist/technical-interview-preparation-kit/index.html'), 'utf-8')
    ).window.document;
    const kitSchemas = Array.from(kitDoc.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent)
    );
    const techArticle = kitSchemas.find((s) => s['@type'] === 'TechArticle');
    expect(techArticle).toBeDefined();
    expect(techArticle.isRelatedTo).toContain('https://present.bynoor.io/interview/');
  });

  it('says who made each client site, for whom, and where the story is', () => {
    const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'), (s) => JSON.parse(s.textContent));
    const projects = schemas.find((s) => s['@id'] === 'https://bynoor.io/#projects');
    expect(projects['@type']).toBe('ItemList');
    expect(projects.numberOfItems).toBe(projects.itemListElement.length);

    const items = projects.itemListElement.map(({ item }) => item);
    expect(items.map(({ name }) => name)).toEqual(['areej.io', 'Aura', 'Nebula', 'HireFound']);
    items.forEach(({ name, creator }) => expect(creator, name).toEqual({ '@id': schemas[0]['@id'] }));

    // The ids areej.io gives itself, its owner and the story
    expect(items[0]).toMatchObject({
      '@type': 'WebSite',
      '@id': 'https://areej.io/#website',
      url: 'https://areej.io/',
      creator: { '@id': 'https://bynoor.io/#person' },
      about: { '@type': 'Person', '@id': 'https://areej.io/#person', name: 'Areej Amer', url: 'https://areej.io/' },
      subjectOf: {
        '@type': 'Article',
        '@id': 'https://areej.io/noise-to-signal#article',
        headline: 'From noise to signal: how areej.io was made',
        url: 'https://areej.io/noise-to-signal',
        author: { '@id': 'https://bynoor.io/#person' },
      },
    });

    // The ids hirefound.com gives itself, its owner and the story
    expect(items[3]).toMatchObject({
      '@type': 'WebSite',
      '@id': 'https://hirefound.com/#website',
      url: 'https://hirefound.com/',
      about: { '@type': 'Person', '@id': 'https://hirefound.com/#person', name: 'Yasmin Blasi', url: 'https://hirefound.com/' },
      subjectOf: {
        '@type': 'Article',
        '@id': 'https://hirefound.com/finding-the-seat/#article',
        headline: 'Finding the seat: how hirefound.com was made',
        url: 'https://hirefound.com/finding-the-seat/',
        author: { '@id': 'https://bynoor.io/#person' },
      },
    });

    // The stories are about sites he made, not about him
    ['https://areej.io/noise-to-signal', 'https://hirefound.com/finding-the-seat/'].forEach((story) => {
      expect(schemas.find((s) => s['@type'] === 'ProfilePage').significantLink).toContain(story);
      expect(schemas[0].sameAs).not.toContain(story);
    });
  });

  it('includes rel="me" identity links and markdown llms alternates', () => {
    const relMe = Array.from(document.querySelectorAll('link[rel="me"]')).map((l) => l.getAttribute('href'));
    expect(relMe).toContain('https://www.linkedin.com/in/mohnoor94');
    expect(relMe).toContain('https://www.instagram.com/bynoor.io');
    expect(relMe).toContain('https://present.bynoor.io');

    const alternates = Array.from(document.querySelectorAll('link[rel="alternate"][type="text/markdown"]')).map(
      (l) => l.getAttribute('href')
    );
    expect(alternates).toContain('https://bynoor.io/llms.txt');
    expect(alternates).toContain('https://bynoor.io/llms-full.txt');
  });
});

describe('Accessibility', () => {
  it('skip-nav link is the first focusable element', () => {
    // jsdom parses <noscript> content as focusable, but real browsers with JS
    // enabled never render it — exclude it to test what keyboard users get.
    const allFocusable = Array.from(
      document.querySelectorAll('a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])')
    ).filter((el) => !el.closest('noscript'));
    const first = allFocusable[0];
    expect(first).not.toBeNull();
    expect(first.classList.contains('skip-nav')).toBe(true);
    expect(first.getAttribute('href')).toBe('#main-content');
  });

  it('semantic landmarks are present', () => {
    expect(document.querySelector('header')).not.toBeNull();
    expect(document.querySelector('nav')).not.toBeNull();
    expect(document.querySelector('main')).not.toBeNull();
    expect(document.querySelector('footer')).not.toBeNull();
  });

  it('icon links have ARIA labels', () => {
    const heroSocial = document.querySelectorAll('#hero .hero__social-link, #hero .hero__social-links a');
    heroSocial.forEach((link) => {
      expect(link.getAttribute('aria-label')).toBeTruthy();
    });

  });
});

describe('Journey Section', () => {
  const texts = (selector) => Array.from(document.querySelectorAll(`#journey ${selector}`), (el) => el.textContent.trim());

  it('tells the story oldest first, with a place and dates for every chapter', () => {
    expect(texts('.chapter__year')).toEqual(['2013', '2017', '2019', '2021']);
    expect(texts('.chapter__place')).toEqual(['Code with Noor', 'Wiley (Atypon)', 'Amazon', 'Expedia Group']);
    expect(texts('.chapter__dates')).toEqual([
      'Feb 2013 to today',
      'Feb 2017 to Sep 2019',
      'Sep 2019 to Dec 2021',
      'Dec 2021 to today',
    ]);
  });

  it('keeps every role title, and the dates of the Expedia roles', () => {
    expect(texts('.chapter__role-title')).toEqual([
      'Software Engineer',
      'Software Engineer, Mid Level',
      'Software Development Engineer',
      'SDE III, InsurTech',
      'SDE III, Partner Developer Experience',
      'SDE III, Edge & API Platform',
    ]);
    expect(texts('.chapter__role-dates')).toEqual(['Dec 2021 to Jul 2022', 'Jul 2022 to Jun 2025', 'Jul 2025 to today']);
  });

  it('draws the timeline to scale, with no gaps', () => {
    const links = Array.from(document.querySelectorAll('#journey .timeline__chapter'));
    const spans = links.map((link) => ({ start: Number(link.dataset.start), length: Number(link.dataset.length) }));
    spans.forEach((span, i) => {
      const end = spans[i + 1]?.start ?? 100;
      expect(span.start + span.length).toBeCloseTo(end, 1);
    });
    // 48 months of teaching before the first job, 31 at Wiley, 27 at Amazon
    expect(spans[0].length / spans[1].length).toBeCloseTo(48 / 31, 2);
    expect(spans[1].length / spans[2].length).toBeCloseTo(31 / 27, 2);

    links.forEach((link) => {
      const chapter = document.querySelector(link.getAttribute('href'));
      expect(chapter?.matches('[data-chapter]')).toBe(true);
    });
  });

  it('has an h2, then one h3 per chapter', () => {
    const headings = Array.from(document.querySelectorAll('#journey :is(h1, h2, h3, h4, h5, h6)'), (h) => h.tagName);
    expect(headings).toEqual(['H2', 'H3', 'H3', 'H3', 'H3']);
  });

  it('links the names in the story to the sections about them', () => {
    const links = Array.from(document.querySelectorAll('.text-link[href^="#"]'), (a) => [a.textContent, a.getAttribute('href')]);
    expect(links).toEqual([
      ['The Wizard', '#room-wizard'],
      ['YouTube channel', '#teach'],
      ['The Wizard', '#room-wizard'],
    ]);
    links.forEach(([, href]) => expect(document.querySelector(href)).not.toBeNull());
    // No stray space between a linked name and the punctuation after it
    expect(document.querySelector('#journey-2021 .chapter__text').textContent).toMatch(/like The Wizard\.$/);
  });

  it('says nothing about internal plans', () => {
    expect(document.querySelector('#journey').textContent).not.toMatch(/invent|roadmap|senior leadership|L8|requests/i);
  });
});

describe('What People Say Section', () => {
  // Exactly as written on LinkedIn, and in Samira's message, where … marks what is left out. If a test fails here, fix the page, not the quote.
  const originals = {
    nagarajan: 'Noor is a rising star. He was less than a month old in the company when he took ownership of a time sensitive, business critical emerging market solution implementation for Amazon MENA customers. The solution was not only well defined but also involved making changes in multiple platform teams code base across Amazon. With little supervision and guidance he was able to work with different code bases and single handedly code completed, drove code reviews with remote teams and successfully executed the deployment on time. His passion for continuous learning and sharing knowledge are commendable. He is an asset to any team and will have him in the team anytime, anywhere.',
    aamer: "Noor was part of my team for about a year. I was impressed with his ability to learn quickly and deliver under tight deadlines. He always came across as an organized professional and I could always rely on him to give a clear picture of his progress on a weekly basis. I'd happily recommend him as a motivated software engineer.",
    samira: 'I was at your session at ASU today and honestly, it was so good that I stayed till the end even though it made me 15 minutes late to my 2:00 lecture—totally worth it. … It felt like we barely scratched the surface in just an hour, so if you’re ever down to come back for a deeper dive into any topic you’re into, we’d love to have you. Speaking as one of the attendees, I know a lot of my peers there would say the same',
    yanal: 'One of the most helpful things for me is seeing how the job market engages with the subjects I study at university. Today’s workshop was incredibly important and valuable for any student at this stage—especially given the rapid evolution of AI. The workshop highlighted these advancements and demonstrated how we can leverage them to build fully functional, ready-to-use websites. This is exactly the kind of skill we need to learn and develop before the "AI train" leaves us behind, as the technology is progressing so quickly.',
    hala: 'What made it particularly special was how you connected the rapid advancements in AI with the evolving role of software engineers, going beyond code generation to explore how AI can become a valuable partner in the development process. Your ability to bring real-world industry perspectives into the discussion made the session especially valuable for our attendees.',
    farah: 'I still remember the exceptional C++ classes!',
  };

  it.each(Object.entries(originals))('quotes %s word for word, with nothing hidden', (id, original) => {
    const quote = document.querySelector(`#recommendations .quote--${id}`);
    const words = Array.from(quote.querySelectorAll('.quote__words p'), (p) => p.textContent.trim()).join(' ');
    expect(words).toBe(original);
    expect(quote.querySelector('.quote__name').textContent).toBeTruthy();
    expect(document.querySelector('#recommendations').querySelector('button, details')).toBeNull();
  });

  it('groups the quotes by topic in the open', () => {
    const groups = Array.from(document.querySelectorAll('#recommendations h3'), (h) => h.textContent.trim());
    expect(groups).toEqual(['Engineering', 'Talks & Workshops', 'Teaching']);
  });

  it('puts no other sentence in quotation marks', () => {
    expect(document.querySelectorAll('#recommendations blockquote')).toHaveLength(6);
    expect(document.querySelector('#recommendations').textContent.replace('"AI train"', '')).not.toMatch(/["“”]/);
  });

  it('links Samira and the talk she was at', () => {
    const links = Array.from(document.querySelectorAll('#recommendations .quote--samira a, #recommendations .quote--samira ~ p a'), (a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.linkedin.com/in/samira-sweidan-003223391/', 'https://present.bynoor.io/learn-right/']);
  });

  it('links Yanal and the workshop he attended', () => {
    const links = Array.from(document.querySelectorAll('#recommendations .quote--yanal a'), (a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.linkedin.com/in/yanal-alqawasmi-45bb2b389/', 'https://present.bynoor.io/first-website/']);
  });

  it('links Hala and the talk she organized', () => {
    const links = Array.from(document.querySelectorAll('#recommendations .quote--hala a, #recommendations .quote--hala ~ p a'), (a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.linkedin.com/in/hala-shanak-5a86023ab/', 'https://present.bynoor.io/ai-swe-2026/']);
  });

  it('links Farah, her comment, and shows the years between the classes and the comment', () => {
    const links = Array.from(document.querySelectorAll('#recommendations .quote--farah a, #recommendations .quote--farah ~ p a'), (a) => a.getAttribute('href'));
    expect(links).toEqual(['https://www.linkedin.com/in/farah-abuakr-pmp-%C2%AE-7a8aa614b/', 'https://lnkd.in/p/dsgievZW']);
    const age = document.querySelector('#recommendations .quote--farah .quote-age').textContent;
    expect(age).toContain('2013–2017');
    expect(age).toContain('2026');
  });

  it('links to the originals', () => {
    const link = document.querySelector('#recommendations a');
    expect(link.getAttribute('href')).toBe('https://www.linkedin.com/in/mohnoor94/details/recommendations');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });
});

describe('Work With Me Section', () => {
  const section = () => document.querySelector('#work-with-me');

  it('closes the page, right after the interview kit', () => {
    const ids = Array.from(document.querySelectorAll('main > section[id]'), (el) => el.id);
    expect(ids.slice(-3)).toEqual(['teach', 'prep-kit', 'work-with-me']);
  });

  it('offers six needs, each a button with an explanation and something to look at', () => {
    const needs = Array.from(section().querySelectorAll('.need'));
    expect(needs.map((n) => n.dataset.need)).toEqual([
      'a website',
      'an AI product',
      'a second opinion',
      'a talk or workshop',
      'my next interview',
      'a role on my team',
    ]);
    needs.forEach((need) => {
      expect(need.querySelector('button.need__pick').getAttribute('aria-pressed')).toBe('false');
      expect(need.querySelector('.need__text').textContent.trim()).not.toBe('');
      expect(need.querySelectorAll('.need__see a').length).toBeGreaterThan(0);
    });
    expect(section().querySelector('a[href="/speaking/"]')).not.toBeNull();
    const resume = section().querySelector('a[href="mailto:hi@bynoor.io?subject=Resume%20request"]');
    expect(resume?.textContent).toBe('Ask for my resume');
    expect(resume.hasAttribute('target')).toBe(false);
  });

  it('works without scripts: a finished sentence, a call and a started email', () => {
    expect(section().querySelector('.message').textContent.replace(/\s+/g, ' ').trim()).toBe(
      'Let\u2019s talk about your idea.'
    );
    expect(section().querySelectorAll('a[href^="https://cal.com"]').length).toBe(1);
    expect(section().querySelector('[data-email]').getAttribute('href')).toMatch(/^mailto:hi@bynoor\.io\?subject=.+&body=.+/);
  });

  it('points every on-page link at something that exists', () => {
    section().querySelectorAll('a[href^="#"]').forEach((a) => {
      expect(document.querySelector(a.getAttribute('href')), a.getAttribute('href')).not.toBeNull();
    });
  });

  it('opens all external https links in a new tab with rel="noopener"', () => {
    section().querySelectorAll('a[href^="https://"]').forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    });
  });
});

describe('Standalone Connect Page & Shortlinks', () => {
  it('builds /connect/ with single h1, canonical URL, back link, prefixed anchors, and the six needs', () => {
    const connectHtml = readFileSync(resolve(__dirname, '../../dist/connect/index.html'), 'utf-8');
    const connectDoc = new JSDOM(connectHtml).window.document;

    const h1s = connectDoc.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent.trim()).toBe('Work with me');

    const canonical = connectDoc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://bynoor.io/connect/');

    expect(connectDoc.querySelector('#work-with-me.workwith--standalone')).not.toBeNull();
    expect(connectDoc.querySelector('a.workwith__back[href="/"]')).not.toBeNull();
    expect(connectDoc.querySelectorAll('#work-with-me .need').length).toBe(6);
    expect(connectDoc.querySelector('#work-with-me a[href="/#journey"]')).not.toBeNull();
    expect(connectDoc.querySelector('#work-with-me .need a[href^="#"]')).toBeNull();
  });

  it('copies _redirects shortlinks into dist/', () => {
    const redirects = readFileSync(resolve(__dirname, '../../dist/_redirects'), 'utf-8');
    expect(redirects).toContain('/work');
    expect(redirects).toContain('/connect');
    expect(redirects).toContain('/cal');
    expect(redirects).toContain('https://cal.com/mohammad-noor');
    expect(redirects).toContain('/meet');
    expect(redirects).toMatch(/^\/cv\s+\/resume\/\s+302$/m);
    expect(redirects).not.toContain('.pdf');
  });
});

describe('Speaking Page (/speaking/)', () => {
  it('builds /speaking/ with single h1, canonical URL, valid SEO bounds, 5 JSON-LD blocks, Arabic section, and social/talk links', () => {
    const speakingHtml = readFileSync(resolve(__dirname, '../../dist/speaking/index.html'), 'utf-8');
    const speakingDoc = new JSDOM(speakingHtml).window.document;

    const h1s = speakingDoc.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
    expect(h1s[0].textContent).toContain('Jordan');

    const canonical = speakingDoc.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe('https://bynoor.io/speaking/');

    const title = speakingDoc.querySelector('title').textContent;
    const desc = speakingDoc.querySelector('meta[name="description"]').getAttribute('content');
    expect(title.length).toBeLessThanOrEqual(60);
    expect(desc.length).toBeGreaterThanOrEqual(50);
    expect(desc.length).toBeLessThanOrEqual(160);

    const schemas = Array.from(speakingDoc.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent)
    );
    expect(schemas.length).toBe(5);
    expect(schemas.map((s) => s['@type'])).toEqual([
      'ProfilePage',
      'Service',
      'ItemList',
      'FAQPage',
      'BreadcrumbList',
    ]);

    expect(speakingDoc.querySelector('section[lang="ar"][dir="rtl"]')).not.toBeNull();
    expect(speakingDoc.querySelector('main a[href="https://www.linkedin.com/in/mohnoor94"]')).not.toBeNull();
    expect(speakingDoc.querySelector('main a[href="https://www.instagram.com/bynoor.io"]')).not.toBeNull();
    expect(speakingDoc.querySelector('main a[href="https://cal.com/mohammad-noor"]')).not.toBeNull();
    expect(speakingDoc.querySelector('main a[href="mailto:hi@bynoor.io"]')).not.toBeNull();
    expect(speakingDoc.querySelector('main a[href="/connect/"]')).not.toBeNull();

    [
      'https://present.bynoor.io/first-website/',
      'https://present.bynoor.io/learn-right/',
      'https://present.bynoor.io/ai-swe-2026/',
      'https://present.bynoor.io/market/',
      'https://present.bynoor.io/interview/',
      'https://present.bynoor.io/java/',
    ].forEach((url) => {
      expect(speakingDoc.querySelector(`main a[href="${url}"]`)).not.toBeNull();
    });

    const redirects = readFileSync(resolve(__dirname, '../../dist/_redirects'), 'utf-8');
    expect(redirects).not.toMatch(/^\/speaking\s+/m);
  });
});

