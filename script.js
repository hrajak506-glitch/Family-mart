// ========== products.js ==========
// Small helpers shared by the shop and the admin panel. Product data comes from the server.
const FM = (() => {
"use strict";
const categories = [
  ["vegetables","Vegetables"],["fruits","Fruits"],["staples","Staples"],["dairy","Dairy"],
  ["snacks","Snacks"],["oil","Oil & Masala"],["care","Personal Care"],["household","Household"]
];
// make user-typed text safe before adding it to HTML
const esc = text => String(text).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function thumb(pic, alt = "") {
  if (/^[a-z-]+$/.test(pic) || /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(pic)) {
    const src = pic.startsWith("data:") ? pic : window.FM_IMG[pic];
    return `<img class="thumb" src="${src}" alt="${esc(alt)}" draggable="false">`;
  }
  return `<span class="thumb" ${alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"'}>${esc(pic)}</span>`;
}
// one place for all server calls
async function api(path, method = "GET", body) {
  let response;
  try {
    response = await fetch(path, {method, headers: body ? {"Content-Type":"application/json"} : {}, body: body && JSON.stringify(body)});
  } catch { throw new Error("Cannot reach the server. Check that it is running."); }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(data.error || "Something went wrong"), {status: response.status, stock: data.stock});
  return data;
}
return {categories, esc, thumb, api};
})();

;
// ========== mock.js ==========
// PREVIEW ONLY: stands in for the server. Everything stays in this browser.
(() => {
const KEY = "fm-preview-db";
const seed = () => ({products: [{"id":1,"name":"Fresh Onion","brand":"Family Fresh","unit":"1 kg","mrp":40,"price":30,"cat":"vegetables","pic":"onion","stock":10,"section":"popular"},{"id":2,"name":"Aashirvaad Atta","brand":"Aashirvaad","unit":"5 kg","mrp":310,"price":275,"cat":"staples","pic":"atta","stock":10,"section":"popular"},{"id":3,"name":"Amul Milk","brand":"Amul","unit":"1 litre","mrp":64,"price":60,"cat":"dairy","pic":"milk","stock":10,"section":"popular"},{"id":4,"name":"Basmati Rice","brand":"Family Select","unit":"5 kg","mrp":425,"price":350,"cat":"staples","pic":"rice","stock":10,"section":"popular"},{"id":5,"name":"Tomato","brand":"Family Fresh","unit":"1 kg","mrp":40,"price":30,"cat":"vegetables","pic":"🍅","stock":10,"section":"fruits"},{"id":6,"name":"Potato","brand":"Family Fresh","unit":"1 kg","mrp":40,"price":35,"cat":"vegetables","pic":"🥔","stock":10,"section":"fruits"},{"id":7,"name":"Carrot","brand":"Family Fresh","unit":"500 g","mrp":36,"price":30,"cat":"vegetables","pic":"🥕","stock":10,"section":""},{"id":8,"name":"Capsicum","brand":"Family Fresh","unit":"500 g","mrp":55,"price":45,"cat":"vegetables","pic":"🫑","stock":4,"section":""},{"id":9,"name":"Apple","brand":"Family Fresh","unit":"1 kg","mrp":180,"price":144,"cat":"fruits","pic":"🍎","stock":10,"section":"fruits"},{"id":10,"name":"Banana","brand":"Family Fresh","unit":"1 dozen","mrp":60,"price":50,"cat":"fruits","pic":"🍌","stock":10,"section":"fruits"},{"id":11,"name":"Orange","brand":"Family Fresh","unit":"1 kg","mrp":90,"price":81,"cat":"fruits","pic":"🍊","stock":10,"section":""},{"id":12,"name":"Mango","brand":"Family Fresh","unit":"1 kg","mrp":200,"price":160,"cat":"fruits","pic":"🥭","stock":3,"section":""},{"id":13,"name":"Toor Dal","brand":"Family Select","unit":"1 kg","mrp":150,"price":128,"cat":"staples","pic":"🫘","stock":10,"section":""},{"id":14,"name":"Sugar","brand":"Family Select","unit":"1 kg","mrp":52,"price":48,"cat":"staples","pic":"🍚","stock":10,"section":"essentials"},{"id":15,"name":"Paneer","brand":"Family Dairy","unit":"200 g","mrp":105,"price":95,"cat":"dairy","pic":"🧀","stock":10,"section":"essentials"},{"id":16,"name":"Curd","brand":"Family Dairy","unit":"400 g","mrp":45,"price":40,"cat":"dairy","pic":"🥛","stock":10,"section":"essentials"},{"id":17,"name":"Butter","brand":"Family Dairy","unit":"100 g","mrp":68,"price":62,"cat":"dairy","pic":"🧈","stock":10,"section":"essentials"},{"id":18,"name":"Potato Chips","brand":"Crunchy Bite","unit":"90 g","mrp":30,"price":15,"cat":"snacks","pic":"🍟","stock":10,"section":"best"},{"id":19,"name":"Biscuits","brand":"Crunchy Bite","unit":"250 g","mrp":40,"price":35,"cat":"snacks","pic":"🍪","stock":10,"section":"best"},{"id":20,"name":"Namkeen","brand":"Crunchy Bite","unit":"400 g","mrp":110,"price":77,"cat":"snacks","pic":"🥨","stock":0,"section":""},{"id":21,"name":"Mustard Oil","brand":"Family Select","unit":"1 litre","mrp":170,"price":153,"cat":"oil","pic":"🫗","stock":10,"section":"best"},{"id":22,"name":"Turmeric Powder","brand":"Family Spice","unit":"200 g","mrp":70,"price":60,"cat":"oil","pic":"🟡","stock":10,"section":""},{"id":23,"name":"Red Chilli Powder","brand":"Family Spice","unit":"200 g","mrp":95,"price":80,"cat":"oil","pic":"🌶️","stock":10,"section":""},{"id":24,"name":"Bath Soap","brand":"Family Care","unit":"4 pack","mrp":140,"price":112,"cat":"care","pic":"🧼","stock":10,"section":""},{"id":25,"name":"Shampoo","brand":"Family Care","unit":"340 ml","mrp":260,"price":220,"cat":"care","pic":"🧴","stock":10,"section":"best"},{"id":26,"name":"Toothpaste","brand":"Family Care","unit":"150 g","mrp":110,"price":95,"cat":"care","pic":"🪥","stock":10,"section":""},{"id":27,"name":"Detergent Powder","brand":"Family Clean","unit":"1 kg","mrp":130,"price":85,"cat":"household","pic":"🧺","stock":10,"section":"household"},{"id":28,"name":"Dishwash Liquid","brand":"Family Clean","unit":"500 ml","mrp":125,"price":105,"cat":"household","pic":"🍽️","stock":10,"section":"household"},{"id":29,"name":"Floor Cleaner","brand":"Family Clean","unit":"1 litre","mrp":190,"price":143,"cat":"household","pic":"🧽","stock":10,"section":"household"},{"id":30,"name":"Toilet Cleaner","brand":"Family Clean","unit":"500 ml","mrp":115,"price":99,"cat":"household","pic":"🚽","stock":10,"section":"household"}], orders: [], users: [], me: null, admin: false, reset: null});
let memory = seed();
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || memory; } catch { return memory; } };
const save = db => { memory = db; try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* memory only */ } };
const fail = (status, message) => { throw Object.assign(new Error(message), {status}); };
// a pretend phone notification, to show how the SMS would look (no real SMS is sent)
let smsTimer;
function demoSms(phone, code) {
  document.getElementById("demoSms")?.remove();
  clearTimeout(smsTimer);
  smsTimer = setTimeout(() => {
    const card = document.createElement("div");
    card.id = "demoSms";
    card.setAttribute("role", "status");
    card.style.cssText = "background:#1f2328;color:#fff;border-radius:18px;padding:12px 14px;margin-bottom:12px;box-shadow:0 8px 24px #0006;font-size:13px";
    card.innerHTML = `<div style="display:flex;justify-content:space-between;color:#aab"><span>💬 Messages • DEMO SMS</span><span>now</span></div>
      <b>To ${phone}</b><br>Your Family Mart OTP is <b style="font-size:18px;letter-spacing:2px">${code}</b>. Valid for 5 minutes. Do not share it.
      <div style="color:#aab;margin-top:4px">Pretend message: nothing was sent to your phone.</div>`;
    document.getElementById("auth").prepend(card);
  }, 1500);
}
const publicUser = u => u && u.phone && {id: u.id, name: u.name || "", phone: u.phone, address: u.address, pin: u.pin, photo: u.photo};

// preview only: stands in for the Razorpay payment window
FM.demoCheckout = () => new Promise(done => {
  const box = document.createElement("div");
  box.id = "demoPay";
  box.style.cssText = "position:fixed;inset:0;z-index:999;background:#000a;display:grid;place-items:center;padding:16px";
  box.innerHTML = `<div style="background:#fff;color:#000;border-radius:14px;padding:22px;max-width:320px;text-align:center">
    <b>DEMO payment window</b><p style="margin:10px 0">No money is taken. In the real site Razorpay's window opens here.</p>
    <button type="button" class="add" style="width:100%">Pay (demo)</button></div>`;
  box.querySelector("button").addEventListener("click", e => {
    e.target.disabled = true; e.target.textContent = "Checking payment...";
    setTimeout(() => { box.remove(); done({demo: true}); }, 2000);
  });
  document.body.append(box);
});

