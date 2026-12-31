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
  if (route === "GET api/config") return {deliveryFee: 0, freeAbove: 499, phone: "", otp: true, area: {radiusKm: 5}, requireLogin: true, maxQty: 10, upi: {gateway: true, name: "Family Mart"}};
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
// ========== admin.js ==========
// Admin panel: product add, edit, delete
(() => {
"use strict";
const {categories, esc, thumb, api} = FM;
const $ = id => document.getElementById(id);
const fields = ["name","brand","unit","mrp","price","stock","cat","section"];
let items = [];         // products from the server
let editId = null;      // null = new product
let deleteId = null;    // delete needs a second click to confirm
let deleteTimer;
let pic = "";           // photo or emoji
let stockWas = 0;       // stock when the edit form was opened
const emoji = {vegetables:"🥬",fruits:"🍎",staples:"🌾",dairy:"🥛",snacks:"🍪",oil:"🫗",care:"🧴",household:"🧽"};

let toastTimer;
function toast(message) {
  $("toast").textContent = message; $("toast").hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").hidden = true, 2500);
}
function showPreview() {
  $("preview").innerHTML = thumb(pic || emoji[$("cat").value]);
  $("noPhoto").hidden = !pic;
}
function render() {
  const q = $("filter").value.trim().toLowerCase();
  $("sTotal").textContent = items.length;
  $("sLow").textContent = items.filter(p => p.stock > 0 && p.stock <= 4).length;
  $("sOut").textContent = items.filter(p => !p.stock).length;
  const list = items.filter(p => (p.name + " " + p.brand).toLowerCase().includes(q)).reverse();   // newest first
  $("list").innerHTML = list.map(p => `
    <div class="item">${thumb(p.pic)}
      <span class="info"><b>${esc(p.name)}</b><small>${esc(p.brand)} • ${esc(p.unit)} • ₹${p.price} (MRP ₹${p.mrp}) • Stock ${p.stock}</small></span>
      <button data-edit="${p.id}" aria-label="Edit ${esc(p.name)}">Edit</button>
      <button class="danger ${deleteId === p.id ? "sure" : ""}" data-delete="${p.id}" aria-label="Delete ${esc(p.name)}">${deleteId === p.id ? "Confirm delete?" : "Delete"}</button>
    </div>`).join("") || "<p>No products found.</p>";
}
// show the login form or the dashboard
function showLogin(needed) {
  $("login").hidden = !needed; $("dashboard").hidden = needed; $("logout").hidden = needed;
}
// run a server call; go back to login if the session has ended
async function run(work) {
  try { await work(); return true; }
  catch (error) {
    if (error.stock !== undefined) { stockWas = error.stock; $("stock").value = error.stock; }
    if (error.status === 401) showLogin(true);
    else { $("error").textContent = error.message; toast(error.message); }
    return false;
  }
}
async function refresh() {
  const ok = await run(async () => {
    const orders = await api("api/admin/orders");   // fails first if not logged in
    items = await api("api/products");
    showLogin(false); render(); renderOrders(orders);
  });
  // server not reachable on first load: show the login form, not a blank page
  if (!ok && $("dashboard").hidden) showLogin(true);
}
// new order alert: sound, message and a number in the tab title (while this page is open)
let lastOrder = null, seenCancels = null, audio = null;
const pageTitle = document.title;
document.addEventListener("click", () => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (Audio) (audio ||= new Audio()).resume();
});
function beep() {
  if (!audio || audio.state !== "running") return;
  [0, 0.25, 0.5].forEach(at => {
    const tone = audio.createOscillator(), volume = audio.createGain();
    tone.frequency.value = 880; volume.gain.value = 0.2;
    tone.connect(volume).connect(audio.destination);
    tone.start(audio.currentTime + at); tone.stop(audio.currentTime + at + 0.15);
  });
}
function alertNew(orders) {
  const newest = orders.reduce((max, o) => Math.max(max, o.id), 0);
  if (lastOrder !== null && newest > lastOrder) { beep(); toast(`🔔 New order #${newest}`); }
  lastOrder = newest;
  const cancels = orders.filter(o => o.cancelled_by === "customer").map(o => o.id);
  const fresh = seenCancels && cancels.find(id => !seenCancels.has(id));
  if (fresh) { beep(); toast(`❌ Order #${fresh} was cancelled by the customer`); }
  seenCancels = new Set(cancels);
  const waiting = orders.filter(o => o.status === "New").length;
  document.title = waiting ? `(${waiting}) ${pageTitle}` : pageTitle;
}
const mapLink = o => o.lat == null ? "" : `<small>📍 ${o.km} km from shop • <a href="https://www.google.com/maps/search/?api=1&amp;query=${Number(o.lat)},${Number(o.lng)}" target="_blank" rel="noopener">Open in Google Maps</a></small>`;
function renderOrders(orders) {
  alertNew(orders);
  $("orders").innerHTML = orders.map(o => `
    <div class="item"><span class="info">
      <b>Order #${o.id} • ₹${o.total}${o.delivery ? ` (delivery ₹${o.delivery})` : ""}</b>
      <small>${new Date(o.created_at.replace(" ","T") + "Z").toLocaleString("en-IN")}</small>
      <small>${esc(o.name)} • ${esc(o.phone)} • ${esc(o.address)} - ${esc(o.pin)}</small>
      ${mapLink(o)}
      ${o.cancelled_by === "customer" ? `<small><b>❌ Cancelled by customer. Do not send.${o.payment === "UPI" ? " If money came by UPI, refund it." : ""}</b></small>` : ""}
      <small><b>${o.payment === "UPI" ? (o.paid ? "UPI • Paid ✅" : o.rzp_order ? "Online • NOT PAID: do not send" : "UPI • NOT CONFIRMED: check your UPI app") : "Cash on Delivery"}</b></small>
      ${o.payment === "UPI" && !o.paid && !o.rzp_order && o.status !== "Cancelled" ? `<button class="link" data-paid="${o.id}">Money received: mark paid</button>` : ""}
      <small>${o.items.map(i => `${esc(i.name)} (${esc(i.unit)}) × ${i.qty}`).join(", ")}</small></span>
      <select data-order="${o.id}" aria-label="Status of order ${o.id}" ${["Delivered","Cancelled"].includes(o.status) ? "disabled" : ""}>
        ${["New","Packed","Delivered","Cancelled"].map(s => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
      </select></div>`).join("") || "<p>No orders yet.</p>";
}
function clearForm() {
  editId = null; pic = "";
  $("form").reset(); $("error").textContent = "";
  $("formTitle").textContent = "Add new product";
  $("saveBtn").textContent = "Add product";
  $("cancel").hidden = true;
  showPreview();
}
function startEdit(id) {
  const p = items.find(x => x.id === id);
  if (!p) return;
  clearForm();
  editId = id; pic = p.pic; stockWas = p.stock;
  fields.forEach(f => $(f).value = p[f] || (f === "stock" ? 0 : ""));
  $("formTitle").textContent = "Edit product";
  $("saveBtn").textContent = "Save changes";
  $("cancel").hidden = false;
  showPreview();
  $("form").scrollIntoView({block:"start"});
  $("name").focus({preventScroll:true});
}
function check(p) {
  if (!p.name || !p.brand || !p.unit) return "Enter the name, brand and unit.";
  if (!(p.price > 0) || !(p.mrp > 0)) return "MRP and selling price must be greater than 0.";
  if (p.price > p.mrp) return "Selling price cannot be higher than MRP.";
  if ($("stock").value === "" || !Number.isInteger(p.stock) || p.stock < 0) return "Stock must be a whole number, 0 or more.";
  const same = items.some(x => x.id !== editId && x.name.toLowerCase() === p.name.toLowerCase() && x.unit.toLowerCase() === p.unit.toLowerCase());
  return same ? "This product (same name and unit) already exists." : "";
}
async function submit(e) {
  e.preventDefault();
  const p = {
    name: $("name").value.trim(), brand: $("brand").value.trim(), unit: $("unit").value.trim(),
    mrp: Number($("mrp").value), price: Number($("price").value), stock: Number($("stock").value),
    cat: $("cat").value, section: $("section").value, pic: pic || emoji[$("cat").value]
  };
  const problem = check(p);
  if (problem) { $("error").textContent = problem; return; }
  $("saveBtn").disabled = true;
  const ok = await run(() => editId === null ? api("api/admin/products", "POST", p) : api("api/admin/products/" + editId, "PUT", {...p, stockWas}));
  $("saveBtn").disabled = false;
  if (!ok) return;
  toast(editId === null ? "Product added" : "Product updated");
  clearForm(); refresh();
}
// shrink large photos to 320px so they fit in storage
function readPhoto() {
  const file = $("photo").files[0];
  if (!file) return;
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const scale = Math.min(1, 320 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    pic = canvas.toDataURL("image/jpeg", 0.82);
    URL.revokeObjectURL(url); showPreview();
  };
  img.onerror = () => { URL.revokeObjectURL(url); $("error").textContent = "This photo could not be opened. Choose a JPG or PNG."; };
  img.src = url;
}

$("cat").innerHTML = categories.map(([key,name]) => `<option value="${key}">${name}</option>`).join("");
$("form").addEventListener("submit", submit);
$("cancel").addEventListener("click", clearForm);
$("photo").addEventListener("change", readPhoto);
$("noPhoto").addEventListener("click", () => { pic = ""; $("photo").value = ""; showPreview(); });
$("cat").addEventListener("change", showPreview);
$("filter").addEventListener("input", render);
$("refresh").addEventListener("click", refresh);
$("list").addEventListener("click", async e => {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.dataset.edit) return startEdit(Number(button.dataset.edit));
  const id = Number(button.dataset.delete);
  clearTimeout(deleteTimer);
  if (deleteId !== id) {
    deleteId = id; render();
    // forget an unconfirmed delete, otherwise new orders would stop appearing
    deleteTimer = setTimeout(() => { deleteId = null; render(); }, 6000);
    $("list").querySelector(`[data-delete="${id}"]`).focus();
    return;
  }
  deleteId = null;
  if (await run(() => api("api/admin/products/" + id, "DELETE"))) {
    toast("Product deleted");
    if (editId === id) clearForm();
    refresh();
  }
});
$("orders").addEventListener("click", async e => {
  const button = e.target.closest("[data-paid]");
  if (!button) return;
  if (await run(() => api(`api/admin/orders/${button.dataset.paid}/paid`, "PATCH", {}))) toast("Marked as paid");
  refresh();
});
$("orders").addEventListener("change", async e => {
  const select = e.target.closest("[data-order]");
  if (!select) return;
  if (await run(() => api("api/admin/orders/" + select.dataset.order, "PATCH", {status: select.value}))) toast("Order updated");
  refresh();
});
$("login").addEventListener("submit", async e => {
  e.preventDefault();
  $("loginError").textContent = "";
  try { await api("api/admin/login", "POST", {password: $("password").value}); }
  catch (error) { $("loginError").textContent = error.message; return; }
  $("login").reset(); refresh();
});
$("logout").addEventListener("click", async () => { await run(() => api("api/admin/logout", "POST", {})); showLogin(true); });
clearForm(); refresh();
// check for new orders every 20 seconds, also when another tab is in front
setInterval(() => {
  if (!$("dashboard").hidden && !document.activeElement.matches("[data-order]") && deleteId === null) refresh();
}, Number(window.FM_REFRESH_MS) || 20000);
})();

