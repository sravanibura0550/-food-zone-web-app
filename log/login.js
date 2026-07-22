"use strict";

/* ── TYPING EFFECT ── */
const phrases = [
  "Order food in seconds 🚀",
  "Fresh & hot delivery 🍕",
  "Exclusive premium deals 🏷"
];
let pIdx=0, cIdx=0, deleting=false;
function typeEffect(){
  const el = document.getElementById("typing");
  if(!el) return;
  const current = phrases[pIdx];
  el.textContent = deleting
    ? current.substring(0, cIdx-1)
    : current.substring(0, cIdx+1);
  deleting ? cIdx-- : cIdx++;
  if(!deleting && cIdx === current.length){
    setTimeout(()=>{ deleting=true; }, 1400);
  } else if(deleting && cIdx === 0){
    deleting = false;
    pIdx = (pIdx+1) % phrases.length;
  }
  setTimeout(typeEffect, deleting ? 55 : 90);
}
typeEffect();

/* ── LIVE CLOCK ── */
function updateClock(){
  const el = document.getElementById("clock");
  if(!el) return;
  el.textContent = new Date().toLocaleTimeString('en-US',{
    hour:'2-digit', minute:'2-digit', second:'2-digit'
  });
}
setInterval(updateClock, 1000);
updateClock();

/* ── TOGGLE PASSWORD ── */
function togglePassword(){
  const p = document.getElementById("password");
  const e = document.getElementById("eye");
  if(p.type === "password"){
    p.type = "text";
    e.className = "fa-solid fa-eye-slash";
  } else {
    p.type = "password";
    e.className = "fa-solid fa-eye";
  }
}

/* ── LOGIN ── */
function login(){
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();
  if(!u || !p){
    showPopup("⚠️ Please fill all fields", "#ef4444");
    return;
  }
  showPopup("✅ Welcome " + u + "! Login Successful 🎉", "#22c55e");
}

function showPopup(msg, color="#22c55e"){
  const pop = document.getElementById("popup");
  if(!pop) return;
  pop.textContent = msg;
  pop.style.background = color;
  pop.classList.add("show");
  setTimeout(()=> pop.classList.remove("show"), 3200);
}

/* ── AI ASSISTANT TOGGLE ── */
let assistantOpen = false;

function openAssistant(){
  const box = document.getElementById("assistantBox");
  if(!box) return;
  assistantOpen = true;
  box.style.display = "flex";
  setTimeout(()=> document.getElementById("userInput")?.focus(), 100);
}

function closeAssistant(){
  const box = document.getElementById("assistantBox");
  if(!box) return;
  assistantOpen = false;
  box.style.display = "none";
}

/* AI button: clicking toggles open/close */
document.addEventListener("DOMContentLoaded", ()=>{
  const aiBtn = document.querySelector(".ai-button");
  if(aiBtn){
    aiBtn.onclick = ()=>{
      assistantOpen ? closeAssistant() : openAssistant();
    };
  }
});

/* ── QUICK CHIP ── */
function quickAsk(text){
  const input = document.getElementById("userInput");
  if(input){ input.value = text; }
  sendMessage();
}