FM.api = async (path, method = "GET", body = {}) => {
  const db = load(), route = method + " " + path, me = db.users.find(u => u.id === db.me);
  const nextId = list => list.reduce((max, x) => Math.max(max, x.id), 0) + 1;
  const done = value => { save(db); return value; };
  const phone = String(body.phone || "").trim(), byPhone = db.users.find(u => u.phone === phone);
  const badPhone = () => { if (!/^[6-9]\d{9}$/.test(phone)) fail(400, "Enter a valid 10-digit mobile number"); };
  if (route === "GET api/config") return {deliveryFee: 0, freeAbove: 499, phone: "", otp: true, area: {radiusKm: 5}, requireLogin: true, maxQty: 10, pin: "284120", upi: {gateway: true, name: "Family Mart"}};
  if (path.startsWith("api/location/check")) return {km: 0, ok: true};
  if (path.startsWith("api/location/search")) {
    const words = decodeURIComponent(path.split("q=")[1] || "").toLowerCase().split(/[\s,]+/).filter(w => w.length > 2);
    const places = [["Indra Nagar, Bhel Road, Khailar", 0.1], ["BHEL Area, Khailar", 1.2], ["Station Road (demo)", 2.3], ["Civil Lines (demo)", 4.6], ["Airport Road (demo)", 7.8], ["Another City (demo)", 42]]
      .map(([name, km], i) => ({name, km, ok: km <= 5, lat: i, lng: i}));
    const found = places.filter(p => words.some(w => p.name.toLowerCase().includes(w)));
    return found.length ? found : places;   // preview: always offer something to tap
  }
  if (route === "GET api/products") return db.products;
  if (route === "GET api/auth/me") return {user: publicUser(me) || null};
  if (route === "POST api/auth/otp/send") {
    badPhone();
    db.otp = {phone, code: String(Math.floor(100000 + Math.random() * 900000))};
    save(db);
    demoSms(phone, db.otp.code);
    return {message: `OTP sent to ${phone}. Check the SMS.`};
  }
  if (route === "POST api/auth/otp/verify") {
    badPhone();
    if (!db.otp || db.otp.phone !== phone || db.otp.code !== body.code) fail(400, "Wrong or expired OTP");
    db.otp = null; document.getElementById("demoSms")?.remove();
    let user = byPhone;
    if (!user) { user = {id: nextId(db.users), name: "", phone}; db.users.push(user); }
    db.me = user.id;
    return done({user: publicUser(user)});
  }
  if (route === "POST api/auth/profile") {
    if (!me) fail(401, "Please log in");
    Object.assign(me, {name: body.name.trim(), address: body.address.trim(), pin: body.pin});
    return done({user: publicUser(me)});
  }
  if (route === "POST api/auth/photo") {
    if (!me) fail(401, "Please log in");
    me.photo = body.photo || null;
    return done({user: publicUser(me)});
  }
  if (path.startsWith("api/auth/addresses") || route === "POST api/auth/delete") {
    if (!me) fail(401, "Please log in");
    me.saved = me.saved || [];
    if (route === "POST api/auth/delete") {
      db.users = db.users.filter(u => u.id !== me.id); db.orders.forEach(o => { if (o.user_id === me.id) o.user_id = null; }); db.me = null;
      return done({ok: true});
    }
    if (path.endsWith("/default")) {
      const a = me.saved.find(x => x.id === body.id) || fail(404, "Address not found");
      Object.assign(me, {address: a.address, pin: a.pin});
      return done({user: publicUser(me)});
    }
    if (path.endsWith("/delete")) me.saved = me.saved.filter(x => x.id !== body.id);
    else if (method === "POST") {
      if (me.saved.length >= 5) fail(400, "You can save up to 5 addresses. Delete one first.");
      me.saved.push({id: nextId(me.saved), label: body.label, address: body.address, pin: body.pin});
    }
    return done(me.saved);
  }
  if (route === "POST api/auth/logout") { db.me = null; return done({ok: true}); }
  if (route === "POST api/auth/forgot") {
    badPhone();
    if (byPhone?.email) return done({message: `Preview only: no email is sent. Your code is ${newCode(byPhone)}`});
    return {message: "If your account has an email, a 6-digit code was sent there. No email? Call the shop to get a code (preview: use the admin panel)."};
  }
  if (route === "POST api/auth/reset") {
    if (!db.reset || db.reset.id !== byPhone?.id || db.reset.code !== body.code) fail(400, "Wrong or expired code. Ask for a new one.");
    byPhone.password = body.password; db.reset = null; db.me = null;
    return done({message: "Password changed. You can log in now."});
  }
  if (method === "POST" && /^api\/auth\/orders\/\d+\/cancel$/.test(path)) {
    const order = db.orders.find(o => o.id === Number(path.split("/")[3]) && o.user_id === me?.id) || fail(404, "Order not found");
    if (order.status !== "New") fail(409, "This order cannot be cancelled now. Please contact the shop.");
    order.status = "Cancelled"; order.cancelled_by = "customer";
    order.items.forEach(i => { const p = db.products.find(x => x.id === i.product_id); if (p) p.stock += i.qty; });
    return done({ok: true});
  }
  if (method === "POST" && /^api\/auth\/orders\/\d+\/(pay|verify)$/.test(path)) {
    const order = db.orders.find(o => o.id === Number(path.split("/")[3]) && o.user_id === me?.id) || fail(404, "Order not found");
    if (path.endsWith("/verify")) order.paid = 1;
    else order.rzp_order = "demo";
    return done({paid: !!order.paid});
  }
  if (route === "GET api/auth/orders") return me ? db.orders.filter(o => o.user_id === me.id).reverse() : fail(401, "Please log in");
  if (route === "POST api/orders") {
    if (!me) fail(401, "Please log in with OTP to place your order");
    if (body.pin !== "284120") fail(400, `We do not deliver to PIN ${body.pin}. We deliver to 284120.`);
    if (db.orders.filter(o => o.user_id === me.id && o.status === "New").length >= 3) fail(429, "You already have 3 orders waiting. Please wait until the shop packs one.");
    if (body.items.some(i => i.qty > 10)) fail(400, "You can order up to 10 of one item");
    const lines = body.items.map(({id, qty}) => {
      const p = db.products.find(x => x.id === id);
      if (!p || qty > p.stock) fail(409, "Stock has changed. Check your cart.");
      return {p, qty};
    });
    const total = lines.reduce((sum, l) => sum + l.p.price * l.qty, 0);
    if (total !== body.expectedTotal) fail(409, "Prices have changed. Please check the new total and order again.");
    lines.forEach(l => l.p.stock -= l.qty);
    const order = {id: nextId(db.orders), user_id: me?.id ?? null, total, delivery: 0, status: "New", payment: body.payment === "UPI" ? "UPI" : "COD", paid: 0,
      created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
      name: body.name, phone: me.phone, address: body.address, pin: body.pin,
      items: lines.map(l => ({product_id: l.p.id, name: l.p.name, unit: l.p.unit, price: l.p.price, qty: l.qty}))};
    db.orders.push(order);
    return done({id: order.id, total, payment: order.payment});
  }
  // admin
  if (route === "POST api/admin/login") {
    if (body.password !== "admin1234") fail(401, "Wrong password");
    db.admin = true; return done({ok: true});
  }
  if (!db.admin) fail(401, "Please log in");
  if (route === "POST api/admin/logout") { db.admin = false; return done({ok: true}); }
  if (route === "GET api/admin/orders") return [...db.orders].reverse();
  const id = Number(path.split("/")[3]);
  if (route === "POST api/admin/products") { db.products.push({...body, id: nextId([...db.products, {id: 30}])}); return done({ok: true}); }
  if (method === "PUT") { const {stockWas, ...p} = body; db.products = db.products.map(x => x.id === id ? {...p, id} : x); return done({ok: true}); }
  if (method === "DELETE") { db.products = db.products.filter(x => x.id !== id); return done({ok: true}); }
  if (method === "PATCH" && path.endsWith("/paid")) { db.orders.find(o => o.id === id).paid = 1; return done({ok: true}); }
  if (method === "PATCH") {
    const order = db.orders.find(o => o.id === id);
    order.status = body.status;
    if (body.status === "Cancelled") order.items.forEach(i => { const p = db.products.find(x => x.id === i.product_id); if (p) p.stock += i.qty; });
    return done({ok: true});
  }
  fail(404, "Not found");
};
})();

