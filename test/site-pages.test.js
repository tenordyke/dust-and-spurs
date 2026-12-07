const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const notice = require('../lib/christmas-notice');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const toml = fs.readFileSync(path.join(__dirname, '..', 'netlify.toml'), 'utf8');

assert.strictEqual(html.includes('data:image'), false);
assert.ok(html.includes('img/prints/where-they-gather.jpg'));
assert.ok(html.includes('srcset="${base}-400.webp'));
assert.ok(html.includes('width="${p.w}"'));
assert.ok(html.includes('height="${p.h}"'));
assert.ok(html.includes('Fine art photograph by Alix Apperley.'));
assert.ok(html.includes('loading="${load}"'));
assert.ok(toml.includes('/img/*'));
assert.ok(toml.includes('max-age=31536000'));

assert.ok(html.includes('data-page="gifts"'));
assert.ok(html.includes('id="giftGrid"'));
assert.ok(html.includes('Western gifts, chosen with care.'));
assert.strictEqual(html.includes('A guide for October 30.'), false);
assert.strictEqual(html.includes('#/posters/${p.id}${suffix}'), false);
assert.strictEqual(html.includes('class="gift-list"'), false);
assert.ok(html.includes('href="#/posters/along-the-fence-line"'));
assert.ok(html.includes('href="#/posters/kindred/hanging"'));
assert.ok(html.includes('href="#/posters/prairie-watcher"'));
assert.ok(html.includes("card.classList.add('lit')"));
assert.ok(html.includes('.poster-card.lit'));

const nav = html.slice(html.indexOf('id="navlinks"'), html.indexOf('id="navToggle"'));
const navLabels = [...nav.matchAll(/>([^<]+)<\/a>/g)].map((match) => match[1]);
assert.deepStrictEqual(navLabels, ['Home', 'About', 'Collections', 'Posters', 'Book', 'Journal', 'Gifts', 'Gift Cards', 'Print Information', 'Contact']);

assert.ok(html.indexOf('id="homeGifts"') < html.indexOf('class="section welcome'));
const welcome = html.slice(html.indexOf('class="section welcome'), html.indexOf('id="featured"'));
assert.strictEqual(welcome.includes('Gifts under $125'), false);
assert.ok(welcome.includes('Dust &amp; Spurs Western Photography is a collection of fine art photographs inspired by the quiet moments that define the West.'));
assert.ok(welcome.includes('Rather than chasing spectacle, these images celebrate stillness, trust, texture, light, and the enduring connection between horses and the landscapes they call home.'));
assert.ok(welcome.includes('Whether you\'re a lifelong horse lover or simply drawn to timeless western art, I hope these photographs invite you to slow down, look a little closer, and discover the beauty that often exists in the quietest moments.'));
assert.strictEqual(html.includes("a fine art print isn't within reach for everyone"), false);
const homeGifts = html.slice(html.indexOf('id="homeGifts"'), html.indexOf('class="section welcome'));
assert.ok(homeGifts.includes('Along the Fence Line, standard poster, $49'));
assert.ok(homeGifts.includes('Hanging poster, $65'));
assert.ok(homeGifts.includes('Stories of the West book, $79'));
assert.ok(homeGifts.includes('Western Soul Journal, paperback, $15.22 on Amazon.ca (price set by Amazon, may change)'));
assert.ok(homeGifts.includes('eGift card, any amount'));
assert.ok(homeGifts.includes('href="#/gifts"'));

const gifts = html.slice(html.indexOf('id="gifts"'), html.indexOf('id="contact"'));
assert.ok(gifts.includes('assets/posters/along-the-fence-line.jpg'));
assert.ok(gifts.includes('>Standard poster, Along the Fence Line</h3>'));
assert.ok(gifts.includes('href="#/posters/along-the-fence-line">See this poster</a>'));
assert.strictEqual(gifts.includes('assets/posters/against-the-light.jpg'), false);
assert.ok(gifts.includes('assets/posters/kindred.jpg'));
assert.ok(gifts.includes('assets/book/front-cover.jpg'));
assert.ok(gifts.includes('assets/journal/alix-holding.jpg'));
assert.ok(gifts.includes('assets/gifts/egift-card.png'));
assert.strictEqual(gifts.includes('assets/og/dust-and-spurs.jpg'), false);
assert.ok(gifts.includes('Hangers are not pictured.'));
assert.ok(gifts.includes('Short on time? An eGift card arrives by email.'));
assert.ok(gifts.includes('>$49</p>'));
assert.ok(gifts.includes('>Hanging poster, Kindred</h3>'));
assert.ok(gifts.includes('>$65</p>'));
assert.ok(gifts.includes('>$79</p>'));
const amazonPrice = 'Paperback, $15.22 on Amazon.ca (price set by Amazon, may change)';
assert.ok(gifts.includes(amazonPrice));
const journal = html.slice(html.indexOf('id="journal"'), html.indexOf('id="gifts"'));
assert.ok(journal.includes(amazonPrice));
assert.strictEqual(fs.readFileSync(path.join(__dirname, '..', 'netlify', 'functions', 'checkout.js'), 'utf8').includes('15.22'), false);
assert.ok(gifts.includes('Along the Fence Line'));
assert.strictEqual(gifts.includes('Where Dust Settles'), false);
assert.ok(html.includes("parseHashRoute(location.hash, PAGES)"));
assert.ok(html.includes('buildAppUrl(location.search, location.hash, r, parts)'));
assert.ok(html.includes('historyAction(here, next, historyMode)'));
assert.ok(html.includes("navigate(routeFromHash(), 'replace')"));
assert.ok(html.includes("navigate(routeFromHash(), 'none')"));
assert.ok(html.includes("'gifts'"));

