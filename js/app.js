/* =========================================================
   MEA storefront — shared UI + page logic (static sample)
   ========================================================= */
(function () {
  "use strict";

  const PRODUCTS = window.MEA_PRODUCTS || [];
  const LOGO = window.MEA_LOGO || "MEA";
  const WHATSAPP = "923000000000"; // TODO: client's WhatsApp number
  const FREE_SHIP = 15000;
  const page = document.body.dataset.page || "";

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const img = (id, n = 0) => { const p = byId(id); return p ? p.images[Math.min(n, p.images.length - 1)] : ""; };
  const money = (n) => "Rs. " + Number(n).toLocaleString("en-PK");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };

  const ICON = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="M20 12H4m6-6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
    filter: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.3 4.2 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2Zm0 1.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1Z"/></svg>',
    fb: '<svg viewBox="0 0 24 24"><path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.7l.4-3.5H14Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.4V6.6a4.6 4.6 0 0 1-4.4-4.6Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  };

  /* ---------- product options ---------- */
  // a value is "M" or { label: "Raw Silk", add: 4000 }
  const optVal = (v) => (typeof v === "string"
    ? { label: v, add: 0, note: "", def: false }
    : { label: v.label, add: v.add || 0, note: v.note || "", def: !!v.default });
  const addOn = (p, sel) => (p.options || []).reduce((sum, o) => {
    const v = o.values.map(optVal).find((x) => x.label === sel[o.name]);
    return sum + (v ? v.add : 0);
  }, 0);
  const unitPrice = (p, sel) => p.price + addOn(p, sel);
  const optText = (sel) => Object.entries(sel).map(([k, v]) => `${k}: ${v}`).join(" · ");

  /* ---------- product card ---------- */
  function cardHTML(p, opts = {}) {
    const alt = p.images[1] ? `<img class="alt" src="${p.images[1]}" alt="" loading="lazy">` : "";
    const badge = !p.available
      ? '<span class="card__badge">Sold out</span>'
      : p.compare ? `<span class="card__badge card__badge--sale">-${Math.round((1 - p.price / p.compare) * 100)}%</span>`
      : p.tags.includes("new") ? '<span class="card__badge">New</span>' : "";
    const quick = p.available ? `<button type="button" class="card__plus" data-quick="${p.id}" aria-label="Quick shop ${esc(p.title)}"><span aria-hidden="true">+</span></button>` : "";
    return `<article class="card${p.available ? "" : " is-soldout"}${opts.reveal === false ? "" : " reveal"}">
      <div class="card__frame"><a class="card__media" href="product.html?id=${p.id}" aria-label="${esc(p.title)}">
        <img src="${p.images[0]}" alt="${esc(p.title)}" loading="lazy">${alt}${badge}
      </a>${quick}</div>
      <div class="card__info">
        <a class="card__title" href="product.html?id=${p.id}">${esc(p.title)}</a>
        <span class="card__fabric">${esc(p.fabric)}</span>
        <div class="price">${p.compare ? `<s>${money(p.compare)}</s><span class="sale">${money(p.price)}</span>` : `<span>${money(p.price)}</span>`}</div>
      </div>
    </article>`;
  }

  /* ---------- navigation (categories) ---------- */
  const fabricsIn = (tag) => [...new Set(PRODUCTS.filter((p) => !tag || p.tags.includes(tag)).map((p) => p.fabric))].sort();
  function navData() {
    const all = fabricsIn();
    const half = Math.ceil(all.length / 2);
    const fab = (tag) => (f) => [f, `shop.html?${tag ? "c=" + tag + "&" : ""}fabric=${encodeURIComponent(f)}`];
    return [
      { label: "New In", href: "shop.html?c=new",
        cols: [["Just landed", [["All New Arrivals", "shop.html?c=new"], ["New in Everyday", "shop.html?c=new&fabric="], ["Best Sellers", "shop.html?c=bestseller"], ["Shop All", "shop.html"]]]],
        cards: [["New Arrivals", "shop.html?c=new", "burgundy-vesper-set", 0], ["Best Sellers", "shop.html?c=bestseller", "mock-neck-set", 0]] },
      { label: "Everyday", href: "shop.html?c=everyday",
        cols: [["Everyday", [["Shop All Everyday", "shop.html?c=everyday"], ["New Arrivals", "shop.html?c=new"], ["Best Sellers", "shop.html?c=bestseller"]]], ["By fabric", fabricsIn("everyday").map(fab("everyday"))]],
        cards: [["Everyday Edit", "shop.html?c=everyday", "twill-reina-set", 0], ["Karandi", "shop.html?fabric=Karandi", "cognac-sable-set", 0]] },
      { label: "Evening", href: "shop.html?c=evening",
        cols: [["Evening", [["Shop All Evening", "shop.html?c=evening"], ["The Velvet Edit", "shop.html?fabric=Velvet"], ["Best Sellers", "shop.html?c=bestseller"]]], ["By fabric", fabricsIn("evening").map(fab("evening"))]],
        cards: [["The Velvet Edit", "shop.html?fabric=Velvet", "pink-tourmaline-french-velvet-scallop-set", 1], ["Evening", "shop.html?c=evening", "feroza-french-velvet-scallop-set", 0]] },
      { label: "Fabrics", href: "shop.html",
        cols: [["By fabric", all.slice(0, half).map(fab(""))], ["\u00a0", all.slice(half).map(fab(""))]],
        cards: [["Velvet", "shop.html?fabric=Velvet", "gold-topaz-french-velvet-scallop-set", 1], ["Karandi", "shop.html?fabric=Karandi", "karandi-sable-set", 0]] },
      { label: "Sale", href: "shop.html?c=sale", sale: true },
    ];
  }
  function navHTML() {
    return navData().map((n) => n.cols
      ? `<li class="has-mega"><a href="${n.href}">${n.label}</a>
          <div class="mega"><div class="container mega__inner mega__inner--cat">
            ${n.cols.map(([h, links]) => `<div><h4>${h}</h4><ul class="mega__links">${links.filter((l) => !/fabric=$/.test(l[1])).map(([t, u]) => `<li><a href="${u}">${esc(t)}</a></li>`).join("")}</ul></div>`).join("")}
            ${n.cols.length < 2 ? "<div></div>" : ""}
            ${n.cards.map(([t, u, id, i]) => `<a class="mega__card" href="${u}"><img src="${img(id, i)}" alt="" loading="lazy"><span>${esc(t)}</span></a>`).join("")}
          </div></div></li>`
      : `<li><a href="${n.href}" class="${n.sale ? "nav__sale" : ""}">${n.label}</a></li>`).join("");
  }
  function mobileNavHTML() {
    const items = navData();
    const root = items.map((n, i) => n.cols
      ? `<button type="button" class="mnav__row" data-sub="${i}"><span>${n.label}</span><i aria-hidden="true">›</i></button>`
      : `<a class="mnav__row${n.sale ? " nav__sale" : ""}" href="${n.href}"><span>${n.label}</span><i aria-hidden="true">›</i></a>`).join("");
    const panels = items.map((n, i) => n.cols ? `<div class="mnav__panel" data-panel="${i}" hidden>
        <button type="button" class="mnav__back" data-back><i aria-hidden="true">‹</i> ${n.label}</button>
        <a class="mnav__all" href="${n.href}">Shop all ${n.label.toLowerCase()}</a>
        ${n.cols.map(([h, links]) => `${h.trim() && h !== "\u00a0" ? `<p class="mnav__head">${h}</p>` : ""}${links.filter((l) => !/fabric=$/.test(l[1])).map(([t, u]) => `<a class="mnav__link" href="${u}">${esc(t)}</a>`).join("")}`).join("")}
        <div class="mnav__cards">${n.cards.map(([t, u, id, k]) => `<a href="${u}"><img src="${img(id, k)}" alt="" loading="lazy"><span>${esc(t)}</span></a>`).join("")}</div>
      </div>` : "").join("");
    return `<div class="mnav__root">${root}
        <div class="mnav__extra"><a href="index.html#story">Our Story</a><a href="#" data-toast="Customer accounts are switched on at launch.">Account</a><a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp us</a></div>
      </div>${panels}`;
  }

  /* ---------- layout: header / footer / drawers ---------- */
  function renderChrome() {
    const overlay = document.body.classList.contains("has-hero");
    const fabrics = [...new Set(PRODUCTS.map((p) => p.fabric))].sort();
    const headerHTML = `
    <div class="announce" role="region" aria-label="Announcements"><div class="announce__track">
      ${Array(2).fill('<span>Winter Edit \'26 is live</span><span>Free delivery across Pakistan on orders over Rs. 15,000</span><span>Easy exchanges within 7 days</span><span>Worldwide shipping available</span>').join("")}
    </div></div>
    <header class="header${overlay ? " header--overlay" : ""}" id="header">
      <div class="container header__inner">
        <div class="header__left">
          <button class="icon-btn menu-toggle" data-open="menu" aria-label="Open menu">${ICON.menu}</button>
          <ul class="nav">${navHTML()}</ul>
        </div>
        <a class="logo" href="index.html" aria-label="MEA home">${LOGO}</a>
        <div class="header__actions">
          <span class="currency">PKR | Rs</span>
          <button class="icon-btn" data-open="search" aria-label="Search">${ICON.search}</button>
          <a class="icon-btn hide-sm" href="#" data-toast="Customer accounts are switched on at launch." aria-label="Account">${ICON.user}</a>
          <button class="icon-btn" data-open="cart" aria-label="Shopping bag">${ICON.bag}<span class="bag-count" id="bagCount">0</span></button>
        </div>
      </div>
    </header>

    <div class="search" id="search" aria-hidden="true" data-lenis-prevent>
      <div class="container">
        <form class="search__bar" role="search" onsubmit="return false">
          ${ICON.search.replace("<svg", '<svg width="22" height="22" stroke="currentColor" fill="none" stroke-width="1.3"')}
          <input type="search" id="searchInput" placeholder="Search for sets, fabrics, colours…" autocomplete="off" aria-label="Search products">
          <button type="button" class="icon-btn" data-close aria-label="Close search">${ICON.close}</button>
        </form>
        <div id="searchResults"></div>
      </div>
    </div>

    <aside class="drawer drawer--left drawer--full" id="menu" aria-label="Menu">
      <div class="drawer__head"><a class="logo logo--sm" href="index.html" aria-label="MEA home">${LOGO}</a><button class="icon-btn" data-close aria-label="Close menu">${ICON.close}</button></div>
      <div class="drawer__body mnav" data-lenis-prevent>${mobileNavHTML()}</div>
      <div class="drawer__foot"><div class="socials" style="margin:0">
        <a href="#" aria-label="Instagram">${ICON.ig}</a><a href="#" aria-label="Facebook">${ICON.fb}</a><a href="#" aria-label="TikTok">${ICON.tt}</a>
      </div></div>
    </aside>

    <aside class="drawer drawer--right drawer--quick" id="quick" aria-label="Choose options">
      <div class="drawer__head"><h3>Choose options</h3><button class="icon-btn" data-close aria-label="Close">${ICON.close}</button></div>
      <div class="drawer__body" id="quickBody" data-lenis-prevent></div>
      <div class="drawer__foot" id="quickFoot"></div>
    </aside>

    <aside class="drawer drawer--right" id="cart" aria-label="Shopping bag">
      <div class="drawer__head"><h3>Your Bag</h3><button class="icon-btn" data-close aria-label="Close bag">${ICON.close}</button></div>
      <div class="drawer__body" id="cartBody" data-lenis-prevent></div>
      <div class="drawer__foot" id="cartFoot"></div>
    </aside>

    <div class="overlay" id="overlay"></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

    const footerHTML = `
    <section class="promise">
      <div class="promise__item reveal"><div class="promise__icon">${ICON.clock}</div><h3>Delivery Timeframe</h3><p>Ready-to-wear dispatches in 3–5 working days. Made-to-order in 2–3 weeks.</p><a class="link-underline" href="#" data-toast="Policy pages are added at launch.">Learn more</a></div>
      <div class="promise__item reveal"><div class="promise__icon">${ICON.card}</div><h3>Exchange &amp; Refund</h3><p>Changed your mind? Exchange unworn pieces within 7 days of delivery.</p><a class="link-underline" href="#" data-toast="Policy pages are added at launch.">Learn more</a></div>
      <div class="promise__item reveal"><div class="promise__icon">${ICON.box}</div><h3>Shipping &amp; Handling</h3><p>Free nationwide delivery over Rs. 15,000. We ship worldwide via DHL.</p><a class="link-underline" href="#" data-toast="Policy pages are added at launch.">Learn more</a></div>
    </section>
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <details class="fcol" open>
            <summary><h4>Contact Us</h4></summary>
            <address>
              <strong>Studio:</strong> Visits by appointment<br>
              <strong>Phone:</strong> +92 300 0000000<br>
              <strong>Email:</strong> hello@mea.pk<br>
              <strong>Hours:</strong> Mon – Sat, 10am – 6pm PKT
            </address>
          </details>
          <details class="fcol" open>
            <summary><h4>MEA</h4></summary>
            <ul><li><a href="index.html#about">About MEA</a></li><li><a href="index.html#story">Our Story</a></li><li><a href="shop.html?c=new">New Arrivals</a></li><li><a href="shop.html?c=bestseller">Best Sellers</a></li><li><a href="index.html#journal">Journal</a></li><li><a href="#" data-toast="Gift cards are added at launch.">Gift Card</a></li></ul>
          </details>
          <details class="fcol" open>
            <summary><h4>Policies</h4></summary>
            <ul><li><a href="#" data-toast="Policy pages are added at launch.">Shipping &amp; Delivery</a></li><li><a href="#" data-toast="Policy pages are added at launch.">Exchange &amp; Refund</a></li><li><a href="#" data-toast="Policy pages are added at launch.">Privacy Policy</a></li><li><a href="#" data-toast="Policy pages are added at launch.">Terms &amp; Conditions</a></li><li><a href="#" data-toast="FAQs are added at launch.">FAQs</a></li></ul>
          </details>
          <div class="newsletter">
            <h4>Join the List</h4>
            <p>First look at new drops, restocks and private sales.</p>
            <form id="newsletter"><input type="email" required placeholder="Your email address" aria-label="Email address"><button type="submit">Subscribe</button></form>
            <div class="socials"><a href="#" aria-label="Instagram">${ICON.ig}</a><a href="#" aria-label="Facebook">${ICON.fb}</a><a href="#" aria-label="TikTok">${ICON.tt}</a></div>
          </div>
        </div>
        <div class="footer__brand"><a class="logo" href="index.html" aria-label="MEA home">${LOGO}</a><p>Everyday wear made to turn heads.</p></div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} MEA. All rights reserved.</span>
          <div class="payments"><span>Bank Transfer</span></div>
        </div>
      </div>
    </footer>
    <a class="whatsapp" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.wa}</a>
    <div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo viewer" data-lenis-prevent>
      <div class="lb__top"><span class="lb__count"></span><button type="button" class="lb__close" aria-label="Close">${ICON.close}</button></div>
      <button type="button" class="lb__nav lb__prev" aria-label="Previous photo">${ICON.left}</button>
      <div class="lb__stage"><img class="lb__img" alt=""></div>
      <button type="button" class="lb__nav lb__next" aria-label="Next photo">${ICON.right}</button>
      <p class="lb__hint">Tap the photo to zoom</p>
    </div>
    <div class="modal" id="sizeModal" aria-hidden="true"><div class="modal__backdrop" data-close></div><div class="modal__box" data-lenis-prevent role="dialog" aria-label="Size guide">
      <button class="icon-btn modal__close" data-close aria-label="Close">${ICON.close}</button>
      <h3>Size Guide</h3><p class="note">All measurements are in inches, taken flat. Shirt length is measured from shoulder to hem, pants length from waist to hem. Standard lengths are pre-selected; pick another length if you need it shorter or longer.</p>
      <div class="guide-tabs" role="tablist"><button type="button" role="tab" data-guide="shirt" class="is-active">Shirt</button><button type="button" role="tab" data-guide="pants">Pants</button></div>
      <div class="table-wrap" data-chart="shirt"><table class="sizes-table"><thead><tr><th>Size</th><th>Shoulder</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Length</th></tr></thead><tbody>
        <tr><td>XS</td><td>13.5</td><td>18</td><td>16</td><td>19</td><td>44</td></tr>
        <tr><td>S</td><td>14</td><td>19</td><td>17</td><td>20</td><td>44</td></tr>
        <tr><td>S/M</td><td>14</td><td>20</td><td>18</td><td>21</td><td>45</td></tr>
        <tr><td>M</td><td>14.5</td><td>21</td><td>19</td><td>22</td><td>45</td></tr>
        <tr><td>M/L</td><td>15</td><td>22</td><td>20</td><td>23</td><td>45</td></tr>
        <tr><td>L</td><td>15.5</td><td>23.5</td><td>21.5</td><td>24.5</td><td>46</td></tr>
        <tr><td>XL</td><td>16</td><td>25</td><td>23</td><td>26</td><td>46</td></tr>
      </tbody></table></div>
      <div class="table-wrap" data-chart="pants" hidden><table class="sizes-table"><thead><tr><th>Size</th><th>Waist</th><th>Hip</th><th>Thigh</th><th>Hem</th><th>Length</th></tr></thead><tbody>
        <tr><td>XS</td><td>12</td><td>18</td><td>11.5</td><td>5.5</td><td>36</td></tr>
        <tr><td>S</td><td>13</td><td>20</td><td>12</td><td>5.5</td><td>36</td></tr>
        <tr><td>S/M</td><td>13.5</td><td>20.5</td><td>12.5</td><td>6</td><td>36</td></tr>
        <tr><td>M</td><td>14</td><td>21</td><td>13</td><td>6</td><td>37</td></tr>
        <tr><td>M/L</td><td>14.5</td><td>22</td><td>13.5</td><td>6.5</td><td>37</td></tr>
        <tr><td>L</td><td>15.5</td><td>24</td><td>14</td><td>7</td><td>37</td></tr>
        <tr><td>XL</td><td>16.5</td><td>26</td><td>15</td><td>7.5</td><td>38</td></tr>
      </tbody></table></div>
    </div></div>`;

    document.body.insertAdjacentHTML("afterbegin", headerHTML);
    document.body.insertAdjacentHTML("beforeend", footerHTML);
  }

  /* ---------- smooth scroll (Lenis) ---------- */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;
  const scrollFns = [];
  // page position of an anchor target, measured from the real scroll position, minus the header
  const anchorY = (el) => el.getBoundingClientRect().top + scrollY - ($("#header") ? $("#header").offsetHeight : 0);
  function initSmooth() {
    if (!reduceMotion && window.Lenis) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", () => scrollFns.forEach((f) => f()));
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    } else {
      addEventListener("scroll", () => scrollFns.forEach((f) => f()), { passive: true });
    }
    // in-page anchors glide to their section
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash || url.hash === "#") return;
      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();
      close();
      if (lenis) { lenis.resize(); lenis.scrollTo(anchorY(target), { duration: 1.4 }); }
      else target.scrollIntoView({ behavior: "smooth" });
    });
    // arriving with a hash from another page
    if (location.hash && document.querySelector(location.hash)) {
      const jump = () => {
        const y = anchorY(document.querySelector(location.hash));
        if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); }
        else scrollTo(0, y);
      };
      setTimeout(jump, 60);
      if (document.readyState === "complete") setTimeout(jump, 300);
      else addEventListener("load", () => setTimeout(jump, 50));
    }
  }

  /* ---------- parallax ---------- */
  function initParallax() {
    if (reduceMotion) return;
    const els = $$("[data-parallax]");
    if (!els.length) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      els.forEach((el) => {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) return;
        const room = box.height * 0.055; // scale(1.12) leaves ~6% spare on each side
        const shift = Math.max(-room, Math.min(room, (box.top + box.height / 2 - vh / 2) * parseFloat(el.dataset.parallax)));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.12)`;
      });
    };
    scrollFns.push(() => { if (!ticking) { ticking = true; requestAnimationFrame(update); } });
    addEventListener("resize", update);
    update();
  }

  /* ---------- page transitions ---------- */
  function initTransitions() {
    requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
    addEventListener("pageshow", (e) => { if (e.persisted) document.documentElement.classList.remove("is-leaving"); });
    if (reduceMotion) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("data-toast")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      e.preventDefault();
      document.documentElement.classList.add("is-leaving");
      setTimeout(() => { location.href = a.href; }, 380);
    });
  }

  /* ---------- open / close panels ---------- */
  let openPanel = null;
  const isModal = (id) => id === "sizeModal";
  function openModal(id) {
    const el = document.getElementById(id);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
  }
  function closeModal() {
    const el = $(".modal.is-open");
    if (!el) return false;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (lenis && !openPanel) lenis.start();
    return true;
  }
  function open(id) {
    if (isModal(id)) return openModal(id);
    close();
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    if (id !== "search") $("#overlay").classList.add("is-open");
    if (id !== "search") { document.body.classList.add("no-scroll"); if (lenis) lenis.stop(); }
    openPanel = el;
    if (id === "search") setTimeout(() => $("#searchInput").focus(), 300);
    if (id === "cart") renderCart();
    if (id === "menu") showSub(null);
  }
  function showSub(i) {
    $$("#menu .mnav__panel").forEach((pnl) => (pnl.hidden = pnl.dataset.panel !== String(i)));
    const root = $("#menu .mnav__root");
    if (root) root.hidden = i !== null;
    const body = $("#menu .drawer__body");
    if (body) body.scrollTop = 0;
  }
  function close() {
    if (!openPanel) return;
    openPanel.classList.remove("is-open");
    openPanel.setAttribute("aria-hidden", "true");
    $("#overlay").classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (lenis) lenis.start();
    openPanel = null;
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, action) {
    const t = $("#toast");
    t.innerHTML = `<span>${esc(msg)}</span>` + (action ? `<button type="button">${esc(action.label)}</button>` : "");
    if (action) t.querySelector("button").onclick = () => { action.fn(); t.classList.remove("is-open"); };
    t.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-open"), 3600);
  }

  /* ---------- cart ---------- */
  let cart = store.get("mea_cart", [])
    .filter((i) => byId(i.id))
    .map((i) => (i.sel ? i : { id: i.id, qty: i.qty, sel: i.size ? { Size: i.size } : {} })); // older saved bags
  function saveCart() { store.set("mea_cart", cart); updateCount(); }
  function updateCount() {
    const n = cart.reduce((a, i) => a + i.qty, 0);
    const el = $("#bagCount");
    el.textContent = n;
    el.classList.toggle("has-items", n > 0);
  }
  function addToCart(id, sel = {}, qty = 1, opts = {}) {
    const p = byId(id);
    if (!p || !p.available) return;
    const key = JSON.stringify(sel);
    const ex = cart.find((i) => i.id === id && JSON.stringify(i.sel) === key);
    if (ex) ex.qty += qty; else cart.push({ id, sel, qty });
    saveCart();
    if (opts.checkout) { location.href = "checkout.html"; return; }
    open("cart");
    const first = $("#cartBody .cart-item");
    if (first) { const last = $$("#cartBody .cart-item").pop(); last.classList.add("is-new"); }
  }
  function renderCart() {
    const body = $("#cartBody"), foot = $("#cartFoot");
    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty"><p>Your bag is empty.</p><a class="btn" href="shop.html">Continue shopping</a></div>`;
      foot.innerHTML = "";
      return;
    }
    const total = cart.reduce((a, i) => a + unitPrice(byId(i.id), i.sel) * i.qty, 0);
    const left = Math.max(0, FREE_SHIP - total);
    body.innerHTML = `<div class="ship-meter">${left ? `You're <b>${money(left)}</b> away from free delivery` : "You've unlocked <b>free delivery</b>"}
      <div class="ship-meter__bar"><span style="width:${Math.min(100, (total / FREE_SHIP) * 100)}%"></span></div></div>` +
      cart.map((i, idx) => {
        const p = byId(i.id);
        return `<div class="cart-item">
          <a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="${esc(p.title)}"></a>
          <div><h4><a href="product.html?id=${p.id}">${esc(p.title)}</a></h4>
            <div class="meta">${Object.keys(i.sel).length ? esc(optText(i.sel)) + "<br>" : ""}${money(unitPrice(p, i.sel))}</div>
            <div class="cart-item__row">
              <div class="qty"><button type="button" data-qty="${idx}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button type="button" data-qty="${idx}" data-d="1" aria-label="Increase">+</button></div>
              <button type="button" class="remove" data-remove="${idx}">Remove</button>
            </div></div></div>`;
      }).join("");
    foot.innerHTML = `<div class="subtotal"><span>Subtotal</span><span>${money(total)}</span></div>
      <p class="note">Shipping & taxes calculated at checkout.</p>
      <a class="btn btn--solid btn--block" href="checkout.html">Checkout</a>
      <button type="button" class="btn btn--block btn--ghost" data-close>Continue shopping</button>`;
  }

  function optionsHTML(p) {
    return p.options.map((o, gi) => `
        <div class="opt" data-g="${gi}">
          <div class="pdp__label"><span>${esc(o.name)}: <b class="opt__sel">Select</b></span>${o.guide ? `<button type="button" data-open="sizeModal" data-guide="${o.guide}">Size guide</button>` : ""}</div>
          <div class="${o.type === "size" ? "sizes" : o.type === "length" ? "sizes lengths" : "opt-choices"}">${o.values.map(optVal).map((v) => `<button type="button" data-v="${esc(v.label)}">${esc(v.label)}${o.type === "length" && v.note ? `<small>${esc(v.note)}</small>` : ""}${v.add && o.type !== "size" && o.type !== "length" ? `<small>+ ${money(v.add)}</small>` : ""}</button>`).join("")}</div>
        </div>`).join("");
  }
  // Wires the option buttons inside root; returns the live selection and a validator.
  function bindOptions(root, p, onChange) {
    const sel = {};
    const choose = (g, b) => {
      const o = p.options[+g.dataset.g], v = o.values.map(optVal).find((x) => x.label === b.dataset.v);
      sel[o.name] = v.label;
      $$("button[data-v]", g).forEach((x) => x.classList.toggle("is-active", x === b));
      $(".opt__sel", g).textContent = v.label + (v.note ? ` (${v.note})` : "") + (v.add ? ` (+ ${money(v.add)})` : "");
      g.classList.remove("is-missing");
      if (onChange) onChange();
    };
    $$(".opt", root).forEach((g) => {
      g.addEventListener("click", (e) => { const b = e.target.closest("button[data-v]"); if (b) choose(g, b); });
      const def = p.options[+g.dataset.g].values.map(optVal).find((v) => v.def);
      if (def) choose(g, $$("button[data-v]", g).find((b) => b.dataset.v === def.label));
    });
    const validate = () => {
      const gi = p.options.findIndex((o) => !sel[o.name]);
      if (gi > -1) {
        const g = $(`.opt[data-g="${gi}"]`, root), box = g.lastElementChild;
        g.classList.add("is-missing");
        box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
        g.scrollIntoView({ block: "center", behavior: "smooth" });
        toast(`Please select ${p.options[gi].name.toLowerCase()}`);
        return null;
      }
      return Object.fromEntries(p.options.map((o) => [o.name, sel[o.name]]));
    };
    return { sel, validate };
  }

  /* ---------- full-screen photo viewer ---------- */
  const lb = { imgs: [], i: 0, zoom: false };
  function lbZoom(on, x, y) {
    lb.zoom = on;
    const im = $("#lb .lb__img");
    $("#lb .lb__stage").classList.toggle("is-zoom", on);
    if (on && x != null) {
      const r = im.getBoundingClientRect();
      im.style.transformOrigin = `${((x - r.left) / r.width) * 100}% ${((y - r.top) / r.height) * 100}%`;
    }
    if (!on) im.style.transformOrigin = "50% 50%";
  }
  function lbShow(i) {
    lb.i = (i + lb.imgs.length) % lb.imgs.length;
    lbZoom(false);
    $("#lb .lb__img").src = lb.imgs[lb.i];
    $("#lb .lb__count").textContent = `${lb.i + 1} / ${lb.imgs.length}`;
    $$("#lb .lb__nav").forEach((b) => (b.hidden = lb.imgs.length < 2));
  }
  function openLightbox(imgs, i = 0) {
    lb.imgs = imgs;
    const el = $("#lb");
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-open"));
    document.body.classList.add("no-scroll");
    if (lenis) lenis.stop();
    lbShow(i);
    $("#lb .lb__close").focus({ preventScroll: true });
  }
  function closeLightbox() {
    const el = $("#lb");
    if (!el || el.hidden) return false;
    el.classList.remove("is-open");
    setTimeout(() => { el.hidden = true; }, 250);
    if (!openPanel) { document.body.classList.remove("no-scroll"); if (lenis) lenis.start(); }
    return true;
  }
  function bindLightbox() {
    const el = $("#lb"), st = $(".lb__stage", el), im = $(".lb__img", el);
    $(".lb__close", el).onclick = closeLightbox;
    $(".lb__prev", el).onclick = () => lbShow(lb.i - 1);
    $(".lb__next", el).onclick = () => lbShow(lb.i + 1);
    // tap/click the photo to zoom in where you tapped; tap the dark area to close
    st.addEventListener("click", (e) => {
      if (e.target !== im) { if (lb.zoom) lbZoom(false); else closeLightbox(); return; }
      lbZoom(!lb.zoom, e.clientX, e.clientY);
    });
    const pan = (x, y) => {
      const r = st.getBoundingClientRect();
      im.style.transformOrigin = `${((x - r.left) / r.width) * 100}% ${((y - r.top) / r.height) * 100}%`;
    };
    st.addEventListener("mousemove", (e) => { if (lb.zoom) pan(e.clientX, e.clientY); });
    // touch: swipe to change photo, swipe down to close, drag to look around while zoomed
    let sx = null, sy = null;
    st.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    st.addEventListener("touchmove", (e) => { if (lb.zoom) pan(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    st.addEventListener("touchend", (e) => {
      if (sx === null || lb.zoom) { sx = null; return; }
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbShow(lb.i + (dx < 0 ? 1 : -1));
      else if (dy > 90) closeLightbox();
      sx = null;
    });
    document.addEventListener("keydown", (e) => {
      if (el.hidden) return;
      if (e.key === "ArrowRight") lbShow(lb.i + 1);
      if (e.key === "ArrowLeft") lbShow(lb.i - 1);
    });
  }

  /* ---------- quick shop panel ---------- */
  function openQuick(id) {
    const p = byId(id);
    if (!p || !p.available) return;
    let qty = 1;
    $("#quickBody").innerHTML = `
      <div class="quick__gallery">${p.images.map((src, i) => `<img src="${src}" alt="${esc(p.title)} ${i + 1}" ${i > 1 ? 'loading="lazy"' : ""}>`).join("")}</div>
      <div class="quick__info">
        <span class="eyebrow">${esc(p.fabric)}</span>
        <h4 class="quick__title">${esc(p.title)}</h4>
        <div class="pdp__price" id="quickPrice"></div>
        ${optionsHTML(p)}
        <a class="link-underline" href="product.html?id=${p.id}">View full details</a>
      </div>`;
    $("#quickFoot").innerHTML = `
      <div class="pdp__buy">
        <div class="qty"><button type="button" data-qd="-1" aria-label="Decrease">−</button><span id="quickQty">1</span><button type="button" data-qd="1" aria-label="Increase">+</button></div>
        <button type="button" class="btn btn--solid" id="quickAdd">Add to bag</button>
      </div>
      <button type="button" class="btn btn--block" id="quickBuy">Buy it now</button>`;
    const refresh = () => {
      const now = p.price + addOn(p, opts.sel);
      $("#quickPrice").innerHTML = p.compare ? `<span class="sale">${money(now)}</span><s>${money(p.compare + addOn(p, opts.sel))}</s>` : money(now);
      $("#quickAdd").textContent = `Add to bag · ${money(now * qty)}`;
    };
    $$("#quickBody .quick__gallery img").forEach((im, i) => im.addEventListener("click", () => openLightbox(p.images, i)));
    let opts;
    opts = bindOptions($("#quickBody"), p, () => opts && refresh());
    $$("#quickFoot [data-qd]").forEach((b) => (b.onclick = () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.qd)); $("#quickQty").textContent = qty; refresh(); }));
    $("#quickAdd").onclick = () => { const s = opts.validate(); if (s) addToCart(p.id, s, qty); };
    $("#quickBuy").onclick = () => { const s = opts.validate(); if (s) addToCart(p.id, s, qty, { checkout: true }); };
    refresh();
    open("quick");
  }

  function showGuide(which) {
    $$(".guide-tabs button").forEach((b) => b.classList.toggle("is-active", b.dataset.guide === which));
    $$("[data-chart]").forEach((c) => (c.hidden = c.dataset.chart !== which));
  }

  /* ---------- search ---------- */
  function renderSearch(q) {
    const box = $("#searchResults");
    q = q.trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<div class="search__hint"><span class="eyebrow" style="margin-right:6px">Popular</span>${["Velvet", "Karandi", "Kendall", "Burgundy", "Twill", "Kaftaan"].map((t) => `<button type="button" class="chip" data-q="${t}">${t}</button>`).join("")}</div>`;
      return;
    }
    const hits = PRODUCTS.filter((p) => (p.title + " " + p.fabric + " " + p.details.join(" ")).toLowerCase().includes(q));
    box.innerHTML = hits.length
      ? `<div class="search__results">${hits.slice(0, 10).map((p) => cardHTML(p, { reveal: false })).join("")}</div>`
      : `<p class="search__empty">No results for “${esc(q)}”. Try a fabric or colour.</p>`;
  }

  /* ---------- global events ---------- */
  function bindGlobal() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open],[data-close],[data-add],[data-qty],[data-remove],[data-toast],[data-q],[data-guide],[data-quick],[data-sub],[data-back],#overlay");
      if (!t) return;
      if (t.dataset.open) { e.preventDefault(); open(t.dataset.open); if (t.dataset.guide) showGuide(t.dataset.guide); }
      else if (t.dataset.guide) showGuide(t.dataset.guide);
      else if (t.dataset.quick) { e.preventDefault(); openQuick(t.dataset.quick); }
      else if (t.dataset.sub) showSub(t.dataset.sub);
      else if (t.hasAttribute("data-back")) showSub(null);
      else if (t.hasAttribute("data-close") && t.closest(".modal")) closeModal();
      else if (t.hasAttribute("data-close") || t.id === "overlay") close();
      else if (t.dataset.add) { e.preventDefault(); addToCart(t.dataset.add, JSON.parse(t.dataset.sel || "{}")); }
      else if (t.dataset.qty) { const i = cart[+t.dataset.qty]; i.qty += +t.dataset.d; if (i.qty < 1) cart.splice(+t.dataset.qty, 1); saveCart(); renderCart(); }
      else if (t.dataset.remove) { cart.splice(+t.dataset.remove, 1); saveCart(); renderCart(); }
      else if (t.dataset.toast) { e.preventDefault(); toast(t.dataset.toast); }
      else if (t.dataset.q) { $("#searchInput").value = t.dataset.q; renderSearch(t.dataset.q); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !closeLightbox() && !closeModal()) close(); });
    // footer columns fold into accordions on phones
    if (matchMedia("(max-width: 760px)").matches) $$(".fcol").forEach((d) => d.removeAttribute("open"));
    $("#searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
    renderSearch("");
    $("#newsletter").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast("Thank you. You're on the list."); });

    const header = $("#header");
    if (header.classList.contains("header--overlay")) {
      const onScroll = () => header.classList.toggle("is-solid", scrollY > 40);
      scrollFns.push(onScroll);
      onScroll();
    }
    // tuck the header away when scrolling down, bring it back when scrolling up
    let lastY = scrollY;
    scrollFns.push(() => {
      const y = scrollY;
      const hide = y > lastY && y > 400 && !openPanel;
      header.classList.toggle("is-hidden", hide);
      document.documentElement.classList.toggle("header-hidden", hide);
      lastY = y;
    });
  }

  /* ---------- reveal on scroll ---------- */
  let io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((entries) => {
      // stagger items that enter together
      entries.filter((en) => en.isIntersecting).forEach((en, i) => {
        en.target.style.transitionDelay = `${Math.min(i, 6) * 90}ms`;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
        setTimeout(() => { en.target.style.transitionDelay = ""; }, 1600);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal:not(.is-in)").forEach((el) => io.observe(el));
  }

  /* ---------- carousels ---------- */
  function bindCarousels() {
    $$("[data-carousel]").forEach((c) => {
      const track = $(".carousel__track", c);
      const nav = document.querySelector(`[data-carousel-nav="${c.dataset.carousel}"]`);
      if (!nav) return;
      const [prev, next] = $$(".arrow", nav);
      const step = () => track.firstElementChild.getBoundingClientRect().width + 16;
      prev.onclick = () => track.scrollBy({ left: -step() });
      next.onclick = () => track.scrollBy({ left: step() });
      const update = () => {
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      };
      track.addEventListener("scroll", update, { passive: true });
      addEventListener("resize", update);
      update();
    });
  }

  /* =========================================================
     HOME
     ========================================================= */
  function initHome() {
    // hero slideshow
    const hs = $("#hero");
    if (hs) {
      const slides = $$(".hs__slide", hs), dotsBox = $(".hs__dots", hs);
      dotsBox.innerHTML = slides.map((_, i) => `<button type="button" role="tab" aria-label="Slide ${i + 1}" class="${i ? "" : "is-active"}"><span></span></button>`).join("");
      const dots = $$("button", dotsBox);
      let cur = 0, timer = null;
      const go = (i) => {
        slides[cur].classList.remove("is-active"); slides[cur].setAttribute("aria-hidden", "true"); dots[cur].classList.remove("is-active");
        cur = (i + slides.length) % slides.length;
        slides[cur].classList.add("is-active"); slides[cur].removeAttribute("aria-hidden");
        void dots[cur].offsetWidth; dots[cur].classList.add("is-active");
        restart();
      };
      const restart = () => { clearTimeout(timer); if (!reduceMotion) timer = setTimeout(() => go(cur + 1), 6000); };
      dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
      $$("[data-hs]", hs).forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.hs)));
      hs.addEventListener("mouseenter", () => clearTimeout(timer));
      hs.addEventListener("mouseleave", restart);
      let x0 = null;
      hs.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      hs.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
      restart();
    }

    // new arrivals with tabs
    const renderNew = (tab) => {
      const list = PRODUCTS.filter((p) => p.tags.includes("new") && p.available && (tab === "all" || p.tags.includes(tab)));
      const fill = tab === "all" ? list : list.concat(PRODUCTS.filter((p) => p.available && p.tags.includes(tab) && !list.includes(p)));
      $("#newGrid").innerHTML = fill.slice(0, 8).map((p) => cardHTML(p, { reveal: false })).join("");
    };
    $$(".tabs .tab").forEach((t) => t.addEventListener("click", () => {
      $$(".tabs .tab").forEach((x) => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t ? "true" : "false"); });
      renderNew(t.dataset.tab);
    }));
    renderNew("all");

    // fabrics
    const fab = [["Velvet", "gold-topaz-french-velvet-scallop-set", 1], ["Karandi", "cognac-sable-set", 0], ["Twill", "twill-reina-set", 3], ["Crepe", "champagne-audrey-set", 1], ["Pashmina", "oxblood-ruelle-set", 0], ["Poly Lycra", "kendall-set-in-cobalt", 0]];
    $("#fabricTrack").innerHTML = fab.map(([f, id, n]) => `<a class="tile reveal" href="shop.html?fabric=${encodeURIComponent(f)}"><img src="${img(id, n)}" alt="${f}" loading="lazy"><div class="tile__label"><strong>${f}</strong><span>${PRODUCTS.filter((p) => p.fabric === f).length} styles</span></div></a>`).join("");

    // best sellers carousel
    $("#bestTrack").innerHTML = PRODUCTS.filter((p) => p.tags.includes("bestseller")).map((p) => cardHTML(p)).join("");

    // join the family
    const seen = [["@ayeshak", "kendall-set-in-white", 1], ["@zarabakes", "mallow-set", 3], ["@noor.styles", "espresso-mardana-kurta", 1], ["@hiba.r", "burgundy-kendall-set", 0], ["@sanaxo", "aubergine-marlow-set", 2], ["@mahamq", "cognac-sable-set", 3]];
    $("#seen").innerHTML = seen.map(([h, id, n]) => `<a href="product.html?id=${id}" class="reveal"><span class="seen__ring"><img src="${img(id, n)}" alt="${h} wearing MEA" loading="lazy"></span><span class="handle">${h}</span></a>`).join("");
  }

  /* =========================================================
     SHOP / COLLECTION
     ========================================================= */
  function initShop() {
    const COLL = {
      all: { t: "Shop All", d: "Every piece, every fabric: the complete MEA wardrobe.", hero: ["burgundy-kendall-set", 0] },
      new: { t: "New Arrivals", d: "Fresh from the atelier. The Winter '26 drop.", hero: ["olive-vesper-set", 0] },
      bestseller: { t: "Best Sellers", d: "The sets you keep coming back for.", hero: ["mock-neck-set", 0] },
      everyday: { t: "Everyday Wear", d: "Easy, considered sets for the everyday.", hero: ["karandi-sable-set", 0] },
      evening: { t: "Evening Wear", d: "Velvet, organza and colour, made for after dark.", hero: ["feroza-french-velvet-scallop-set", 0] },
      sale: { t: "Sale", d: "Selected pieces at special prices, while sizes last.", hero: ["oxblood-ruelle-set", 1] },
    };
    const fabrics = [...new Set(PRODUCTS.map((p) => p.fabric))].sort();
    const state = {
      c: COLL[params.get("c")] ? params.get("c") : "all",
      fabrics: params.get("fabric") ? [params.get("fabric")] : [],
      inStock: false, min: "", max: "",
      sort: "featured",
      cols: store.get("mea_cols", 4),
    };

    // filters drawer
    document.body.insertAdjacentHTML("beforeend", `
      <aside class="drawer drawer--left" id="filters" aria-label="Filters">
        <div class="drawer__head"><h3>Filters</h3><button class="icon-btn" data-close aria-label="Close filters">${ICON.close}</button></div>
        <div class="drawer__body" data-lenis-prevent>
          <div class="filter-group"><h4>Fabric</h4>${fabrics.map((f) => `<label class="check"><input type="checkbox" name="fabric" value="${f}">${f}<em>${PRODUCTS.filter((p) => p.fabric === f).length}</em></label>`).join("")}</div>
          <div class="filter-group"><h4>Availability</h4><label class="check"><input type="checkbox" id="fStock">In stock only</label></div>
          <div class="filter-group"><h4>Price (Rs.)</h4><div class="range-row"><input type="number" id="fMin" placeholder="Min" min="0" inputmode="numeric"><input type="number" id="fMax" placeholder="Max" min="0" inputmode="numeric"></div></div>
        </div>
        <div class="drawer__foot" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <button type="button" class="btn" id="fClear">Clear</button><button type="button" class="btn btn--solid" data-close id="fApply">Show results</button>
        </div>
      </aside>`);

    const setBanner = () => {
      const fabOnly = state.c === "all" && state.fabrics.length === 1;
      const meta = COLL[state.c];
      $("#bannerTitle").textContent = fabOnly ? state.fabrics[0] : meta.t;
      $("#bannerText").textContent = fabOnly ? `Our ${state.fabrics[0].toLowerCase()} pieces, chosen for how they fall and how they feel.` : meta.d;
      $("#bannerCrumb").textContent = fabOnly ? state.fabrics[0] : meta.t;
      const heroP = fabOnly ? PRODUCTS.find((p) => p.fabric === state.fabrics[0]) : byId(meta.hero[0]);
      $("#bannerImg").src = heroP ? heroP.images[fabOnly ? Math.min(1, heroP.images.length - 1) : meta.hero[1]] : "";
      document.title = `${$("#bannerTitle").textContent} | MEA`;
    };

    $("#tabs").innerHTML = Object.entries(COLL).map(([k, v]) => `<a class="chip${k === state.c ? " is-active" : ""}" href="shop.html${k === "all" ? "" : "?c=" + k}">${v.t}</a>`).join("");

    const render = () => {
      let list = PRODUCTS.filter((p) => state.c === "all" || (state.c === "sale" ? !!p.compare : p.tags.includes(state.c)));
      if (state.fabrics.length) list = list.filter((p) => state.fabrics.includes(p.fabric));
      if (state.inStock) list = list.filter((p) => p.available);
      if (state.min !== "") list = list.filter((p) => p.price >= +state.min);
      if (state.max !== "") list = list.filter((p) => p.price <= +state.max);
      const s = state.sort;
      if (s === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (s === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (s === "newest") list.sort((a, b) => b.created.localeCompare(a.created));
      else if (s === "az") list.sort((a, b) => a.title.localeCompare(b.title));
      else list.sort((a, b) => (b.available - a.available));

      $("#count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
      const grid = $("#shopGrid");
      grid.className = "grid" + (state.cols === 3 ? " grid--3" : state.cols === 2 ? " grid--2" : "");
      grid.innerHTML = list.length ? list.map((p) => cardHTML(p)).join("")
        : "";
      $("#empty").hidden = !!list.length;
      $$(".view-toggle button").forEach((b) => b.classList.toggle("is-active", +b.dataset.cols === state.cols));
      const active = state.fabrics.length + (state.inStock ? 1 : 0) + (state.min !== "" || state.max !== "" ? 1 : 0);
      $("#filterCount").textContent = active ? `(${active})` : "";
      $("#activeChips").innerHTML = [
        ...state.fabrics.map((f) => `<button type="button" class="chip is-active" data-rm-fabric="${f}">${f} ✕</button>`),
        state.inStock ? '<button type="button" class="chip is-active" data-rm="stock">In stock ✕</button>' : "",
        state.min !== "" || state.max !== "" ? `<button type="button" class="chip is-active" data-rm="price">Rs. ${state.min || 0} – ${state.max || "∞"} ✕</button>` : "",
      ].join("");
      setBanner();
      observeReveals();
    };

    const syncInputs = () => {
      $$('#filters input[name="fabric"]').forEach((i) => (i.checked = state.fabrics.includes(i.value)));
      $("#fStock").checked = state.inStock; $("#fMin").value = state.min; $("#fMax").value = state.max;
    };
    $("#filters").addEventListener("change", () => {
      state.fabrics = $$('#filters input[name="fabric"]:checked').map((i) => i.value);
      state.inStock = $("#fStock").checked; state.min = $("#fMin").value; state.max = $("#fMax").value;
      render();
    });
    $("#fClear").onclick = () => { state.fabrics = []; state.inStock = false; state.min = state.max = ""; syncInputs(); render(); };
    $("#activeChips").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.rmFabric) state.fabrics = state.fabrics.filter((f) => f !== b.dataset.rmFabric);
      if (b.dataset.rm === "stock") state.inStock = false;
      if (b.dataset.rm === "price") state.min = state.max = "";
      syncInputs(); render();
    });
    $("#sort").onchange = (e) => { state.sort = e.target.value; render(); };
    $$(".view-toggle button").forEach((b) => b.onclick = () => { state.cols = +b.dataset.cols; store.set("mea_cols", state.cols); render(); });
    $("#resetAll").onclick = () => $("#fClear").click();
    syncInputs(); render();
  }

  /* =========================================================
     PRODUCT
     ========================================================= */
  function initProduct() {
    const p = byId(params.get("id")) || PRODUCTS[0];
    document.title = `${p.title} | MEA`;
    let qty = 1, active = 0;
    let sel = {};
    const details = p.details.filter((d) => !/^model/i.test(d));
    const model = p.details.find((d) => /^model/i.test(d));
    const rest = PRODUCTS.filter((x) => x.id !== p.id);
    const related = [...rest.filter((x) => x.fabric === p.fabric), ...rest.filter((x) => x.fabric !== p.fabric)].slice(0, 8);

    $("#pdp").innerHTML = `
      <div class="gallery">
        <div class="gallery__thumbs">${p.images.map((s, i) => `<button type="button" class="${i ? "" : "is-active"}" data-i="${i}" aria-label="Image ${i + 1}"><img src="${s}" alt=""></button>`).join("")}</div>
        <div>
          <div class="gallery__main" id="gMain"><div class="gallery__scroller" id="gScroll">${p.images.map((s, i) => `<img src="${s}" alt="${esc(p.title)} — image ${i + 1}" ${i ? 'loading="lazy"' : ""}>`).join("")}</div>
            <button type="button" class="gallery__zoom" id="gZoom" aria-label="View photo full screen">${ICON.search}</button>
            ${p.compare ? '<span class="gallery__badge">Sale</span>' : ""}</div>
          <div class="gallery__dots">${p.images.map((_, i) => `<span class="${i ? "" : "is-active"}"></span>`).join("")}</div>
        </div>
      </div>
      <div class="pdp__info">
        <nav class="crumbs"><a href="index.html">Home</a><span>/</span><a href="shop.html?fabric=${encodeURIComponent(p.fabric)}">${esc(p.fabric)}</a><span>/</span>${esc(p.title)}</nav>
        <span class="eyebrow">${esc(p.fabric)}${p.tags.includes("new") ? " · New In" : ""}</span>
        <h1 class="pdp__title" style="margin-top:12px">${esc(p.title)}</h1>
        <div class="pdp__price" id="pdpPrice"></div>
        <p class="pdp__tax">Tax included. Shipping calculated at checkout.</p>
        ${p.available ? `
        ${optionsHTML(p)}
        <div class="pdp__buy">
          <div class="qty"><button type="button" id="qMinus" aria-label="Decrease">−</button><span id="qVal">1</span><button type="button" id="qPlus" aria-label="Increase">+</button></div>
          <button type="button" class="btn btn--solid" id="addBtn">Add to bag</button>
        </div>
        <button type="button" class="btn btn--block pdp__buynow" id="buyBtn">Buy it now</button>` : `
        <button type="button" class="btn btn--block" disabled style="margin-bottom:10px">Sold out</button>
        <button type="button" class="btn btn--solid btn--block" style="margin-bottom:10px" data-toast="We'll email you when it's back.">Notify me when available</button>`}
        <a class="btn btn--wa" id="waBtn" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">${ICON.wa} Order on WhatsApp</a>
        <div class="perks">
          <div>${ICON.truck}Free delivery over Rs. 15k</div>
          <div>${ICON.swap}7-day exchange</div>
          <div>${ICON.clock}Ships in 3–5 days</div>
        </div>
        <div class="accordion">
          <details open><summary>Description</summary><div class="acc-body"><ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>${model ? `<p style="margin:12px 0 0;color:var(--muted)">${esc(model)}</p>` : ""}</div></details>
          <details><summary>Fabric &amp; Care</summary><div class="acc-body"><ul><li>Dry clean recommended</li><li>Steam or iron on low heat, inside out</li><li>Store folded, away from direct sunlight</li><li>Slight colour variation may occur due to lighting and dyeing</li></ul></div></details>
          <details><summary>Delivery &amp; Exchange</summary><div class="acc-body"><ul><li>Ready-to-wear ships in 3–5 working days across Pakistan</li><li>International orders delivered in 7–10 working days via DHL</li><li>Exchanges accepted on unworn items within 7 days of delivery</li></ul></div></details>
        </div>
      </div>`;

    // gallery
    const main = $("#gMain"), scroller = $("#gScroll"), thumbs = $$(".gallery__thumbs button"), dots = $$(".gallery__dots span");
    const isDesk = () => matchMedia("(min-width: 861px)").matches;
    const show = (i) => {
      active = i;
      thumbs.forEach((t, j) => t.classList.toggle("is-active", j === i));
      $$("img", scroller).forEach((im, j) => (im.style.display = !isDesk() || j === i ? "" : "none"));
    };
    thumbs.forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
    show(0);
    addEventListener("resize", () => show(active));
    const current = () => (isDesk() ? active : Math.round(scroller.scrollLeft / scroller.clientWidth));
    main.addEventListener("click", () => openLightbox(p.images, current()));
    scroller.addEventListener("scroll", () => {
      const i = Math.round(scroller.scrollLeft / scroller.clientWidth);
      dots.forEach((d, j) => d.classList.toggle("is-active", j === i));
    }, { passive: true });

    // buy box: price, WhatsApp text and button follow the selected options
    const refresh = () => {
      const extra = addOn(p, sel), now = p.price + extra;
      $("#pdpPrice").innerHTML = p.compare ? `<span class="sale">${money(now)}</span><s>${money(p.compare + extra)}</s>` : money(now);
      const ordered = Object.fromEntries(p.options.filter((o) => sel[o.name]).map((o) => [o.name, sel[o.name]]));
      const chosen = Object.keys(ordered).length ? ` (${optText(ordered)})` : "";
      $("#waBtn").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi MEA, I'd like to order the ${p.title}${chosen}, quantity ${qty}.`)}`;
      if ($("#addBtn")) $("#addBtn").textContent = `Add to bag · ${money(now * qty)}`;
    };
    if (p.available) {
      const opts = bindOptions($("#pdp"), p, () => refresh());
      sel = opts.sel;
      const setQ = (n) => { qty = Math.max(1, Math.min(10, n)); $("#qVal").textContent = qty; refresh(); };
      $("#qMinus").onclick = () => setQ(qty - 1);
      $("#qPlus").onclick = () => setQ(qty + 1);
      $("#addBtn").onclick = () => { const s = opts.validate(); if (s) addToCart(p.id, s, qty); };
      $("#buyBtn").onclick = () => { const s = opts.validate(); if (s) addToCart(p.id, s, qty, { checkout: true }); };
    }
    refresh();

    $("#relatedTrack").innerHTML = related.map((x) => cardHTML(x)).join("");
  }

  /* =========================================================
     CHECKOUT (one page; Bank Transfer only)
     ========================================================= */
  function initCheckout() {
    const box = $("#checkoutGrid");
    const SHIPPING = 250;
    if (!cart.length) {
      box.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>Your bag is empty.</p><a class="btn btn--solid" href="shop.html">Continue shopping</a></div>`;
      return;
    }
    const subtotal = cart.reduce((a, i) => a + unitPrice(byId(i.id), i.sel) * i.qty, 0);
    const ship = subtotal >= FREE_SHIP ? 0 : SHIPPING;
    const total = subtotal + ship;
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const summary = `
      <div class="co-sum__items">${cart.map((i) => {
        const p = byId(i.id);
        return `<div class="co-item"><span class="co-item__img"><img src="${p.images[0]}" alt=""><b>${i.qty}</b></span>
          <div><strong>${esc(p.title)}</strong><small>${esc(optText(i.sel))}</small></div><span>${money(unitPrice(p, i.sel) * i.qty)}</span></div>`;
      }).join("")}</div>
      <div class="co-sum__row"><span>Subtotal · ${count} item${count === 1 ? "" : "s"}</span><span>${money(subtotal)}</span></div>
      <div class="co-sum__row"><span>Shipping</span><span>${ship ? money(ship) : "Free"}</span></div>
      <div class="co-sum__row co-sum__total"><span>Total</span><span><small>PKR</small> ${money(total)}</span></div>`;

    box.innerHTML = `
      <details class="co-sum co-sum--mobile"><summary><span>Show order summary</span><b>${money(total)}</b></summary>${summary}</details>
      <form class="co-form" id="coForm" novalidate>
        <fieldset><legend>Contact</legend>
          <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" required></label>
          <label class="field"><span>Mobile number</span><input type="tel" name="phone" autocomplete="tel" placeholder="03XX XXXXXXX" required pattern="[0-9+ ]{10,15}"></label>
          <label class="check"><input type="checkbox" name="news" checked> Email me with news and offers</label>
        </fieldset>
        <fieldset><legend>Delivery</legend>
          <label class="field"><span>Country</span><select name="country"><option>Pakistan</option><option>United Arab Emirates</option><option>United Kingdom</option><option>United States</option><option>Other</option></select></label>
          <div class="field-row">
            <label class="field"><span>First name</span><input name="first" autocomplete="given-name" required></label>
            <label class="field"><span>Last name</span><input name="last" autocomplete="family-name" required></label>
          </div>
          <label class="field"><span>Address</span><input name="address" autocomplete="street-address" required></label>
          <label class="field"><span>Apartment, suite, etc. (optional)</span><input name="address2"></label>
          <div class="field-row">
            <label class="field"><span>City</span><input name="city" autocomplete="address-level2" required></label>
            <label class="field"><span>Postal code (optional)</span><input name="postcode" autocomplete="postal-code" inputmode="numeric"></label>
          </div>
        </fieldset>
        <fieldset><legend>Shipping method</legend>
          <label class="radio is-active"><input type="radio" name="ship" checked><span>Standard delivery<small>3–5 working days across Pakistan</small></span><b>${ship ? money(ship) : "Free"}</b></label>
        </fieldset>
        <fieldset><legend>Payment</legend>
          <label class="radio is-active"><input type="radio" name="pay" checked><span>Bank Transfer<small>Transfer the total to our bank account after placing your order. Use your order number as the reference; your order ships once the payment is confirmed.</small></span></label>
        </fieldset>
        <button type="submit" class="btn btn--solid btn--block co-submit">Place order · ${money(total)}</button>
        <p class="note" style="text-align:center;margin-top:12px">Demo checkout: no order is sent and no payment is taken.</p>
      </form>
      <aside class="co-sum co-sum--desk" aria-label="Order summary">${summary}</aside>`;

    $("#coForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const bad = $$("input[required]", form).find((i) => !i.checkValidity());
      $$(".field", form).forEach((f) => f.classList.remove("is-bad"));
      if (bad) {
        bad.closest(".field").classList.add("is-bad");
        bad.focus();
        toast("Please complete the highlighted field");
        return;
      }
      const order = "MEA-" + String(Date.now()).slice(-5);
      const name = form.first.value.trim();
      cart = []; saveCart();
      box.innerHTML = `<div class="co-done">
        <span class="eyebrow">Order ${order}</span>
        <h2 class="display">Thank you, <span class="italic">${esc(name)}</span></h2>
        <p>Your order is reserved. Please transfer <b>${money(total)}</b> to the account below and use <b>${order}</b> as the reference. We'll confirm on WhatsApp and ship within 3–5 working days.</p>
        <div class="co-bank"><div><small>Bank</small>Bank name</div><div><small>Account title</small>MEA</div><div><small>Account number</small>0000 0000 0000</div><div><small>IBAN</small>PK00 XXXX 0000 0000 0000 0000</div></div>
        <div class="co-done__cta"><a class="btn btn--solid" href="shop.html">Continue shopping</a><a class="btn" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi MEA, I placed order " + order + " and will send the payment receipt.")}" target="_blank" rel="noopener">Send receipt on WhatsApp</a></div>
      </div>`;
      scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- boot ---------- */
  renderChrome();
  bindLightbox();
  initTransitions();
  bindGlobal();
  updateCount();
  if (page === "home") initHome();
  if (page === "shop") initShop();
  if (page === "product") initProduct();
  if (page === "checkout") initCheckout();
  bindCarousels();
  initSmooth();
  initParallax();
  observeReveals();
  window.MEA = { open, close, toast };
})();