// preview: the browser's GPS is not available here, so show places to tap as soon as the window opens
(() => {
  const box = document.getElementById("loc");
  if (!box) return;
  document.getElementById("locGps").hidden = true;
  new MutationObserver(() => {
    if (!box.open) return;
    setTimeout(() => {
      const input = document.getElementById("locQuery");
      input.value = "all";
      document.getElementById("locForm").requestSubmit();
      input.value = "";
    });
  }).observe(box, {attributes: true, attributeFilter: ["open"]});
})();


// opened straight from the folder: a QR code cannot point to a file, so hide it
if (location.protocol === "file:") document.querySelector(".qr")?.remove();

;
// ========== script.js ==========
// Family Mart: all code is inside one function to avoid global variables
(() => {
"use strict";

// ===== 1. Data (from products.js) =====
const {categories, esc, thumb, api} = FM;
let products = [];   // loaded from the server
const slides = [
  {a:"Daily Essentials,", b:"Best Prices", text:"Fresh groceries at your doorstep", btn:"Shop Now →", img:"hero", go:["all"]},
  {a:"Farm Fresh", b:"Vegetables", text:"Healthy food for your family", btn:"Shop Vegetables →", img:"hero-veg", go:["category","vegetables"]},
  {a:"Monthly Ration,", b:"Easy Shopping", text:"Free delivery on orders above ₹499", btn:"Shop Staples →", img:"hero-staples", go:["category","staples"]}
];

// ===== 2. Helpers =====
const $ = id => document.getElementById(id);
const on = (id, type, handler) => $(id)?.addEventListener(type, handler);   // no error if the element is missing
const find = id => products.find(p => p.id === Number(id));
const catName = key => (categories.find(c => c[0] === key) || ["",""])[1];
const discountOf = p => Math.round((p.mrp - p.price) / p.mrp * 100);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
// the site keeps working if localStorage is disabled or its data is bad
const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not saved */ } }
};
// the most of one product that can be ordered: the stock, or the shop's limit if it is lower
const limitOf = p => Math.min(p.stock, config.maxQty || Infinity);
// keep only products that still exist, and never more than can be ordered
function loadCart(fallback = {}) {
  const saved = store.get("fm-cart") ?? fallback, clean = {};
  if (saved && typeof saved === "object" && !Array.isArray(saved)) Object.entries(saved).forEach(([id,q]) => {
    const p = find(id), qty = p ? Math.min(Math.floor(q), limitOf(p)) : 0;
    if (p && qty > 0) clean[p.id] = qty;
  });
  return clean;
}
function loadWish() {
  const saved = store.get("fm-wish");
  return new Set(Array.isArray(saved) ? saved.map(Number).filter(id => find(id)) : []);
}

const state = {cart: {}, wish: new Set(), view: {type:"home"}, loaded: false};
let config = {deliveryFee: 0, freeAbove: 499, phone: ""};   // real values come from the server