/* ── AI KNOWLEDGE BASE ── */
const aiKB = {
  "menu":      "🍔 Our menu includes:\n• Burgers from ₹99\n• Pizzas from ₹149\n• Biryani from ₹179\n• Wraps from ₹89\n• Desserts from ₹59\nWhat would you like? 😋",
  "burger":    "🍔 Signature Burgers:\n• Classic Smash — ₹129\n• Spicy Chicken — ₹149\n• Double Patty — ₹179\n• Veg Delight — ₹99",
  "pizza":     "🍕 Hot Pizzas:\n• Margherita — ₹149\n• BBQ Chicken — ₹199\n• Paneer Special — ₹179\n• Farm Fresh Veg — ₹159",
  "biryani":   "🍛 Biryani Options:\n• Chicken Biryani — ₹199\n• Mutton Biryani — ₹249\n• Veg Biryani — ₹149\n• Prawns Biryani — ₹279",
  "delivery":  "🚚 Delivery Info:\n• Average time: 25–35 mins\n• Free delivery above ₹299\n• Live GPS tracking available\n• Available 8AM – 11PM",
  "offer":     "🏷 Today's Offers:\n• FOOD40 — 40% off first order\n• FREEDEL — Free delivery on ₹299+\n• COMBO2 — Buy 2 get 1 free\n• FLAT50 — ₹50 off on ₹200+",
  "discount":  "🏷 Today's Offers:\n• FOOD40 — 40% off first order\n• FREEDEL — Free delivery on ₹299+\n• COMBO2 — Buy 2 get 1 free\n• FLAT50 — ₹50 off on ₹200+",
  "best":      "⭐ Best Sellers This Week:\n1. Smash Burger — ₹129\n2. Chicken Biryani — ₹199\n3. Loaded Fries — ₹89\n4. Paneer Pizza — ₹179\n5. Mango Shake — ₹79",
  "seller":    "⭐ Best Sellers This Week:\n1. Smash Burger — ₹129\n2. Chicken Biryani — ₹199\n3. Loaded Fries — ₹89\n4. Paneer Pizza — ₹179\n5. Mango Shake — ₹79",
  "price":     "💰 Prices start from ₹59. Budget meals under ₹149 available!\nUse code FOOD40 for 40% off 🎉",
  "cost":      "💰 Prices start from ₹59. Budget meals under ₹149 available!\nUse code FOOD40 for 40% off 🎉",
  "hours":     "🕐 We're open every day 8AM – 11PM\nIncluding weekends & holidays!",
  "time":      "🕐 We're open every day 8AM – 11PM\nIncluding weekends & holidays!",
  "open":      "🕐 We're open every day 8AM – 11PM\nIncluding weekends & holidays!",
  "payment":   "💳 Payment Methods:\n• UPI (GPay, PhonePe, Paytm)\n• Credit / Debit Cards\n• Cash on Delivery\n• Net Banking",
  "pay":       "💳 Payment Methods:\n• UPI (GPay, PhonePe, Paytm)\n• Credit / Debit Cards\n• Cash on Delivery\n• Net Banking",
  "upi":       "💳 Yes! We accept all UPI apps:\nGPay, PhonePe, Paytm & more ✅",
  "hello":     "👋 Hey there! I'm Chef AI, your food buddy!\nHow can I help you today? 😊",
  "hi":        "👋 Hi! Ready to order something delicious? 🍔🍕",
  "hey":       "👋 Hey! What can I get for you today? 😋",
  "thanks":    "😊 You're welcome! Enjoy your meal! 🍽️",
  "thank":     "😊 You're welcome! Enjoy your meal! 🍽️",
  "help":      "🤖 I can help with:\n• Menu & prices 🍔\n• Delivery info 🚚\n• Today's offers 🏷\n• Best sellers ⭐\n• Payment methods 💳\nJust ask! 😊",
  "veg":       "🥗 Veg Options:\n• Veg Burger — ₹99\n• Paneer Pizza — ₹179\n• Veg Biryani — ₹149\n• Veg Wrap — ₹89\n• Veg Loaded Fries — ₹89",
  "nonveg":    "🍗 Non-Veg Options:\n• Chicken Burger — ₹149\n• BBQ Chicken Pizza — ₹199\n• Chicken Biryani — ₹199\n• Chicken Wrap — ₹119",
  "dessert":   "🍰 Desserts:\n• Gulab Jamun — ₹59\n• Chocolate Brownie — ₹79\n• Ice Cream — ₹69\n• Mango Kulfi — ₹75",
  "drink":     "🥤 Beverages:\n• Mango Shake — ₹79\n• Cold Coffee — ₹89\n• Fresh Lime Soda — ₹59\n• Lassi — ₹69",
  "shake":     "🥤 Shakes Available:\n• Mango Shake — ₹79\n• Chocolate Shake — ₹89\n• Strawberry Shake — ₹85\n• Oreo Shake — ₹99",
  "track":     "📍 Order Tracking:\nAfter placing your order, you'll get a live tracking link via SMS. Avg delivery: 25–35 mins 🚚",
  "cancel":    "❌ Cancellation Policy:\nYou can cancel within 5 minutes of placing the order. Call 1800-FOOD-HUB for help.",
  "contact":   "📞 Contact Us:\n• Phone: 1800-FOOD-HUB\n• Email: support@foodhub.com\n• Chat: Available 24/7 right here! 😊",
};

function getBotReply(msg){
  const m = msg.toLowerCase();
  for(const key in aiKB){
    if(m.includes(key)) return aiKB[key];
  }
  return "🤔 Hmm, I didn't quite get that.\nTry asking about:\n• Menu  • Offers\n• Delivery  • Payment\nOr type 'help' 😊";
}

/* ── SEND MESSAGE ── */
function sendMessage(){
  const input = document.getElementById("userInput");
  const body  = document.getElementById("chatBody");
  if(!input || !body) return;

  const msg = input.value.trim();
  if(!msg) return;
  input.value = "";

  /* User bubble */
  const userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.textContent = msg;
  body.appendChild(userDiv);

  /* Typing dots */
  const typingDiv = document.createElement("div");
  typingDiv.className = "typing-indicator";
  typingDiv.innerHTML = "<span></span><span></span><span></span>";
  body.appendChild(typingDiv);
  body.scrollTop = body.scrollHeight;

  /* Bot reply */
  setTimeout(()=>{
    body.removeChild(typingDiv);
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.style.whiteSpace = "pre-line";
    botDiv.textContent = getBotReply(msg);
    body.appendChild(botDiv);
    body.scrollTop = body.scrollHeight;
  }, 900);
}

/* Enter key support */
document.addEventListener("DOMContentLoaded", ()=>{
  const inp = document.getElementById("userInput");
  if(inp){
    inp.addEventListener("keydown", e=>{
      if(e.key === "Enter") sendMessage();
    });
  }
});