assert.ok(html.includes('id="cutoffBanner"'));
assert.strictEqual(html.includes('id="cutoffBanner" hidden'), false);
assert.ok(html.includes('id="cutoffBar"'));
assert.ok(html.includes('Christmas order-by dates'));
assert.ok(html.includes('>Show dates</button>'));
assert.ok(html.includes("route==='thank-you'"));
assert.ok(html.includes('christmasNoticeVisible(new Date())'));
assert.ok(html.includes('America/Regina'));
assert.ok(html.includes("quoteProvinces:['Quebec','Yukon','Northwest Territories','Nunavut']"));
assert.ok(html.includes('Nunavut, and the United States'));
assert.ok(html.includes("const CART_KEY='ds-cart'"));
assert.ok(html.includes('localStorage.getItem(CART_KEY)'));
assert.ok(html.includes('aria-label="Decrease quantity of ${attrText(c.title)}"'));
assert.ok(html.includes('aria-label="Remove ${attrText(c.title)}"'));
assert.ok(html.includes('Phone (optional, only used for delivery questions)'));
assert.ok(html.includes('Apartment, suite, or unit'));
assert.ok(html.includes('Your selection is still in the cart.'));
assert.strictEqual(html.includes('cart=[];renderCart();\n  showView(\'done\')'), false);
assert.strictEqual(html.includes('TODO-confirm: Holiday shipping cutoff.'), false);
assert.ok(html.includes('Christmas 2026 Ordering Deadlines'));
assert.ok(html.includes('Planning to give a little piece of the West this Christmas?'));
assert.ok(html.includes('To give your Dust &amp; Spurs order the best chance of arriving in time for Christmas, please place your order by the following dates:'));
assert.ok(html.includes('<span>December 1</span> Fine Art Prints, Framed Fine Art Prints, Canvas Prints'));
assert.ok(html.includes('<span>December 12</span> Dust &amp; Spurs: Stories of the West Hardcover Photography Book'));
assert.ok(html.includes('<span>December 14</span> Fine Art Posters, Hanging Posters'));
assert.ok(html.includes('<li data-deadline="2026-12-01"><span>December 1</span> Fine Art Prints, Framed Fine Art Prints, Canvas Prints</li>'));
assert.ok(html.includes('<li data-deadline="2026-12-12"><span>December 12</span> Dust &amp; Spurs: Stories of the West Hardcover Photography Book</li>'));
assert.ok(html.includes('<li data-deadline="2026-12-14"><span>December 14</span> Fine Art Posters, Hanging Posters</li>'));
assert.ok(html.includes('.cutoff li[hidden]{display:none;}'));
assert.ok(html.includes('deadlineCurrent('));
assert.ok(html.includes('anyDeadlineRemains('));

function cutoffScript(source) {
  const start = source.indexOf("const cutoffBanner=document.getElementById('cutoffBanner');");
  const end = source.indexOf("document.getElementById('cutoffToggle').addEventListener");
  assert.ok(start > 0);
  assert.ok(end > start);
  return source.slice(start, end);
}

function deadlineItem(deadline) {
  return {
    hidden: false,
    attributes: { 'data-deadline': deadline },
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name) ? this.attributes[name] : null;
    },
  };
}