// ===== 3. Search =====
// split text into plain words, so "&", commas or brackets do not break a search
const toWords = text => String(text).toLowerCase().replace(/['’]/g, "").split(/[^\p{L}\p{M}\p{N}%]+/u).filter(Boolean);
const getWords = () => toWords($("search")?.value || "");
// number of letters that differ between two words
function distance(a, b) {
  const d = Array.from({length:a.length+1}, (_,i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
  }
  return d[a.length][b.length];
}
// 0 = starts with, 1 = contains, 2+ = spelling mistake, Infinity = no match
function wordScore(text, word) {
  const parts = toWords(text);
  if (parts.some(x => x.startsWith(word))) return 0;
  if (word.length >= 2 && parts.some(x => x.includes(word))) return 1;
  const allowed = word.length >= 7 ? 2 : word.length >= 4 ? 1 : 0;
  const best = Math.min(...parts.map(x => Math.min(distance(word, x), distance(word, x.slice(0, word.length)))));
  return best <= allowed ? 2 + best : Infinity;
}
// search name, brand and category; name matches rank first
function findProducts(words) {
  const ranked = products.map(p => {
    const scores = words.map(w => Math.min(wordScore(p.name, w), wordScore(p.brand, w) + 0.3, wordScore(catName(p.cat), w) + 0.5));
    return {p, score: scores.reduce((sum, x) => sum + x, 0), worst: Math.max(...scores)};
  }).filter(x => x.score < Infinity).sort((a,b) => a.score - b.score);
  const exact = ranked.filter(x => x.worst < 2);   // every word matched without a spelling mistake
  return (exact.length ? exact : ranked).map(x => x.p);
}

let options = [], active = -1;
function highlight(name, words) {
  const low = name.toLowerCase(), mark = Array(name.length).fill(false);
  words.forEach(w => { const i = low.indexOf(w); if (i >= 0) mark.fill(true, i, i + w.length); });
  return [...name].map((ch,i) => mark[i] ? `<mark>${esc(ch)}</mark>` : esc(ch)).join("");
}
function hideSuggestions() {
  $("suggest").hidden = true; active = -1;
  $("search").setAttribute("aria-expanded", "false");
  $("search").removeAttribute("aria-activedescendant");
}
function showSuggestions() {
  const words = getWords();
  active = -1;
  if (!words.length) return hideSuggestions();
  options = [
    ...categories.filter(c => words.every(w => wordScore(c[1], w) < Infinity))
      .map(([key,name]) => ({cat:key, name, info:"Category", pic:"cat-"+key, price:""})),
    ...findProducts(words).map(p => ({id:p.id, name:p.name, info:`${p.brand} • ${p.unit}`, pic:p.pic, price:`₹${p.price}`}))
  ].slice(0, 7);
  $("suggest").innerHTML = options.map((o,i) =>
    `<li role="option" id="opt${i}" data-i="${i}" aria-selected="false">${thumb(o.pic)}<span>${highlight(o.name, words)}<small>${esc(o.info)}</small></span><b>${o.price}</b></li>`
  ).join("") || `<li class="none">No products found</li>`;
  $("suggest").hidden = false;
  $("search").setAttribute("aria-expanded", "true");
}
function moveSelection(step) {
  if (!options.length) return;
  active = active < 0 ? (step > 0 ? 0 : options.length - 1) : (active + step + options.length) % options.length;
  [...$("suggest").children].forEach((li,i) => { li.classList.toggle("sel", i === active); li.setAttribute("aria-selected", i === active); });
  $("search").setAttribute("aria-activedescendant", "opt" + active);
  $("opt" + active).scrollIntoView({block:"nearest"});
}
function choose(option) {
  if (!option) return;
  hideSuggestions(); $("search").blur();
  if (option.cat) return go("category", option.cat);
  $("search").value = option.name; $("clear").hidden = false;
  go("product", option.id, true);
}

// ===== 4. Views: which page to show =====
// home page rows are 6 wide: after the chosen products, others are added to fill the row.
// A product is shown in one row only; rows with fewer suitable products are filled first.
const PER_ROW = 6;
const fillFrom = {household: ["household","care"], fruits: ["fruits","vegetables"], essentials: ["staples","dairy","oil"], best: null, popular: null};
function homeRows() {
  const rows = {}, used = new Set();
  Object.keys(fillFrom).forEach(key => {
    rows[key] = products.filter(p => p.section === key);
    rows[key].forEach(p => used.add(p.id));
  });
  Object.entries(fillFrom).forEach(([key, cats]) => {
    if (!rows[key].length) return;
    const others = products.filter(p => !used.has(p.id) && (!cats || cats.includes(p.cat))).sort((a,b) =>
      !!b.stock - !!a.stock || (key === "best" ? discountOf(b) - discountOf(a) : 0));
    others.slice(0, Math.max(0, PER_ROW - rows[key].length)).forEach(p => { rows[key].push(p); used.add(p.id); });
  });
  return rows;
}
function viewContent() {
  const {type, value} = state.view;
  switch (type) {
    case "all": return ["All Products", products];
    case "category": return [catName(value), products.filter(p => p.cat === value)];
    case "offers": return ["Offers: 15% off or more", products.filter(p => discountOf(p) >= 15).sort((a,b) => discountOf(b) - discountOf(a))];
    case "wishlist": return ["My Wishlist", products.filter(p => state.wish.has(p.id))];
    case "search": return ["Search Results", findProducts(getWords())];
    case "product": return ["Selected Product", [find(value)].filter(Boolean)];
    default: return ["Popular Products", homeRows().popular];
  }
}
// change the view; if keepText is true the search box is not cleared
function go(type, value, keepText = false) {
  state.view = {type, value};
  document.querySelectorAll(".products").forEach(box => box.scrollLeft = 0);
  if (!keepText) { $("search").value = ""; $("clear").hidden = true; hideSuggestions(); }
  render();
  if (type === "home") scrollTo({top:0});
  else scrollToSection("popular");
}
function scrollToSection(id) { $(id)?.scrollIntoView({block:"start"}); }

// ===== 5. Rendering =====
function card(p) {
  const left = limitOf(p) - (state.cart[p.id] || 0), off = discountOf(p), liked = state.wish.has(p.id);
  const stock = !p.stock ? ["out","Out of stock"] : left <= 0 ? ["low", limitOf(p) < p.stock ? `Limit of ${limitOf(p)} per order reached` : "All stock is in your cart"]
    : p.stock - (state.cart[p.id] || 0) <= 4 ? ["low",`Only ${left} left`] : ["","In stock"];
  // the Add button turns into a − quantity + control once the product is in the cart
  const qty = state.cart[p.id] || 0, name = esc(p.name);
  const action = !p.stock ? `<button class="add" data-add="${p.id}" disabled>Sold out</button>`
    : !qty ? `<button class="add" data-add="${p.id}" aria-label="Add ${name} to cart" ${left > 0 ? "" : "disabled"}>Add</button>`
    : `<span class="stepper"><button type="button" data-minus="${p.id}" aria-label="Remove one ${name}">−</button><b>${qty}</b><button type="button" data-add="${p.id}" aria-label="Add one more ${name}" ${left > 0 ? "" : "disabled"}>+</button></span>`;
  return `<article class="product">
    ${off ? `<span class="off">${off}% OFF</span>` : ""}
    <button class="heart" data-wish="${p.id}" aria-pressed="${liked}" aria-label="${esc(p.name)} wishlist"><i class="ic ic-${liked ? "heart-fill" : "heart"}" aria-hidden="true"></i></button>
    ${thumb(p.pic, p.name)}
    <h3>${esc(p.name)}</h3>
    <p class="brand">${esc(p.brand)} • ${esc(p.unit)}</p>
    <p class="stock ${stock[0]}">${stock[1]}</p>
    <div class="buy">
      <p class="price"><strong>₹${p.price}</strong>${off ? `<del>₹${p.mrp}</del>` : ""}</p>
      ${action}
    </div>
  </article>`;
}
function render() {
  if (!state.loaded) return;   // keep the "loading" or "could not load" message
  const [title, list] = viewContent(), home = state.view.type === "home";
  $("title").textContent = title;
  $("products").innerHTML = list.map(card).join("");
  $("empty").hidden = list.length > 0;
  $("emptyText").textContent = state.view.type === "wishlist" ? "Your wishlist is empty. Tap the heart to add products." : "No products found";
  // hide the other home sections while filtering or searching
  document.querySelectorAll(".home-only, #hero").forEach(el => el.hidden = !home);
  document.querySelectorAll("[data-section]").forEach(box => {
    const items = homeRows()[box.dataset.section] || [];
    box.innerHTML = items.map(card).join("");
    box.parentElement.hidden = !home || !items.length;   // hide empty sections
  });
  document.querySelectorAll(".cat").forEach(c => {
    const selected = state.view.type === "category" && c.dataset.cat === state.view.value;
    c.classList.toggle("on", selected);
  });
  setActive(home ? "home" : state.view.type === "offers" ? "offers-banner" : state.view.type === "category" ? "" : "all");
  // on the home page every row scrolls sideways; other views stay a grid
  $("products").classList.toggle("scroller", home);
  document.querySelectorAll("[data-section]").forEach(box => box.classList.add("scroller"));
  $("wishCount").textContent = state.wish.size;
  renderCart();
}
// ===== Product rows that scroll sideways (home page) =====
// phones swipe the row; with a mouse you drag it (trackpads and Shift + wheel work too)
let rowDrag = null, rowDragged = false;
addEventListener("pointerdown", e => {
  rowDragged = false;
  const box = e.target.closest?.(".products.scroller");
  if (box && e.pointerType === "mouse" && e.button === 0) rowDrag = {box, x: e.clientX, left: box.scrollLeft};
});
addEventListener("pointermove", e => {
  if (!rowDrag) return;
  if (Math.abs(e.clientX - rowDrag.x) > 5) { rowDragged = true; rowDrag.box.classList.add("dragging"); }
  if (rowDragged) rowDrag.box.scrollLeft = rowDrag.left - (e.clientX - rowDrag.x);
});
["pointerup", "pointercancel"].forEach(type => addEventListener(type, () => { rowDrag?.box.classList.remove("dragging"); rowDrag = null; }));
// letting go after a drag must not press the button under the mouse
addEventListener("click", e => {
  if (rowDragged && e.detail && e.target.closest?.(".products.scroller")) { e.preventDefault(); e.stopPropagation(); }
  rowDragged = false;
}, true);
addEventListener("dragstart", e => { if (e.target.closest?.(".products.scroller")) e.preventDefault(); });
function setActive(name) {
  document.querySelectorAll("#navLinks a").forEach(a => a.classList.toggle("active", a.dataset.go === name));
  $("catBtn").style.textDecoration = state.view.type === "category" ? "underline" : "";
}
// keep keyboard focus on the same button after re-rendering
function renderKeepFocus() {
  const el = document.activeElement, box = el?.closest("[id]")?.id;
  const attr = ["data-add","data-wish","data-minus","data-remove"].find(a => el?.hasAttribute(a));
  const id = attr && el.getAttribute(attr);
  render();
  if (!attr) return;
  const next = $(box)?.querySelector(`[${attr}="${id}"]:not(:disabled)`);
  if (next) next.focus({preventScroll:true});
  else if (!$("cart").hidden) $("close").focus();
}

// ===== 6. Cart and wishlist =====
function cartTotals() {
  const t = Object.entries(state.cart).reduce((t,[id,q]) => {
    const p = find(id);
    t.count += q; t.subtotal += p.mrp * q; t.goods += p.price * q;
    return t;
  }, {count:0, subtotal:0, goods:0});
  t.delivery = t.count && t.goods <= config.freeAbove ? config.deliveryFee : 0;
  t.total = t.goods + t.delivery;
  return t;
}
function changeQty(id, step) {
  const p = find(id);
  if (!p) return;
  const qty = Math.min(Math.max((state.cart[p.id] || 0) + step, 0), limitOf(p));
  if (qty) state.cart[p.id] = qty; else delete state.cart[p.id];
  store.set("fm-cart", state.cart);
  renderKeepFocus();
}
function toggleWish(id) {
  const p = find(id);
  if (!p) return;
  const had = state.wish.delete(p.id);
  if (!had) state.wish.add(p.id);
  store.set("fm-wish", [...state.wish]);
  renderKeepFocus();
  toast(had ? "Removed from wishlist" : "Added to wishlist");
}
function renderCart() {
  const {count, subtotal, goods, delivery, total} = cartTotals();
  $("items").innerHTML = Object.entries(state.cart).map(([id,q]) => {
    const p = find(id);
    return `<div class="row">${thumb(p.pic)}<span><b>${esc(p.name)}</b><small>${esc(p.unit)}</small>₹${p.price} × ${q} = ₹${p.price * q}<button class="remove" data-remove="${p.id}">Remove</button></span>
      <span class="qty"><button data-minus="${p.id}" aria-label="Decrease ${esc(p.name)}">−</button>${q}<button data-add="${p.id}" aria-label="Increase ${esc(p.name)}" ${q >= limitOf(p) ? "disabled" : ""}>+</button></span></div>`;
  }).join("") || ($("done").hidden ? "<p>Your cart is empty. Add a product.</p>" : "");
  $("count").textContent = count;
  $("cartSum").textContent = count ? "₹" + total : "";
  $("cartBar").hidden = !count;
  $("cartBar").innerHTML = `<span>${count} ${count === 1 ? "item" : "items"} • ₹${total}</span><span>View Cart →</span>`;
  $("checkout").textContent = `Proceed to Checkout • ₹${total}`;
  $("subtotal").textContent = "₹" + subtotal;
  $("discount").textContent = "− ₹" + (subtotal - goods);
  $("fee").textContent = delivery ? "₹" + delivery : "FREE";
  $("total").textContent = "₹" + total;
  // as in the design, delivery is free ABOVE ₹499
  $("delivery").textContent = delivery ? `Add ₹${config.freeAbove + 1 - goods} more for free delivery` : "You get Free Home Delivery";
  if (!count) $("order").hidden = true;
  $("bill").hidden = !count;
  $("checkout").hidden = !count || !$("order").hidden;
  $("summary").innerHTML = Object.entries(state.cart).map(([id,q]) =>
    `<p><span>${esc(find(id).name)} × ${q}</span><span>₹${find(id).price * q}</span></p>`).join("")
    + `<p><span>Delivery</span><span>${delivery ? "₹" + delivery : "FREE"}</span></p><p class="total"><span>Total (${document.querySelector("#order [name=payment]:checked")?.value === "UPI" ? "pay by UPI" : "pay on delivery"})</span><span>₹${total}</span></p>`;
}

let opener = null;
function openCart(open) {
  if (open) { opener = document.activeElement; $("done").hidden = true; renderCart(); }
  $("cart").hidden = $("backdrop").hidden = !open;
  document.documentElement.classList.toggle("lock", open);
  // while the cart is open, block Tab and clicks behind it
  document.querySelectorAll(".topbar, header, nav, main, footer").forEach(el => el.inert = open);
  (open ? $("close") : opener)?.focus({preventScroll:true});
}

// ===== 7. Checkout validation =====
const rules = {
  oName: [v => /^[\p{L}\p{M} .'-]{2,}$/u.test(v), "Enter your name (at least 2 letters)"],
  oPhone: [v => /^[6-9]\d{9}$/.test(v), "Enter a valid 10-digit mobile number (starting with 6-9)"],
  oAddress: [v => v.length >= 10, "Enter your full address (at least 10 characters)"],
  oPin: [v => /^[1-9]\d{5}$/.test(v), "Enter a valid 6-digit PIN code"]
};
function validate(id) {
  const input = $(id), [test, message] = rules[id], ok = test(input.value.trim());
  input.setAttribute("aria-invalid", !ok);
  input.parentElement.querySelector("em").textContent = ok ? "" : message;
  return ok;
}
// QR code and UPI ID for paying an order; the shop confirms the money itself
function upiBox(order) {
  if (!config.upi) return "";
  if (config.upi.gateway) return `<div class="upi"><p class="pay-status" role="status">Payment of ₹${order.total} is pending.</p><button type="button" class="add" data-pay="${order.id}">Pay now</button></div>`;
  const link = "upi://pay?" + new URLSearchParams({pa: config.upi.id, pn: config.upi.name, am: order.total, cu: "INR", tn: "Order " + order.id}).toString().replace(/\+/g, "%20");
  const qr = qrcode(0, "M");
  qr.addData(config.upi.demo ? "DEMO ONLY - no payment" : link);
  qr.make();
  return `<div class="upi"><b>${config.upi.demo ? "DEMO: do not pay. " : ""}Pay ₹${order.total} by UPI</b>${qr.createSvgTag({cellSize: 4, margin: 4, scalable: true})}
    <p>UPI ID: <b>${esc(config.upi.id)}</b></p>${config.upi.demo ? "" : `<p><a href="${esc(link)}">Open a UPI app</a></p>`}
    <p class="pay-status" role="status">⏳ Waiting for the shop to confirm your payment...</p></div>`;
}
// automatic payment: Razorpay's own window takes the money, the server checks it
let checkoutScript;
const loadCheckout = () => checkoutScript ||= new Promise((resolve, reject) => {
  const tag = document.createElement("script");
  tag.src = "https://checkout.razorpay.com/v1/checkout.js";
  tag.onload = resolve;
  tag.onerror = () => { checkoutScript = null; tag.remove(); reject(new Error("Payment window could not load. Check your internet.")); };
  document.head.append(tag);
});
function showPaid(id) {
  const box = document.querySelector("#done .upi");
  if (box && !$("done").hidden) box.innerHTML = `<p class="pay-ok" role="status"><i class="ic ic-check" aria-hidden="true"></i>UPI payment successful<br><small>Order #${id}</small></p>`;
  toast("UPI payment successful");
}
FM.pay = async id => {
  try {
    const info = await api(`api/auth/orders/${id}/pay`, "POST", {});
    const confirm = async reply => {
      try { await api(`api/auth/orders/${id}/verify`, "POST", reply); showPaid(id); }
      catch (error) { toast(error.message); }
    };
    if (FM.demoCheckout) return confirm(await FM.demoCheckout(info));
    await loadCheckout();
    new Razorpay({key: info.key, order_id: info.orderId, amount: info.amount, currency: "INR", name: config.upi.name, handler: confirm}).open();
  } catch (error) { toast(error.message); }
};
$("done").addEventListener("click", e => {
  const button = e.target.closest("[data-pay]");
  if (button) FM.pay(Number(button.dataset.pay));
});

// shows "successful" only after the shop has confirmed that the money arrived
let payTimer;
function watchPayment(id) {
  clearInterval(payTimer);
  const until = Date.now() + 15 * 60000;
  payTimer = setInterval(async () => {
    const box = document.querySelector("#done .upi");
    if (!box || $("done").hidden || Date.now() > until) return clearInterval(payTimer);
    const order = (await api("api/auth/orders").catch(() => [])).find(o => o.id === id);
    if (!order || (!order.paid && order.status !== "Cancelled")) return;
    clearInterval(payTimer);
    box.innerHTML = order.paid
      ? `<p class="pay-ok" role="status"><i class="ic ic-check" aria-hidden="true"></i>UPI payment successful<br><small>Order #${order.id} • ₹${order.total}</small></p>`
      : `<p role="status">Order #${order.id} is cancelled. Do not pay.</p>`;
  }, Number(window.FM_PAY_MS) || 5000);
}
async function placeOrder(e) {
  e.preventDefault();
  const {count, total} = cartTotals();
  if (!count) return toast("Your cart is empty");
  const wrong = Object.keys(rules).filter(id => !validate(id));
  if (wrong.length) return $(wrong[0]).focus();
  if (FM.askLogin?.()) return;
  if (FM.askLocation?.()) return $("orderError").textContent = "Select your delivery location, then place the order.";
  const button = $("placeBtn");
  button.disabled = true; $("orderError").textContent = "";
  try {
    const order = await api("api/orders", "POST", {
      name: $("oName").value, phone: $("oPhone").value.trim(), address: $("oAddress").value, pin: $("oPin").value.trim(), expectedTotal: total, ...FM.where?.(), payment: document.querySelector("#order [name=payment]:checked").value,
      items: Object.entries(state.cart).map(([id,qty]) => ({id: Number(id), qty}))
    });
    state.cart = {};
    store.set("fm-cart", state.cart);
    renderCart();   // empty the cart badge at once
    FM.saveDetails?.(Object.fromEntries(["Name","Address","Pin"].map(k => [k.toLowerCase(), $("o" + k).value.trim()])));
    $("order").reset(); $("order").hidden = true;
    $("done").innerHTML = `<h3><i class="ic ic-check" aria-hidden="true"></i> Order #${order.id} placed</h3><p>${count} ${count === 1 ? "item" : "items"}, total ₹${order.total}</p>${order.payment === "UPI" ? upiBox(order) : "<p>Pay by cash when your order is delivered.</p>"}`;
    $("done").insertAdjacentHTML("beforeend", "<p>You can cancel from My Orders until the shop packs it.</p>");
    $("done").hidden = false;
    if (order.payment === "UPI") { watchPayment(order.id); if (config.upi?.gateway) FM.pay(order.id); }
    $("close").focus();
    await reload();
  } catch (error) {
    if (error.status === 409) await reload();   // stock changed: refresh the cart
    $("orderError").textContent = error.message;
    if (error.status === 401) FM.askLogin?.(true);
  } finally { button.disabled = false; }
}
// get the latest products from the server, then match cart and wishlist to them
let loading = null;
FM.reload = () => reload();   // stock changes after a cancelled order
function reload() {
  return loading ||= (async () => {
    try {
      [products, config] = await Promise.all([api("api/products"), api("api/config")]);
    } catch (error) {
      if (!state.loaded) showLoadError();
      return toast(error.message);
    } finally { loading = null; }
    $("upiOption").hidden = !config.upi;
    const before = JSON.stringify(state.loaded ? state.cart : store.get("fm-cart") || {});
    state.cart = loadCart(state.cart); state.wish = loadWish(); state.loaded = true;
    if (before !== "{}" && before !== JSON.stringify(state.cart)) {
      store.set("fm-cart", state.cart);
      toast("Your cart was updated because stock changed");
    }
    $("shopPhone").innerHTML = config.phone ? '<i class="ic ic-phone" aria-hidden="true"></i> ' + esc(config.phone) : "";
    render();
  })();
}
function showLoadError() {
  $("products").innerHTML = "";
  $("empty").hidden = false;
  $("emptyText").textContent = "Products could not be loaded. Check your internet and reload the page.";
}

let toastTimer;
function toast(message) {
  $("toast").textContent = message; $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 2200);
}
function setPauseIcon(id, paused, what) {
  $(id).innerHTML = `<i class="ic ic-${paused ? "play" : "pause"}" aria-hidden="true"></i>`;
  $(id).setAttribute("aria-label", `${paused ? "Play" : "Pause"} ${what.toLowerCase()}`);
}

// ===== 8. Categories: auto scroll + arrows + drag =====
const cats = {paused: reduceMotion, hover:false, touching:false, dragging:false, showAll:false, resumeAt:0, position:0, last:0, moved:false};
function buildCategories() {
  const set = copy => categories.map(([key,name]) =>
    `<button class="cat" data-cat="${key}" ${copy ? 'aria-hidden="true" tabindex="-1"' : ""}><i><img src="${window.FM_IMG["cat-" + key]}" alt="" draggable="false"></i>${name}</button>`).join("");
  // three copies of the list make the loop seamless
  $("cats").innerHTML = set(false) + (cats.showAll ? "" : set(true) + set(true));
  $("cats").classList.toggle("all", cats.showAll);
  cats.position = $("cats").scrollLeft = 0;
}
const setWidth = () => {
  const items = $("cats").children;
  return items.length > categories.length ? items[categories.length].offsetLeft - items[0].offsetLeft : 0;
};
function autoScroll(time) {
  const box = $("cats"), gap = Math.min(time - cats.last, 50), width = setWidth();
  cats.last = time;
  const keyboard = box.querySelector(":focus-visible");   // pause only for keyboard focus
  if (width && !cats.paused && !cats.hover && !cats.touching && !cats.dragging && !keyboard && time > cats.resumeAt) {
    if (Math.abs(box.scrollLeft - cats.position) > 2) cats.position = box.scrollLeft;
    cats.position = (cats.position + gap * 0.03) % width;
    box.scrollLeft = cats.position;
  }
  requestAnimationFrame(autoScroll);
}
function setupCategories() {
  buildCategories();
  const section = $("categories"), box = $("cats");
  section.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") cats.hover = true; });
  section.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") cats.hover = false; });
  box.addEventListener("touchstart", () => cats.touching = true, {passive:true});
  ["touchend","touchcancel"].forEach(type => box.addEventListener(type, () => {
    cats.touching = false; cats.resumeAt = performance.now() + 2500;
  }, {passive:true}));
  // drag with the mouse
  let startX = 0, startScroll = 0;
  box.addEventListener("pointerdown", e => {
    cats.moved = false;
    if (e.pointerType !== "mouse" || e.button !== 0 || cats.showAll) return;
    cats.dragging = true; startX = e.clientX; startScroll = box.scrollLeft;
  });
  addEventListener("pointermove", e => {
    if (!cats.dragging) return;
    if (Math.abs(e.clientX - startX) > 5) { cats.moved = true; box.classList.add("dragging"); }
    if (cats.moved) box.scrollLeft = startScroll - (e.clientX - startX);
  });
  ["pointerup","pointercancel"].forEach(type => addEventListener(type, () => { cats.dragging = false; box.classList.remove("dragging"); }));
  on("catPause", "click", () => { cats.paused = !cats.paused; setPauseIcon("catPause", cats.paused, "Categories"); });
  on("allCats", "click", () => {
    cats.showAll = !cats.showAll;
    $("allCats").textContent = cats.showAll ? "Show less ↑" : "View All Categories →";
    $("allCats").setAttribute("aria-expanded", cats.showAll);
    $("catPause").hidden = cats.showAll;
    buildCategories(); render();
  });
  setPauseIcon("catPause", cats.paused, "Categories");
  requestAnimationFrame(autoScroll);
}

// ===== 9. Hero slider =====
const hero = {current:0, paused:reduceMotion, hover:false, timer:0};
function showSlide(index) {
  hero.current = (index + slides.length) % slides.length;
  const s = slides[hero.current];
  $("h1a").textContent = s.a; $("h1b").textContent = s.b; $("sub").textContent = s.text; $("heroBtn").textContent = s.btn;
  [...$("slides").children].forEach((x,i) => x.classList.toggle("on", i === hero.current));
  [...$("dots").children].forEach((x,i) => { x.classList.toggle("on", i === hero.current); x.setAttribute("aria-current", i === hero.current); });
  $("heroText").classList.remove("fade"); void $("heroText").offsetWidth; $("heroText").classList.add("fade");
  restartTimer();
}
// restart the 5 second count after every manual change
function restartTimer() {
  clearInterval(hero.timer);
  hero.timer = setInterval(() => {
    const focused = $("hero").querySelector(":focus-visible");
    if (!hero.paused && !hero.hover && !focused && !document.hidden && !$("hero").hidden) showSlide(hero.current + 1);
  }, 5000);
}
function setupSlider() {
  $("slides").innerHTML = slides.map(s => `<i style="background-image:url(${window.FM_IMG[s.img]})"></i>`).join("");
  $("dots").innerHTML = slides.map((s,i) => `<button data-slide="${i}" aria-label="Slide ${i+1}"></button>`).join("");
  on("dots", "click", e => { const dot = e.target.closest("[data-slide]"); if (dot) showSlide(Number(dot.dataset.slide)); });
  on("prevSlide", "click", () => showSlide(hero.current - 1));
  on("nextSlide", "click", () => showSlide(hero.current + 1));
  on("slidePause", "click", () => { hero.paused = !hero.paused; setPauseIcon("slidePause", hero.paused, "Slider"); });
  on("heroBtn", "click", () => go(...slides[hero.current].go));
  on("hero", "pointerenter", e => { if (e.pointerType === "mouse") hero.hover = true; });
  on("hero", "pointerleave", () => hero.hover = false);
  let touchX = null;
  $("hero").addEventListener("touchstart", e => touchX = e.touches[0].clientX, {passive:true});
  $("hero").addEventListener("touchend", e => {
    const move = e.changedTouches[0].clientX - (touchX ?? e.changedTouches[0].clientX);
    if (Math.abs(move) > 50) showSlide(hero.current + (move < 0 ? 1 : -1));
  }, {passive:true});
  setPauseIcon("slidePause", hero.paused, "Slider");
  showSlide(0);
}

// ===== 10. Navigation =====
function openDropdown(open) { $("menu").hidden = !open; $("catBtn").setAttribute("aria-expanded", open); }
function openMobileNav(open) { $("navLinks").classList.toggle("open", open); $("menuBtn").setAttribute("aria-expanded", open); }
function navigate(target) {
  if (target === "offers-banner" || target === "about" || target === "contact") {
    if (state.view.type !== "home") go("home");
    const id = target === "offers-banner" ? "offers" : target;
    scrollToSection(id); setActive(target);
  } else go(target);
}
function setupNav() {
  $("menu").innerHTML = categories.map(([key,name]) => `<button data-cat="${key}">${name}</button>`).join("");
  on("menuBtn", "click", () => openMobileNav(!$("navLinks").classList.contains("open")));
  on("catBtn", "click", () => openDropdown($("menu").hidden));
  on("catBtn", "keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); openDropdown(true); $("menu").firstElementChild.focus(); }
  });
  on("menu", "keydown", e => {
    const items = [...$("menu").children], i = items.indexOf(document.activeElement), n = items.length;
    const next = {ArrowDown:(i+1)%n, ArrowUp:(i-1+n)%n, Home:0, End:n-1}[e.key];
    if (next !== undefined) { e.preventDefault(); items[next].focus(); }
  });
  document.querySelector(".drop")?.addEventListener("focusout", e => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) openDropdown(false);
  });
  // height of the sticky header (and menu bar), so headings are not hidden behind them
  const header = document.querySelector("header");
  const measure = new ResizeObserver(() => {
    if ($("navLinks").classList.contains("open")) return;
    const root = document.documentElement.style, sticky = getComputedStyle($("nav")).position === "sticky";
    root.setProperty("--head", header.offsetHeight + "px");
    root.setProperty("--nav", header.offsetHeight + (sticky ? $("nav").offsetHeight : 0) + "px");
  });
  measure.observe(header); measure.observe($("nav"));
}

// ===== 11. Events =====
function setupSearch() {
  on("search", "input", () => {
    $("clear").hidden = !$("search").value;
    state.view = {type: getWords().length ? "search" : "home"};
    showSuggestions(); render();
  });
  on("search", "focus", showSuggestions);
  on("search", "blur", hideSuggestions);   // closes on outside click
  on("search", "keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); hideSuggestions(); $("search").blur(); return; }
    if ($("suggest").hidden) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); moveSelection(e.key === "ArrowDown" ? 1 : -1); }
    if (e.key === "Enter" && active >= 0) { e.preventDefault(); choose(options[active]); }
  });
  on("searchForm", "submit", e => {
    e.preventDefault();
    if (!getWords().length) return $("search").focus();
    hideSuggestions(); $("search").blur(); go("search", undefined, true);
  });
  on("clear", "click", () => { go("home"); $("search").focus(); });
  on("suggest", "mousedown", e => e.preventDefault());
  on("suggest", "click", e => { const li = e.target.closest("li[data-i]"); if (li) choose(options[li.dataset.i]); });
}
function handleClick(e) {
  if (!e.target.closest(".drop")) openDropdown(false);
  if (!e.target.closest("#nav")) openMobileNav(false);
  const el = e.target.closest("[data-add],[data-minus],[data-remove],[data-wish],[data-cat],[data-go]");
  if (!el) return;
  const d = el.dataset;
  if (d.add) { const before = state.cart[d.add] || 0; changeQty(d.add, 1); if ((state.cart[d.add] || 0) > before && $("cart").hidden) toast("Added to cart"); }
  else if (d.minus) changeQty(d.minus, -1);
  else if (d.remove) changeQty(d.remove, -Infinity);
  else if (d.wish) toggleWish(d.wish);
  else if (d.cat) {
    if (el.closest("#cats") && cats.moved && e.detail) return;   // a drag is not a click (e.detail is 0 for the keyboard)
    openDropdown(false); openMobileNav(false); go("category", d.cat);
  } else if (d.go) { e.preventDefault(); openMobileNav(false); navigate(d.go); }
}
function setupEvents() {
  document.addEventListener("click", handleClick);
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!$("cart").hidden) openCart(false);
    else if (!$("menu").hidden) { openDropdown(false); $("catBtn").focus(); }
    else if ($("navLinks").classList.contains("open")) { openMobileNav(false); $("menuBtn").focus(); }
  });
  on("cartBtn", "click", () => openCart(true));
  on("cartBar", "click", () => openCart(true));
  on("close", "click", () => openCart(false));
  on("backdrop", "click", () => openCart(false));
  on("checkout", "click", () => { $("order").hidden = false; renderCart(); $("oName").focus(); });
  on("order", "submit", placeOrder);
  on("payChoice", "change", renderCart);
  on("order", "input", e => { if (e.target.getAttribute("aria-invalid") === "true") validate(e.target.id); });
  on("wishBtn", "click", () => go("wishlist"));
  // also update when the cart changes in another tab
  addEventListener("storage", () => {
    if (!state.loaded) return;
    state.cart = loadCart(state.cart); state.wish = loadWish(); render();
  });
  // show the latest stock and prices when the customer comes back to the page
  addEventListener("pageshow", e => { if (e.persisted) reload(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && $("order").hidden) reload(); });
}

setupNav(); setupSearch(); setupEvents(); setupCategories(); setupSlider();
$("title").textContent = "Loading products...";
reload();
})();

;
// ========== qrcode.js ==========
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

;
// ========== info.js ==========
// Footer links, footer categories and the help text (edit the text for your shop)
(() => {
"use strict";
const $ = id => document.getElementById(id);
const qa = list => list.map(([q, a]) => `<h4>${q}</h4><p>${a}</p>`).join("");
const pages = {
  faq: ["FAQs", qa([
    ["How do I log in?", "Enter your mobile number and type the OTP that arrives by SMS. No password is needed."],
    ["How do I pay?", "Cash on Delivery, or online by UPI when the checkout offers it."],
    ["What is the delivery charge?", "Delivery is free on orders above ₹499. Any charge for a smaller order is shown in your cart before you order."],
    ["Where can I see my order?", "Log in and open My Orders."],
    ["Can I cancel an order?", "Yes, from My Orders while it is Pending. After the shop packs it, it cannot be cancelled."]])],
  delivery: ["Delivery", "<p>Delivery is free on orders above ₹499. Any charge for a smaller order is shown in your cart before you order. You can pay by Cash on Delivery, or by UPI when the checkout offers it.</p>"],
  privacy: ["Account Privacy", qa([
    ["What we save", "Your mobile number, name, saved addresses, photo (if you add one) and your orders."],
    ["Why", "To log you in and deliver your orders."],
    ["SMS and cookies", "An SMS service receives your number to send the OTP. A cookie keeps you logged in for up to 30 days."],
    ["Your choice", "You can delete your account from My Account. Past orders stay in the shop's records."]])],
  terms: ["Terms", "<p>Prices and stock can change until an order is placed. Please check your address and number before ordering. The shop may cancel an order it cannot deliver.</p>"],
  security: ["Security", "<p>Login uses a one-time password. Never share your OTP with anyone. The site does not ask for card or bank details.</p>"],
  contact: ["Contact", "<p id=\"contactText\">Please contact the shop for help with an order.</p>"]
};
document.querySelectorAll("[data-fill]").forEach(el => el.innerHTML = pages[el.dataset.fill][1]);
$("footCats").innerHTML = FM.categories.map(([key, name]) => `<button type="button" data-cat="${key}">${name}</button>`).join("");
document.addEventListener("click", e => {
  const link = e.target.closest("[data-info]");
  if (!link) return;
  const [title, html] = pages[link.dataset.info];
  $("infoTitle").textContent = title;
  $("infoBody").innerHTML = html;
  if (link.dataset.info === "contact" && $("shopPhone").textContent) $("contactText").textContent = $("shopPhone").textContent;
  $("info").showModal();
});
$("info").addEventListener("click", e => { if (e.target === $("info") || e.target.closest("#infoClose")) $("info").close(); });
})();