function runCutoff(iso, route, options) {
  const items = [
    deadlineItem('2026-12-01'),
    deadlineItem('2026-12-12'),
    deadlineItem('2026-12-14'),
  ];
  const banner = {
    hidden: false,
    attributes: options && options.manuallyHidden ? { hidden: '' } : {},
    hasAttribute(name) {
      return Object.prototype.hasOwnProperty.call(this.attributes, name);
    },
    querySelectorAll(selector) {
      assert.strictEqual(selector, 'li[data-deadline]');
      return this.items;
    },
    items: items,
  };
  const bar = { hidden: true };
  const toggle = {
    textContent: 'Show dates',
    attributes: {},
    setAttribute(name, value) { this.attributes[name] = String(value); },
  };
  const slot = function () {
    return { children: [], appendChild(child) { this.children.push(child); return child; } };
  };
  const slots = {
    cutoffBanner: banner,
    cutoffBar: bar,
    cutoffToggle: toggle,
    cutoffHomeSlot: slot(),
    cutoffGiftsSlot: slot(),
    cutoffDock: slot(),
  };
  const fixed = new Date(iso).getTime();
  function Clock() {
    if (arguments.length === 0) return new Date(fixed);
    return new Date(...arguments);
  }
  Clock.now = function () { return fixed; };
  Clock.parse = Date.parse;
  Clock.UTC = Date.UTC;
  const context = {
    document: { getElementById(id) { return slots[id] || null; } },
    Date: Clock,
    christmasNoticeVisible: notice.christmasNoticeVisible,
    deadlineCurrent: notice.deadlineCurrent,
    anyDeadlineRemains: notice.anyDeadlineRemains,
  };
  vm.runInNewContext(cutoffScript(html) + '\nthis.syncCutoff = syncCutoff;\n', context);
  context.syncCutoff(route);
  return { items: items, banner: banner, bar: bar, toggle: toggle };
}

const dec1Evening = runCutoff('2026-12-02T05:59:00.000Z', 'home');
assert.strictEqual(dec1Evening.items[0].hidden, false);
assert.strictEqual(dec1Evening.items[1].hidden, false);
assert.strictEqual(dec1Evening.items[2].hidden, false);
assert.strictEqual(dec1Evening.banner.hidden, false);
assert.strictEqual(dec1Evening.bar.hidden, true);

const dec2Morning = runCutoff('2026-12-02T06:00:00.000Z', 'home');
assert.strictEqual(dec2Morning.items[0].hidden, true);
assert.strictEqual(dec2Morning.items[1].hidden, false);
assert.strictEqual(dec2Morning.items[2].hidden, false);
assert.strictEqual(dec2Morning.banner.hidden, false);

const dec7Home = runCutoff('2026-12-07T18:00:00.000Z', 'home');
assert.strictEqual(dec7Home.items[0].hidden, true);
assert.strictEqual(dec7Home.items[1].hidden, false);
assert.strictEqual(dec7Home.items[2].hidden, false);
assert.strictEqual(dec7Home.banner.hidden, false);
assert.strictEqual(dec7Home.bar.hidden, true);

const dec7Gifts = runCutoff('2026-12-07T18:00:00.000Z', 'gifts');
assert.strictEqual(dec7Gifts.items[0].hidden, true);
assert.strictEqual(dec7Gifts.banner.hidden, false);
assert.strictEqual(dec7Gifts.bar.hidden, true);

const dec7Other = runCutoff('2026-12-07T18:00:00.000Z', 'collections');
assert.strictEqual(dec7Other.items[0].hidden, true);
assert.strictEqual(dec7Other.items[1].hidden, false);
assert.strictEqual(dec7Other.banner.hidden, true);
assert.strictEqual(dec7Other.bar.hidden, false);
assert.strictEqual(dec7Other.toggle.textContent, 'Show dates');

const dec12Evening = runCutoff('2026-12-13T05:59:00.000Z', 'home');
assert.strictEqual(dec12Evening.items[0].hidden, true);
assert.strictEqual(dec12Evening.items[1].hidden, false);
assert.strictEqual(dec12Evening.items[2].hidden, false);
assert.strictEqual(dec12Evening.banner.hidden, false);

const dec13Morning = runCutoff('2026-12-13T06:00:00.000Z', 'home');
assert.strictEqual(dec13Morning.items[0].hidden, true);
assert.strictEqual(dec13Morning.items[1].hidden, true);
assert.strictEqual(dec13Morning.items[2].hidden, false);
assert.strictEqual(dec13Morning.banner.hidden, false);

const dec14Evening = runCutoff('2026-12-15T05:59:00.000Z', 'home');
assert.strictEqual(dec14Evening.items[2].hidden, false);
assert.strictEqual(dec14Evening.banner.hidden, false);
assert.strictEqual(dec14Evening.bar.hidden, true);

const dec15Morning = runCutoff('2026-12-15T06:00:00.000Z', 'collections');
assert.strictEqual(dec15Morning.items[0].hidden, true);
assert.strictEqual(dec15Morning.items[1].hidden, true);
assert.strictEqual(dec15Morning.items[2].hidden, true);
assert.strictEqual(dec15Morning.banner.hidden, true);
assert.strictEqual(dec15Morning.bar.hidden, true);