;
// ========== location.js ==========
// Choose a delivery location; orders are allowed only inside the shop's area
(() => {
"use strict";
const {esc, api} = FM;
const $ = id => document.getElementById(id);
const KEY = "fm-location";
let area = null, place = null, found = [];
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const write = value => { try { localStorage.setItem(KEY, JSON.stringify(value)); } catch { /* this visit only */ } };
const none = () => `Sorry, delivery is not available at this location. We deliver within ${area.radiusKm} km of the shop.`;
function show() {
  $("locLabel").textContent = place ? place.name.split(",")[0] : "Select location";
  $("deliverTo").hidden = !place;
  $("deliverTo").textContent = place ? "Delivering to: " + place.name : "";
}
function select(next) {
  place = {name: next.name, lat: next.lat, lng: next.lng};
  write(place); show(); $("loc").close();
  $("orderError").textContent = "";   // "select your location" no longer applies
}
// the first time, a location has to be chosen: the window cannot be closed without one
const required = () => Boolean(area) && !place;
function open() {
  $("locClose").hidden = required();
  $("locError").textContent = "";
  $("locResults").innerHTML = "";
  $("loc").showModal();
}
// added to every order, so the shop can check it again
FM.where = () => place ? {lat: place.lat, lng: place.lng} : {};
FM.askLocation = () => {
  if (!area || place) return false;
  if (!$("loc").open) open();
  return true;
};

$("locBtn").addEventListener("click", open);
$("locForm").addEventListener("submit", async e => {
  e.preventDefault();
  $("locError").textContent = ""; $("locResults").textContent = "Searching...";
  try {
    found = await api("api/location/search?q=" + encodeURIComponent($("locQuery").value.trim()));
    $("locResults").innerHTML = found.map((p, i) => `<button type="button" data-place="${i}"${p.ok ? "" : " disabled"}>
      <span>${esc(p.name)}</span><small class="${p.ok ? "yes" : "no"}">${p.km} km • ${p.ok ? "Delivery available" : "Not available"}</small></button>`).join("");
    if (!found.length) $("locError").textContent = "No place found. Try a nearby landmark or PIN code.";
    else if (!found.some(p => p.ok)) $("locError").textContent = none();
  } catch (error) { $("locResults").textContent = ""; $("locError").textContent = error.message; }
});
$("locGps").addEventListener("click", () => {
  const failed = () => $("locError").textContent = "Could not read your location. Allow location access or type your area.";
  $("locError").textContent = "";
  if (!navigator.geolocation) return failed();
  navigator.geolocation.getCurrentPosition(async ({coords}) => {
    try {
      const here = {name: "Current location", lat: coords.latitude, lng: coords.longitude};
      const result = await api(`api/location/check?lat=${here.lat}&lng=${here.lng}`);
      if (result.ok) select(here); else $("locError").textContent = none();
    } catch (error) { $("locError").textContent = error.message; }
  }, failed, {enableHighAccuracy: true, timeout: 10000});
});
$("loc").addEventListener("click", e => {
  const row = e.target.closest("[data-place]");
  if (row) select(found[row.dataset.place]);
  if (!required() && (e.target === $("loc") || e.target.closest("#locClose"))) $("loc").close();
});
// Escape must not skip the location either
$("loc").addEventListener("cancel", e => { if (required()) e.preventDefault(); });
$("loc").addEventListener("close", () => { if (required() && !document.querySelector("dialog[open]")) open(); });
// checkout needs a location inside the area
$("checkout").addEventListener("click", () => { if (area && !place) open(); });

api("api/config").then(async config => {
  area = config.area;
  if (!area) return;
  $("locBtn").hidden = false;
  $("locHelp").textContent = `We deliver within ${area.radiusKm} km of Family Mart, Bhel Road, Khailar.`;
  const saved = read();
  if (saved) {
    const result = await api(`api/location/check?lat=${saved.lat}&lng=${saved.lng}`).catch(() => null);
    if (result?.ok) place = saved;
  }
  show();
  if (!place && !document.querySelector("dialog[open]")) open();
}).catch(() => {});
})();

;
// ========== account.js ==========
// Account window: log in with mobile OTP, then save your details and photo
(() => {
"use strict";
const {esc, api} = FM;
const $ = id => document.getElementById(id);
const titles = {otp:"Log in", code:"Enter OTP", account:"My Account", orders:"My Orders", addresses:"Saved Addresses",
  prescriptions:"My Prescriptions", giftcards:"E-Gift Cards", faq:"FAQs", privacy:"Account Privacy"};
let user = null, requireLogin = false, gateway = false;

function show(view, message = "") {
  document.querySelectorAll("#auth [data-view]").forEach(el => el.hidden = el.dataset.view !== view);
  $("authTitle").textContent = titles[view];
  $("authError").textContent = "";
  $("authNote").textContent = message;
  $("deleteConfirm").hidden = true;
  $("auth").scrollTop = 0;
}
// only our own small JPEG photos are shown
const photoTag = photo => /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo || "") ? `<img src="${photo}" alt="Profile photo">` : "";
function setUser(next) {
  user = next;
  $("accountLabel").textContent = !user ? "Login" : user.name.split(" ")[0] || "Account";
  $("accountIcon").innerHTML = photoTag(user?.photo) || '<i class="ic ic-user" aria-hidden="true"></i>';
  $("avatar").innerHTML = photoTag(user?.photo) || (user?.name[0] ? esc(user.name[0].toUpperCase()) : '<i class="ic ic-user" aria-hidden="true"></i>');
  $("removePhoto").hidden = !user?.photo;
  prefill();
}
// put saved details into the checkout form (never overwrites what is typed)
function prefill() {
  $("oPhone").readOnly = requireLogin && !!user;
  if (!user) return;
  if (requireLogin) $("oPhone").value = user.phone;
  [["oName","name"],["oPhone","phone"],["oAddress","address"],["oPin","pin"]].forEach(([id,key]) => {
    if (!$(id).value) $(id).value = user[key] || "";
  });
}
// the first order's details are kept, so they are not asked again
FM.saveDetails = async details => {
  if (!user || (user.name && user.address)) return;
  try { setUser((await api("api/auth/profile", "POST", details)).user); }
  catch { /* the order is already placed; the details can be typed again next time */ }
};
// QR code for this website, so it can be opened on a phone
function drawQr() {
  if (!$("qrBox")) return;
  const qr = qrcode(0, "M");
  qr.addData(FM.siteUrl || location.origin + "/");
  qr.make();
  $("qrBox").innerHTML = qr.createSvgTag({cellSize: 4, margin: 4, scalable: true});
  if (["localhost", "127.0.0.1"].includes(location.hostname) && !FM.siteUrl)
    $("qrText").textContent = "This QR code will work on your phone once the website is online.";
}
function showAccount(message = "") {
  show("account", message);
  $("who").textContent = "Mobile: " + user.phone;
  drawQr();
}
function showAddresses(message = "") {
  show("addresses", message);
  ["name","address","pin"].forEach(key => $("profileForm").elements[key].value = user[key] || "");
  loadAddresses();
}
function renderAddresses(list) {
  $("addressList").innerHTML = list.map(a => `<div class="row"><span><b>${esc(a.label)}</b><br><small>${esc(a.address)}, ${esc(a.pin)}</small></span>
    <span class="row-actions"><button type="button" class="link" data-default="${a.id}">Use as default</button><button type="button" class="link danger" data-remove="${a.id}">Delete</button></span></div>`).join("") || "<p>No other addresses saved.</p>";
}
async function loadAddresses() {
  try { renderAddresses(await api("api/auth/addresses")); }
  catch (error) { $("addressList").textContent = error.message; }
}
async function loadOrders() {
  $("myOrders").textContent = "Loading...";
  try {
    const orders = await api("api/auth/orders");
    $("myOrders").innerHTML = orders.map(o => `<div class="row"><span><b>Order #${o.id} • ₹${o.total}</b><br>
      <small>${o.items.map(i => `${esc(i.name)} × ${i.qty}`).join(", ")}</small><br><small>${o.payment === "UPI" ? (o.paid ? '<i class="ic ic-check" aria-hidden="true"></i> UPI payment successful' : "UPI • Payment not confirmed yet") : "Cash on Delivery"}</small></span><span class="row-actions"><b>${o.status === "New" ? "Pending" : esc(o.status)}</b>${o.status === "New" ? `<button type="button" class="link danger" data-cancel="${o.id}">Cancel order</button>` : ""}${gateway && o.payment === "UPI" && !o.paid && o.status !== "Cancelled" ? `<button type="button" class="link" data-paynow="${o.id}">Pay now</button>` : ""}</span></div>`).join("") || "<p>No orders yet.</p>";
  } catch (error) { $("myOrders").textContent = error.message; }
}
// the first tap asks, the second tap cancels
async function cancelOrder(button) {
  if (!button.dataset.sure) {
    button.dataset.sure = "yes";
    return button.textContent = "Tap again to cancel";
  }
  button.disabled = true;
  $("authError").textContent = ""; $("authNote").textContent = "";
  try {
    await api(`api/auth/orders/${button.dataset.cancel}/cancel`, "POST", {});
    $("authNote").textContent = "Order cancelled. If you already paid by UPI, contact the shop for your refund.";
    FM.reload?.();
  } catch (error) { showError(error); }
  loadOrders();
}
function open(view) {
  if (view === "account") return showAccount();
  if (view === "addresses") return showAddresses();
  show(view);
  if (view === "orders") loadOrders();
}
const showError = error => $("authError").textContent = error.message;
const actions = {
  otp: async data => {
    const result = await api("api/auth/otp/send", "POST", data);
    $("codeForm").reset();
    $("codeForm").elements.phone.value = data.phone;
    show("code", result.message);
    $("codeForm").elements.code.focus();
  },
  code: async data => {
    setUser((await api("api/auth/otp/verify", "POST", data)).user);
    $("otpForm").reset();
    // no address is asked at login: it is filled once, at checkout
    if (!$("cart").hidden) $("auth").close(); else showAccount("You are logged in.");
  },
  profile: async data => {
    setUser((await api("api/auth/profile", "POST", data)).user);
    // newly saved details replace what was in the checkout form
    ["oName","oAddress","oPin"].forEach(id => $(id).value = "");
    prefill();
    showAddresses("Details saved.");
  },
  address: async data => {
    renderAddresses(await api("api/auth/addresses", "POST", data));
    $("addressForm").reset();
    $("authNote").textContent = "Address added.";
  }
};
document.querySelectorAll("#auth form[data-action]").forEach(form => form.addEventListener("submit", async e => {
  e.preventDefault();
  const button = form.querySelector("button.add");
  button.disabled = true; $("authError").textContent = "";
  try { await actions[form.dataset.action](Object.fromEntries(new FormData(form))); }
  catch (error) { $("authError").textContent = error.message; }
  finally { button.disabled = false; }
}));

// center-crop to a 200px square, so the upload stays small
function resize(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const side = Math.min(img.width, img.height), canvas = document.createElement("canvas");
      canvas.width = canvas.height = 200;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 200, 200);
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 200, 200);
      URL.revokeObjectURL(url); resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("This photo could not be opened. Choose a JPG or PNG.")); };
    img.src = url;
  });
}
async function savePhoto(makePhoto) {
  $("authError").textContent = "";
  try { setUser((await api("api/auth/photo", "POST", {photo: await makePhoto()})).user); }
  catch (error) { $("authError").textContent = error.message; }
}
$("photoInput").addEventListener("change", () => {
  const file = $("photoInput").files[0];
  if (file) savePhoto(() => resize(file)).then(() => $("photoInput").value = "");
});
$("removePhoto").addEventListener("click", () => savePhoto(() => ""));