const christmasDay = runCutoff('2026-12-25T18:00:00.000Z', 'home');
assert.strictEqual(christmasDay.banner.hidden, true);
assert.strictEqual(christmasDay.bar.hidden, true);

const thankYou = runCutoff('2026-12-07T18:00:00.000Z', 'thank-you');
assert.strictEqual(thankYou.banner.hidden, true);
assert.strictEqual(thankYou.bar.hidden, true);

const held = runCutoff('2026-12-07T18:00:00.000Z', 'home', { manuallyHidden: true });
assert.strictEqual(held.banner.hidden, true);
assert.strictEqual(held.bar.hidden, true);

assert.ok(html.includes('These deadlines apply to orders shipped within Canada using standard shipping. Delivery times are estimates and may vary depending on location, production requirements, and holiday shipping conditions. Christmas delivery cannot be guaranteed.'));
assert.ok(html.includes('.cutoff[hidden]{display:none;}'));
assert.ok(html.includes('id="saleBanner" hidden'));
assert.ok(html.includes('id="saleBannerLink"'));
assert.ok(html.includes('id="saleBannerNote"'));
assert.ok(html.includes('src="/lib/holiday-sale.js"'));
assert.ok(html.indexOf('src="/lib/holiday-sale.js"') < html.indexOf('src="/lib/sale-banner.js"'));
assert.ok(html.includes('src="/lib/sale-banner.js"'));
assert.ok(html.includes('id="saleOff" hidden'));
assert.ok(html.includes('id="saleOffTotal"'));
assert.ok(html.includes('id="paySaleNote" hidden'));
assert.ok(html.includes('10% off is applied at checkout.'));
assert.ok(html.includes('holidaySaleQuote(cartListCents(), new Date())'));
assert.ok(html.includes('.subtotal[hidden],.sale-off[hidden],.ship-note[hidden]{display:none;}'));
assert.ok(html.includes('holidaySaleBanner(new Date()'));
assert.ok(html.includes("banner.hasAttribute('data-hold')"));
assert.ok(html.includes('syncSaleBanner(r)'));
assert.ok(html.includes('.sale-slim[hidden]{display:none;}'));

const forms = html.split('<form class="signup"').length - 1;
assert.strictEqual(forms, 2);
assert.strictEqual(html.includes('name="consent" checked'), false);
assert.ok(html.includes('name="company"'));
assert.ok(html.includes('Every email includes a way to unsubscribe.'));
assert.ok(html.includes('hello@dustandspurs.ca'));
assert.ok(html.includes('/.netlify/functions/signup'));

assert.strictEqual(html.includes('\u2014'), false);
assert.strictEqual(fs.readFileSync(path.join(__dirname, '..', 'netlify', 'functions', 'signup.js'), 'utf8').includes('\u2014'), false);

const analyticsJs = fs.readFileSync(path.join(__dirname, '..', 'lib', 'analytics.js'), 'utf8');
assert.strictEqual(analyticsJs.includes('\u2014'), false);
assert.strictEqual((html.match(/const GA_MEASUREMENT_ID = 'G-NTS2KXFME7';/g) || []).length, 1);
assert.strictEqual(html.includes("const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'"), false);
assert.ok(html.includes('Google Analytics to measure site visits.'));
assert.strictEqual(html.includes('src="https://www.googletagmanager.com'), false);
assert.ok(html.includes('installAnalytics(GA_MEASUREMENT_ID, document)'));
assert.ok(html.includes("ga('page_view'"));
assert.ok(html.includes("ga('view_item'"));
assert.ok(html.includes("ga('add_to_cart'"));
assert.ok(html.includes("ga('begin_checkout'"));
assert.ok(html.includes("sendPurchase(GA_MEASUREMENT_ID, window, r, location.search, location.hash, sessionStorage)"));
assert.ok(html.includes('Your IP address is anonymized.'));
assert.ok(html.includes('These cookies are not used for ads.'));
assert.ok(analyticsJs.includes('anonymize_ip: true'));
assert.ok(analyticsJs.includes('allow_google_signals: false'));
assert.ok(analyticsJs.includes('allow_ad_personalization_signals: false'));

const prints = fs.readdirSync(path.join(__dirname, '..', 'img', 'prints'));
assert.ok(prints.includes('where-they-gather.jpg'));
assert.ok(prints.includes('where-they-gather.webp'));
assert.ok(prints.includes('where-they-gather-400.jpg'));
assert.ok(prints.includes('where-they-gather-400.webp'));
assert.ok(prints.length >= 96 * 4);

console.log('site page tests passed');