$("auth").addEventListener("click", e => {
  const link = e.target.closest("[data-show]");
  if (link) show(link.dataset.show);
  const view = e.target.closest("[data-open]");
  if (view && user) open(view.dataset.open);
  const payNow = e.target.closest("[data-paynow]");
  // close this window first, so the payment window is on top
  if (payNow) { $("auth").close(); FM.pay(Number(payNow.dataset.paynow)); }
  const cancel = e.target.closest("[data-cancel]");
  if (cancel) cancelOrder(cancel);
  const remove = e.target.closest("[data-remove]"), pick = e.target.closest("[data-default]");
  if (remove) api("api/auth/addresses/delete", "POST", {id: Number(remove.dataset.remove)}).then(renderAddresses).catch(showError);
  if (pick) api("api/auth/addresses/default", "POST", {id: Number(pick.dataset.default)}).then(result => {
    setUser(result.user);
    ["oAddress","oPin"].forEach(id => $(id).value = "");
    prefill();
    showAddresses("Default address changed.");
  }).catch(showError);
  if (e.target === $("auth") || e.target.closest("#authClose")) $("auth").close();
});
$("accountBtn").addEventListener("click", () => {
  if (user) showAccount(); else show("otp");
  $("auth").showModal();
});
$("logoutBtn").addEventListener("click", async () => {
  try {
    await api("api/auth/logout", "POST", {});
    setUser(null); $("order").reset(); show("otp", "You are logged out.");
  } catch (error) { $("authError").textContent = error.message; }
});
$("deleteAccount").addEventListener("click", () => $("deleteConfirm").hidden = false);
$("deleteNo").addEventListener("click", () => $("deleteConfirm").hidden = true);
$("deleteYes").addEventListener("click", async () => {
  try {
    await api("api/auth/delete", "POST", {});
    setUser(null); $("order").reset(); show("otp", "Your account is deleted.");
  } catch (error) { showError(error); }
});
// orders need a login: opens the login window and returns true when the visitor is not logged in
FM.askLogin = expired => {
  if (expired) setUser(null);
  if (!requireLogin || user) return false;
  if ($("loc").open) $("loc").close();
  show("otp", "Log in with OTP to place your order.");
  if (!$("auth").open) $("auth").showModal();
  return true;
};
$("checkout").addEventListener("click", () => { prefill(); FM.askLogin(); });
api("api/config").then(config => { if (config.pin) $("oPin").defaultValue = config.pin; requireLogin = !!config.requireLogin; gateway = !!config.upi?.gateway; prefill(); }).catch(() => {});
api("api/auth/me").then(result => setUser(result.user)).catch(() => setUser(null));
})();


// photos written in the page itself
document.querySelectorAll("img[data-img]").forEach(img => img.src = window.FM_IMG[img.dataset.img]);
