import HsaBadge from '../components/HsaBadge.js';
import Address from '../components/Address';
import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

// ---- EDIT HERE: menu, prices, shots, hours ----
const byPrice = (a, b) => a.price - b.price; // menus always show lowest price first
const VITS = ['B complex', 'Vitamin B12', 'Vitamin C'];
const MEDS_NOTE = 'Includes medication. The clinician decides whether it is right for you.';
// aka = the short line under the name. Pictures: /public/iv/<photo or id>.jpg, with the name printed on the bag,
// so a renamed drip needs a new picture. consult: true = needs a consultation before it can be booked.
export const DRIPS = [
  { id: 'hydrate', group: 'Everyday', name: 'Hydrate', aka: 'Fluids and electrolytes', price: 240, line: 'Fluids in. Feet up.', has: ['IV fluids', 'Electrolytes'] },
  { id: 'energize', group: 'Everyday', name: 'Energize', aka: 'Energy', price: 290, line: 'B vitamins and C for the days that don’t end.', has: VITS },
  { id: 'b12', mins: 30, group: 'Everyday', name: 'Quick B12', aka: 'About 30 minutes', price: 159, line: 'In, B12, back to your day.', has: ['IV fluids', 'Vitamin B12'], note: 'Four a month is $540 with the Quick B12 plan. The clinician decides how often is right for you.' },
  { id: 'myers', group: 'Everyday', name: 'Myers’ Cocktail', aka: 'Vitamins and magnesium', price: 290, line: 'The classic, in one bag.', has: [...VITS, 'Magnesium', 'Calcium'], note: 'Tell the clinician if you have kidney or heart problems, or take digoxin.' },
  { id: 'reset', group: 'Everyday', name: 'Reset', aka: 'A fresh start', price: 240, line: 'Long flight. Long weekend. Long week ahead.', has: ['IV fluids', 'B complex', 'Magnesium', 'Zinc', 'Manganese', 'Copper'], note: 'Tell the clinician if you have kidney or heart problems. If you have a fever or feel sick, wait until you’re better. Leg pain or swelling, chest pain or trouble breathing after a flight needs medical care right away, not a drip.' },
  { id: 'defend', group: 'Everyday', name: 'Defend Immunity', aka: 'Vitamin C and glutathione', price: 240, line: 'Backup for cold season.', has: ['Vitamin C', 'Glutathione', 'Zinc'] },
  { id: 'vitc', group: 'Everyday', name: 'Vitamin C', aka: 'One vitamin, one bag', price: 240, line: 'Just the C, nothing else to think about.', has: ['IV fluids', 'Vitamin C'], note: 'The clinician sets your dose. A higher dose may need a blood test (G6PD) first.' },
  { id: 'glow', group: 'Everyday', name: 'Glow', aka: 'Beauty', price: 290, line: 'Biotin, vitamin C and glutathione. Skin day.', has: [...VITS, 'Biotin', 'Glutathione'] },
  { id: 'focus', group: 'Everyday', name: 'Focus', aka: 'Taurine, ALA and B6', price: 240, line: 'For days with too many tabs open.', has: ['IV fluids', 'Taurine', 'Vitamin B6', 'Alpha lipoic acid'], note: 'Tell the clinician if you have diabetes, low blood sugar or a thyroid problem, or could be pregnant.' },
  { id: 'golden', group: 'Everyday', name: 'Golden Glow', aka: 'For tan lovers', price: 240, line: 'For skin that looks its best with a tan.', has: ['IV fluids', 'Vitamin C', 'Biotin', 'Zinc'], note: 'This drip doesn’t tan you or deepen a tan. Ask the clinician before you tan the same day.' },
  { id: 'hangover', group: 'Bounce back', name: 'Hangover', aka: 'The morning after', price: 290, line: 'Last night was fun. This is for today.', has: ['B complex', 'Magnesium', 'Zinc', 'Manganese', 'Copper', 'Anti-nausea medication'], note: MEDS_NOTE + ' Tell them if you have a heart rhythm problem or kidney problems.' },
  { id: 'settle', group: 'Bounce back', name: 'Settle', aka: 'Upset stomach', price: 290, line: 'Easy on the stomach. Nothing to swallow.', has: [...VITS, 'Antacid', 'Anti-nausea medication'], note: MEDS_NOTE + ' See a doctor first if you have a high fever, blood, severe pain, or can’t keep fluids down for a day.' },
  { id: 'migraine', group: 'Bounce back', name: 'Migraine Relief', aka: 'Magnesium and B12', price: 340, line: 'A quiet chair and a slow drip.', has: ['Vitamin B12', 'Magnesium', 'Anti-nausea medication', 'Anti-inflammatory medication', 'Diphenhydramine'], note: MEDS_NOTE + ' Diphenhydramine can make you drowsy, so plan a ride home. A sudden, severe headache needs emergency care, not a drip.' },
  { id: 'pms', group: 'Bounce back', name: 'PMS', aka: 'That time of the month', price: 240, line: 'Heat pad, blanket, drip.', has: ['IV fluids', 'B complex', 'Vitamin B6', 'Vitamin B12', 'Magnesium', 'Calcium'], note: 'Tell the clinician if you have kidney or heart problems, take digoxin, or could be pregnant. See a doctor for severe pain or very heavy bleeding.' },
  { id: 'prefast', group: 'Fasting and Recovery', name: 'Pre-Fast', aka: 'Before a fast', price: 240, line: 'Fill up today. Fast tomorrow.', has: ['IV fluids', 'Electrolytes', 'B vitamins'] },
  { id: 'postfast', group: 'Fasting and Recovery', name: 'Post-Fast', aka: 'After a fast', price: 240, line: 'Fast’s over. Welcome back.', has: ['IV fluids', 'Electrolytes', 'Vitamins'] },
  { id: 'recovery', group: 'Fasting and Recovery', name: 'Recovery', aka: 'After a workout', price: 340, line: 'You did the work. Now sit down.', has: ['B complex', 'Vitamin C', 'Amino acids', 'Magnesium', 'Zinc', 'Manganese', 'Copper'], note: 'The amino acids are arginine, lysine, proline and carnitine. Tell the clinician if you have kidney or heart problems, or take blood thinners or blood pressure medicine.' },
  { id: 'longevity', group: 'Specialty', name: 'Longevity', aka: 'Healthy aging', price: 290, line: 'Playing the long game.', has: ['B complex', 'Vitamin B12', 'Magnesium', 'Acetylcysteine (NAC)'], note: 'Tell the clinician if you have asthma or kidney problems, or take nitroglycerin or blood thinners.' },
  { id: 'defendmax', group: 'Specialty', name: 'Defend Immunity Max', aka: 'High-dose vitamin C', price: 360, line: 'Defend Immunity, turned all the way up.', has: ['B complex', 'Vitamin B12', 'High-dose vitamin C', 'High-dose glutathione', 'Zinc'], note: 'High-dose vitamin C may need a blood test (G6PD) first.' },
  { id: 'allin', group: 'Specialty', name: 'All-Inclusive', aka: 'The full vitamin mix', price: 360, line: 'Can’t pick one? Take them all.', has: [...VITS, 'MIC', 'Magnesium', 'Glutathione', 'Biotin', 'Zinc'] },
  { id: 'nad-1', photo: 'nad', level: 'Starter', mins: 90, group: 'Specialty', name: 'NAD+', aka: 'Three dose levels', price: 480, line: 'The one people ask for by name. Bring a book.', has: ['NAD+, starter dose'], note: 'The clinician sets your dose. NAD+ runs slowly.' },
  { id: 'nad-2', photo: 'nad', level: 'Mid', mins: 180, group: 'Specialty', name: 'NAD+', aka: 'Three dose levels', price: 780, line: 'The one people ask for by name. Bring a book.', has: ['NAD+, mid dose'], note: 'The clinician sets your dose. NAD+ runs slowly.' },
  { id: 'nad-3', photo: 'nad', level: 'High', mins: 240, group: 'Specialty', name: 'NAD+', aka: 'Three dose levels', price: 960, line: 'The one people ask for by name. Bring a book.', has: ['NAD+, high dose'], note: 'The clinician sets your dose. NAD+ runs slowly.' },
  { id: 'recharge-1', photo: 'recharge', level: 'Niagen', group: 'Specialty', name: 'Niagen', aka: 'Two dose levels', price: 399, line: 'The shorter sit. In and out in about an hour.', has: ['Niagen (nicotinamide riboside)'], note: 'The clinician sets your dose.' },
  { id: 'recharge-2', photo: 'recharge', level: 'Niagen Max', group: 'Specialty', name: 'Niagen Max', aka: 'Two dose levels', price: 780, line: 'The shorter sit. In and out in about an hour.', has: ['Niagen (nicotinamide riboside), higher dose'], note: 'The clinician sets your dose.' },
  { id: 'restore', group: 'Specialty', name: 'Restore', aka: 'Iron', price: 480, consult: true, line: 'For low iron, confirmed by a blood test.', has: ['IV iron', 'At least 30 minutes of monitoring afterward'], note: 'You need recent blood work and the clinician’s approval first. Iron can cause serious allergic reactions, so it starts with a consultation. The $100 fee goes toward your IV.' },
].sort(byPrice);
// Shown when someone opens a drip: what it's for and how you may feel after. Draft wording: the clinician must approve it.
const ABOUT = {
  hydrate: "Plain hydration, for days when you’re run dry from heat, travel, a workout or not drinking enough. If you came in thirsty and worn out, you may feel fresher by the time the bag is done. Most people go right back to their day.",
  energize: "B vitamins and vitamin C, for busy stretches when you feel low on energy. Some people feel more awake the same day, others notice nothing big. It isn’t a caffeine kick, so there’s no crash.",
  b12: "A short drip with one job: vitamin B12, which your body uses to turn food into energy. If you run low on B12, you may feel the difference over the next few days. If your levels are already fine, expect it to be subtle.",
  myers: "The best-known vitamin drip, with B vitamins, B12, vitamin C, magnesium and calcium. People choose it as an all-around pick-me-up. The magnesium and calcium can feel warm going in, and many people leave feeling relaxed.",
  reset: "Fluids, B vitamins and minerals for after travel, a packed weekend or a week that wore you out. Plan on a quiet hour in the chair. Many people leave feeling hydrated and rested, and the magnesium can feel warm going in.",
  defend: "Vitamin C, glutathione and zinc, for cold season, travel or a busy stretch around people. It supports your normal immune system, but it won’t stop or cure a cold. Most people feel hydrated and rested afterward.",
  vitc: "Vitamin C and fluids, for people who want just that one vitamin. It’s an antioxidant, and your body uses it for skin and normal immune function. You’ll likely feel hydrated afterward, without a big energy change.",
  glow: "Our beauty drip, with biotin, vitamin C and glutathione, picked with skin, hair and nails in mind. Skin can look a little fresher when you’re well hydrated. Hair and nails grow slowly, so don’t expect a change there overnight.",
  focus: "Fluids with taurine, alpha lipoic acid and vitamin B6, for busy days when your mind feels stretched thin. Alpha lipoic acid is an antioxidant that can lower blood sugar, so eat something before you come in. Research on drips for focus is limited, so some people don’t notice a change.",
  golden: "Made for people who tan: fluids, vitamin C, biotin and zinc, chosen with skin in mind. Hydrated skin tends to look smoother and less dry, which shows off a tan. You should feel refreshed afterward.",
  hangover: "Fluids, B vitamins, minerals and anti-nausea medicine, for the day after a big night. Many people feel less queasy by the end of the bag. You may still be tired, so take it easy and don’t drive if you feel drowsy.",
  settle: "Fluids plus medicine for an upset, queasy stomach, for when it’s hard to keep things down. Your stomach may feel calmer by the end of the drip. Go slow with food and drink for the rest of the day.",
  migraine: "Magnesium, B12 and medicine for pain and nausea, for people who already know they get migraines. Relief varies: some people feel better before they leave, others need more time. Expect to feel sleepy, and plan a ride home.",
  pms: "Fluids, magnesium, calcium and B vitamins, including B6 and B12, for the days before or during your period. The magnesium and calcium can feel warm going in, and many people leave feeling relaxed. Research on drips for PMS is limited, so results vary.",
  prefast: "Fluids, electrolytes and B vitamins before you start a fast, so you go in well hydrated. You may feel comfortably full of fluids and need the bathroom soon after. Eat your normal meal too, because a drip doesn’t replace food.",
  postfast: "Fluids, electrolytes and vitamins to help you rehydrate once a fast is over. If you’re lightheaded or drained from not drinking, you may feel steadier afterward. Tell the clinician how long you fasted, and start back with a light meal.",
  recovery: "For after a hard workout, race or game, with fluids, vitamins, amino acids, magnesium and zinc. You may feel rehydrated and more relaxed. Sore muscles still need rest, food and sleep.",
  longevity: "B vitamins, B12, magnesium and acetylcysteine (NAC), which your body uses to make glutathione, an antioxidant. People choose it with healthy aging in mind, but research hasn’t shown that a drip slows aging. NAC can cause flushing, itching or a reaction in some people, so tell the nurse right away if you feel off.",
  defendmax: "The bigger version of Defend Immunity, with high-dose vitamin C, more glutathione and added zinc. It supports your normal immune system, but it doesn’t treat or prevent illness. Most people feel hydrated and rested, and some feel a little queasy if it runs fast.",
  allin: "Everything in our vitamin lineup in one bag, for people who don’t want to choose. You get B vitamins, vitamin C, magnesium, glutathione, biotin and zinc. Many people leave feeling hydrated and relaxed, and the magnesium can feel warm.",
  nad: "NAD+ is something your cells use to make energy, and people choose it for focus and healthy aging. The research on drips is still early, and results vary. While it runs you may feel warm, queasy or tight in the chest, so tell the nurse and they’ll slow it down.",
  recharge: "Niagen is a form of vitamin B3 that your body turns into NAD+. People choose it for the same reasons as NAD+, with a shorter visit. Research is still early, so some people feel more energy and some don’t notice a change.",
  restore: "Iron for people whose blood test shows they’re low and whose clinician agrees an IV makes sense. You probably won’t feel different the same day, since energy usually builds over a few weeks. You’ll stay at least 30 minutes afterward so we can watch for a reaction.",
};
const dripName = (d) => d.name + (d.level && d.level !== d.name ? ', ' + d.level.toLowerCase() : '');
// Memberships: covers = which drips a plan pays for.
const PLANS = [
  { id: 'one', name: 'Monthly', price: 250, list: ['Free consultation', '1 drip a month (any drip up to $290)', '1 free $25 booster a month'], save: 'Save up to $65 a month', covers: (d) => d.price <= 290 },
  { id: 'two', name: 'Twice monthly', price: 480, list: ['Free consultation', '2 drips a month (any drips up to $290)', '1 free $25 booster a month'], save: 'Save up to $125 a month', covers: (d) => d.price <= 290, top: true },
  { id: 'nad', name: 'NAD+ monthly', price: 420, list: ['Free consultation', '1 NAD+ drip a month (starter dose)', '1 free $25 booster a month'], save: 'Save up to $85 a month', covers: (d) => d.id === 'nad-1' },
  { id: 'b12', name: 'Quick B12', price: 540, list: ['Free consultation', 'Up to 4 Quick B12 drips a month'], save: 'Save up to $96 a month', covers: (d) => d.id === 'b12', noBoost: true },
].sort(byPrice);
const PLAN_PERKS = ['Unused drips roll over one month', 'No minimum, cancel any time'];
export const SHOTS = { 'Vitamin B12': 25, 'B complex': 25, 'Biotin': 25, 'Vitamin C': 25, 'Vitamin D': 25, 'Glutathione': 35, 'CoQ10': 35 };
export const B12_SHOT = 35; // B12 shot on its own, without a drip
// Shots page (/IV/shots). name must match a name in SHOTS above. Pictures: /public/iv/shots/<id>.jpg
// Draft wording: the clinician must approve it.
export const SHOT_INFO = [
  { id: 'b12', name: 'Vitamin B12', aka: 'The classic', line: 'The one everybody asks for.', about: 'B12 helps your body turn food into energy and make red blood cells. If you run low, you may feel the difference over the next few days. If your levels are already fine, expect it to be subtle.' },
  { id: 'bcomplex', name: 'B complex', aka: 'The B vitamin mix', line: 'The whole B family in one go.', about: 'A mix of B vitamins your body uses every day for energy and normal nerve function. People choose it during busy, run-down stretches. Your urine may turn bright yellow for a day, which is normal.' },
  { id: 'biotin', name: 'Biotin', aka: 'Hair, skin and nails', line: 'The beauty one.', about: 'A B vitamin people choose with hair, skin and nails in mind. It helps most if you’re actually low in it, and hair and nails grow slowly, so give it time.', note: 'Biotin can throw off some blood tests, including heart and thyroid tests. Tell your doctor or lab you’ve had it.' },
  { id: 'vitc', name: 'Vitamin C', aka: 'Goes in your drip', line: 'An extra boost of C.', about: 'An antioxidant your body uses for skin and normal immune function. This one isn’t a shot in the arm: the nurse adds it to your IV. You likely won’t feel anything different right away.', note: 'Tell the clinician if you have G6PD deficiency or kidney problems.' },
  { id: 'vitd', name: 'Vitamin D', aka: 'The sunshine vitamin', line: 'For bones, and for long winters.', about: 'Vitamin D helps your body use calcium and supports bones and normal immune function. It builds up over weeks, so don’t expect a same-day feeling.', note: 'The clinician may ask for a blood test first, because you can get too much vitamin D.' },
  { id: 'gluta', name: 'Glutathione', aka: 'Antioxidant', line: 'A favorite add-on for skin days.', about: 'An antioxidant your body makes on its own. People choose it with skin in mind, though the research on shots is limited. Most people don’t feel anything right away.', note: 'Glutathione is often sold for lightening skin, so ask the clinician about it if you tan.' },
  { id: 'coq10', name: 'CoQ10', aka: 'Cell energy', line: 'For the everyday grind.', about: 'CoQ10 is something your cells use to make energy, and your body makes less of it as you get older. People choose it for energy and healthy aging. Results vary, and some people don’t notice a change.', note: 'Tell the clinician if you take a blood thinner or blood pressure medicine.' },
];
// Which shots go with which drip. Links both pages to each other.
export const PAIRS = {
  hydrate: ['b12', 'vitc'], energize: ['coq10', 'vitd'], b12: ['bcomplex', 'vitd'], myers: ['gluta', 'coq10'], reset: ['gluta', 'b12'],
  defend: ['vitd', 'coq10'], vitc: ['gluta', 'bcomplex'], glow: ['coq10', 'vitd'], golden: ['b12', 'coq10'], focus: ['b12', 'coq10'], hangover: ['gluta', 'vitd'],
  settle: ['gluta', 'vitd'], migraine: ['bcomplex', 'coq10'], pms: ['vitd', 'vitc'], prefast: ['b12', 'vitc'], postfast: ['b12', 'bcomplex'], recovery: ['coq10', 'biotin'],
  longevity: ['coq10', 'vitd'], defendmax: ['vitd', 'biotin'], allin: ['vitd', 'coq10'], nad: ['b12', 'gluta'], recharge: ['b12', 'biotin'], restore: ['b12', 'vitc'],
};
export const dripKey = (d) => d.photo || d.id;
const IN_DRIP = ['Vitamin C']; // goes into the drip, not given as a shot
const shotLabel = (s) => s + (IN_DRIP.includes(s) ? ' (in your drip)' : ' shot');
// One calendar, three services. Each has its own hours and spots, so a booked IV never blocks a spray tan.
// hours: [opening hour, closing hour] by weekday (0 = Sunday); every: minutes between start times;
// mins: how long a visit holds its spot (a drip's own mins wins); spots: visits at one time.
const SALON = { 0: [10, 21], 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 21], 6: [10, 21] };
const SPRAY = { 0: [15, 17], 1: [15, 17], 2: [15, 17], 3: [15, 17], 4: [15, 17], 5: [15, 17], 6: [15, 17] };
const SERVICES = {
  iv: { name: 'IV drip', hours: SALON, every: 30, mins: 60, spots: 3 },
  spray: { name: 'Spray tan', hours: SPRAY, every: 15, mins: 15, spots: 1, price: 75, pack: { count: 3, price: 200 } }, // about 10 minutes, plus time to change
  consult: { name: 'Consultation', hours: SALON, every: 30, mins: 30, spots: 1, price: 100 }, // phone call; the fee is a credit toward an IV
};
// Health form shown after an IV is booked. Draft questions: the clinician must approve them.
// Answers are medical records. Only send them to a system the medical practice approves for health information.
const HEALTH = [
  ['reaction', 'Have you ever had a bad reaction to an IV, vitamin or injection?'],
  ['heart', 'Do you have heart, kidney or liver problems, or high blood pressure?'],
  ['g6pd', 'Have you been told you have G6PD deficiency?'],
  ['pregnant', 'Are you pregnant, trying to be, or breastfeeding?'],
  ['blood', 'Do you take blood thinners or have a bleeding problem?'],
];
const MONTHS_AHEAD = 3;
// Turn on only once sendBooking really delivers requests to the salon.
const BOOKING_LIVE = false;
// HSA/FSA badge. Turn HSA_ON on only after the practice's payment account is set up as medical and a real HSA card has gone through.
// HSA_DRIPS: ids of the drips the doctor picked. Until then /IV/test shows it on Hydrate as a sample.
const HSA_ON = false, HSA_DRIPS = [];
const HOME_FEE = 100; // added for a home visit
// /IV is public: the menu, with booking by phone. /IV/test is the unlisted copy with online booking, for made-up clients only.
// To open online booking to everyone, set NEXT_PUBLIC_IV_PUBLIC=true (the terms page and home page wording follow it).
const ONLINE = process.env.NEXT_PUBLIC_IV_PUBLIC === 'true';
async function sendBooking() { /* connect the booking system here */ }
// ------------------------------------------------

const GROUPS = ['Everyday', 'Bounce back', 'Fasting and Recovery', 'Specialty'];
export const HOME = process.env.NEXT_PUBLIC_HOME || '';
export const PHONE = '929-734-9858'; // the IV line; it rings at the salon. Everything that isn't IV uses SALON_PHONE.
const SALON_PHONE = '718-375-2167';
export const money = (n) => '$' + n;
const clock = (m) => { const h = Math.floor(m / 60); return (h % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + ' ' + (h < 12 ? 'AM' : 'PM'); };
const longDate = (d) => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

export const css = `
*{margin:0;padding:0;box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth;scroll-padding-top:100px;color-scheme:light}
body{background:#F8F3EE;color:#1a1a1a;font:400 15px/1.9 'Century Gothic','Raleway',Arial,sans-serif;overflow-x:clip;letter-spacing:.02em}
a{color:inherit;text-decoration:none}button,input,select{font:inherit;color:inherit}button{cursor:pointer}
:focus-visible{outline:2px solid #A67840;outline-offset:3px}
.wrap{padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
.in{max-width:1100px;margin:0 auto}
.nav{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:#fff;border-bottom:1px solid rgba(201,147,90,.2)}
.pv{background:#1a1a1a;color:#fff;font-size:14px;padding-block:9px;text-align:center}
.nav .in{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-block:12px}
.nav img{height:56px;width:auto;display:block}.links{display:flex;align-items:center;gap:28px;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase}
.links a:not(.gold):hover{color:#A67840}
.gold,.line{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 30px;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;text-align:center;line-height:1.5;transition:transform .3s,box-shadow .3s}.gold{border:0;background:linear-gradient(135deg,#C9935A,#A67840);color:#fff;font-weight:700}
.gold:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(134,87,43,.3)}.gold:disabled{background:#d9cdc1;color:#6b5f54;transform:none;box-shadow:none;cursor:not-allowed}
.line{border:1px solid #C9935A;background:none;color:#A67840}.line:hover{background:#C9935A;color:#fff}
h1,h2,h3{font-weight:400;line-height:1.2;text-wrap:balance}h1{font-size:clamp(38px,5.2vw,64px)}h2{font-size:clamp(35px,4vw,48px)}h1 em,h2 em{display:block;font-style:italic;font-size:inherit;color:#C9935A}
.eye{font-size:10px;letter-spacing:.38em;text-transform:uppercase;color:#C9935A;margin-bottom:12px}.eye::before{content:'';display:block;width:55px;height:1px;background:#C9935A;margin-bottom:20px}
.hero{background:#F8F3EE;text-align:center;padding:64px 0 28px;overflow:hidden}.hero .eye::before{margin-inline:auto}
.hero p:not(.eye){margin:16px auto 26px;max-width:52ch;color:#555;font-size:15.5px;text-wrap:balance}.hero .row{justify-content:center}.hero .by{margin:0 auto;font-size:14px}
.heropic{display:block;width:min(100%,1240px);height:auto;margin:20px auto 12px}
.by{font-size:14px;color:#666;margin-top:22px}

.info{background:#F8F3EE}.row{display:flex;gap:12px;flex-wrap:wrap}
.menu{background:#fff;padding-block:72px}.sub{color:#666;margin:12px 0 26px;max-width:60ch}
.tab{min-height:44px;padding:8px 18px;border:1px solid rgba(201,147,90,.4);background:#fff;font-size:14px}.tab[aria-pressed=true]{background:#A67840;border-color:#A67840;color:#fff}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:26px}
.card{text-align:center;background:#F8F3EE;border:1px solid rgba(201,147,90,.15);overflow:hidden;padding:0 0 28px;display:flex;flex-direction:column}
.card:hover .pic>*{transform:scale(1.03)}.card>:not(.pic){margin-inline:20px}.card b{font-weight:400;font-size:24px;line-height:1.25;letter-spacing:.04em;color:#C9935A}
.card .t{display:flex;flex-direction:column;gap:6px;align-items:center}.card .p{font-size:17px;color:#1a1a1a;order:2}
.card em,dialog em{font-style:normal;font-size:13.5px;color:#A67840}.card small{font-size:14px;color:#666;margin-top:8px}
.pic{display:block;overflow:hidden;background:#F8F3EE}.pic>*{display:block;width:100%;height:auto;aspect-ratio:3/4;transition:transform .4s}
.card.ask{background:#fff;border-color:#C9935A;justify-content:center;padding:28px 0}.ask .gold{margin-top:20px;align-self:center}
@media(min-width:821px){.grid>.ask:last-child:nth-child(3n+1){grid-column:1/-1}.grid>.ask:last-child:nth-child(3n+2){grid-column:span 2}}html .plans{grid-template-columns:repeat(2,minmax(0,1fr))}.gh{font-size:24px;letter-spacing:.04em;margin-top:52px}.gh+.grid{margin-top:16px}
.mem{background:#F8F3EE;padding-block:88px}.plan{background:#fff;border:1px solid rgba(201,147,90,.15);padding:32px 28px;display:flex;flex-direction:column;gap:12px}.plan.top{border-color:#C9935A}.plan h3{font-size:24px;letter-spacing:.04em;color:#C9935A}.big{font-size:44px;line-height:1.1}.big small{font-size:15px;color:#666}.plan ul{margin:0;padding-left:20px;list-style:disc;display:grid;gap:6px}.plan li::marker{color:#C9935A}.plan .sv{color:#A67840;flex:1}.plan .line,.plan .gold{width:100%}
.perks{margin-top:24px;display:flex;flex-wrap:wrap;gap:6px 24px;color:#666}.txt{border:0;background:none;text-decoration:underline;min-height:32px;padding:0 4px}
dialog .pic{margin:-32px -32px 22px}dialog .pic>*{width:auto;height:min(34vh,300px);margin:auto}.lv{margin-bottom:14px}
dialog{margin:auto;border:0;width:min(520px,calc(100vw - 32px));max-height:88vh;overflow:auto;padding:32px;background:#fff;color:#1a1a1a}dialog::backdrop{background:rgba(40,25,12,.55)}
dialog .p{font-size:28px;color:#A67840;margin:6px 0 12px}dialog h3{font-size:30px;padding-right:44px}
dialog ul{list-style:none;margin:14px 0 18px}dialog li{padding:9px 0;border-bottom:1px solid rgba(201,147,90,.2)}
.pairs{margin:0 0 20px}.pairs b{display:block;font-weight:400;font-size:14px;color:#666;margin-bottom:8px}.pairs a{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:8px 14px;margin-bottom:8px;border:1px solid rgba(201,147,90,.4);color:#A67840}.pairs a:hover{border-color:#A67840}.pairs a span{color:#666;font-size:14px}
.add{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid rgba(201,147,90,.4);background:#fff;padding:6px 12px 6px 6px;margin-bottom:8px;line-height:1.35}.add:hover{border-color:#A67840}.add img{object-fit:cover;flex:none}.add>span{flex:1}html .add b{display:block;font-weight:400;font-size:16px;color:#1a1a1a;margin:0}.add small{display:block;font-size:13px;color:#666}html .add em{font-style:normal;font-size:14px;color:#A67840;white-space:nowrap}.add[aria-pressed=true]{background:#A67840;border-color:#A67840}html .add[aria-pressed=true] :is(b,small,em){color:#fff}.card{scroll-margin-top:100px}
.x{position:absolute;z-index:2;left:14px;top:14px;width:44px;height:44px;border:0;background:#fff;font-size:26px;line-height:1}
.note{background:#f9efe4;padding:12px 14px;font-size:15px;margin-bottom:18px}
.book{padding-block:88px;background:#fff}.box{background:#F8F3EE;border:1px solid rgba(201,147,90,.2);padding:clamp(20px,4vw,40px);margin-top:30px}
.cols{display:grid;grid-template-columns:1.1fr .9fr;gap:40px}
.kinds{display:flex;gap:6px;overflow-x:auto;margin:-6px 0 12px;padding-bottom:4px;scrollbar-width:thin}.kinds .tab{flex:none;min-height:40px;padding:6px 14px;font-size:13.5px}
.picker{margin-bottom:20px}.picker label.f{margin-bottom:16px}.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-height:430px;overflow-y:auto;padding:2px;overscroll-behavior:contain}.tiles>p{grid-column:1/-1;padding:12px 0}
.tile{border:1px solid rgba(201,147,90,.35);background:#fff;padding:0 6px 10px;display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.35;transition:border-color .2s}.tile:hover,.tile[aria-pressed=true]{border-color:#A67840}.tile[aria-pressed=true]{box-shadow:inset 0 0 0 1px #A67840}.tile .pic{align-self:stretch;margin:0 -6px 8px}.tile .pic>*{width:auto;height:118px;margin:auto}.tile b{font-weight:400;font-size:15px;color:#A67840}.tile small{font-size:12px;color:#666;margin:2px 0 4px}.tile>span:last-child{font-size:14px;margin-top:auto}
.mine{display:flex;flex-wrap:wrap;gap:16px;background:#fff;border:1px solid #C9935A;padding:12px;margin-bottom:20px;align-items:center}.mine .pic{flex:none;width:96px}.mine>div:not(.extras){flex:1}.extras{flex:1 0 100%;border-top:1px solid rgba(201,147,90,.25);padding-top:12px}.mine .extras>b{font-size:15px;color:#1a1a1a;margin-bottom:8px}.extras>b small{color:#666}.mine b{display:block;font-weight:400;font-size:21px;line-height:1.3;color:#A67840}.mine em{font-style:normal;font-size:14px;color:#666}.mine p{font-size:15px;margin:2px 0 6px}.mine .row{gap:6px 14px;margin-top:4px}.mine .tab{min-height:40px;padding:6px 14px}.mine .txt{padding:0}
.sug{position:relative}.sug ul{position:absolute;z-index:5;left:0;right:0;top:calc(100% - 14px);margin:0;padding:4px;list-style:none;background:#fff;border:1px solid rgba(201,147,90,.5);box-shadow:0 8px 24px rgba(0,0,0,.12)}.sug li{padding:10px;cursor:pointer;font-size:15px}.sug li[aria-selected=true],.sug li:hover{background:#F8F3EE}.sug li span{color:#666}.sug li.osm{font-size:11px;color:#777;cursor:default;background:none;padding:4px 10px}label.f{display:block;font-size:15px;margin-bottom:18px}label.f input,label.f select{display:block;width:100%;height:48px;margin-top:6px;padding:0 12px;border:1px solid rgba(201,147,90,.5);background:#fff;font-size:16px;border-radius:0}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;text-align:center}.cal span{font-size:13px;color:#666;padding:6px 0}
.day{height:46px;border:0;background:#fff}.day:hover:not(:disabled){background:#F1E4D6}.day:disabled{background:none;color:#a89b8e;cursor:default}.day[aria-pressed=true],.time[aria-pressed=true]{background:#A67840;color:#fff;font-weight:700}
.mon{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:18px}.mon button{width:44px;height:44px;border:1px solid rgba(201,147,90,.4);background:#fff;font-size:20px}.mon button:disabled{opacity:.35}
.svc{display:grid;grid-template-columns:1fr 1fr;margin-bottom:20px}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.svc .tab{min-height:50px;padding-inline:6px}.time:disabled{color:#a89b8e;text-decoration:line-through;cursor:default}.sum small{color:#666;font-size:14px}
.times{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0 24px}.time{min-height:44px;border:1px solid rgba(201,147,90,.4);background:#fff;font-size:15px}.time:hover{border-color:#A67840}
.ck{display:flex;gap:10px;align-items:flex-start;font-size:15px;margin-bottom:20px}.ck input{width:22px;height:22px;flex:none;accent-color:#A67840}
.shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:22px 0}.shot{min-height:84px;padding:14px;border:1px solid rgba(201,147,90,.4);background:#F8F3EE;text-align:left;display:flex;flex-direction:column;justify-content:space-between}.shot[aria-pressed=true]{background:#1a1a1a;color:#fff;border-color:#1a1a1a}.shot span{font-size:14px}
.q{border:0;border-bottom:1px solid rgba(201,147,90,.2);padding:14px 0;display:flex;flex-wrap:wrap;gap:0 24px}.q legend{padding:0;margin-bottom:4px;float:left;width:100%}.q label{display:flex;align-items:center;gap:8px;min-height:44px}.q input{width:20px;height:20px;accent-color:#A67840}
.sum{border-top:1px solid rgba(201,147,90,.4);padding-top:16px;margin:18px 0 22px}.sum div{display:flex;justify-content:space-between;gap:16px;padding:4px 0}.sum .tot{font-size:22px;border-top:1px solid rgba(201,147,90,.2);margin-top:8px;padding-top:12px}
.info{padding-block:72px}.info .cols{gap:48px;margin-top:24px}details{border-bottom:1px solid rgba(201,147,90,.4)}summary{cursor:pointer;padding:16px 0;font-size:17px}details p{padding-bottom:18px;color:#555}
footer{background:#fff;padding-block:36px;text-align:center;font-size:14px;color:#666}footer img{height:80px;width:auto}footer p{max-width:72ch;margin:14px auto}
@media(max-width:820px){.hero .in,.cols{grid-template-columns:minmax(0,1fr)}html .grid{grid-template-columns:repeat(2,minmax(0,1fr))}.grid>:last-child:nth-child(odd){grid-column:span 2}html .plans{grid-template-columns:minmax(0,1fr)!important}.plans>:last-child:nth-child(odd){grid-column:auto}.links a:not(.gold):not(.in-link){display:none}.links{gap:14px}.in-link{white-space:nowrap;padding-block:14px}.links .gold{padding-inline:18px;white-space:nowrap}}
@media(max-width:560px){html .grid:not(.plans){gap:10px}.card>:not(.pic){margin-inline:10px}.card b{font-size:18px}.card small{font-size:14px}.card .p{font-size:15px}.card{padding-bottom:18px}.ask{padding-block:28px}.grid:not(.plans)>.card:not(.ask):last-child:nth-child(odd) .pic{width:50%;margin-inline:auto}.shots{grid-template-columns:repeat(2,minmax(0,1fr))}.menu,.book,.info{padding-block:52px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
`;

// Keeps the address in step with what is open, without adding a history entry.
export const setHash = (k) => { try { window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search + (k ? '#' + k : '')); } catch (e) { /* not needed to view the page */ } };
// Bag labels the page prints itself, so the ingredients always match the list above.
// pic = whose picture to use, size = name size (new names), y = where the ingredients start (name already on the picture).
const LABELS = {
  reset: { pic: 'cleanse', size: 84 }, focus: { pic: 'hydrate', size: 82, tint: 'hue-rotate(-62deg)' }, longevity: { pic: 'hydrate', size: 57, tint: 'hue-rotate(28deg)', fade: 'hue-rotate(-90deg)' },
  myers: { y: 470, tint: 'url(#pale)' }, pms: { y: 446 }, recovery: { y: 434 }, defend: { y: 470 }, hangover: { y: 434 }, nad: { tint: 'url(#mint)' },
  'recharge-1': { pic: 'recharge', size: 78 }, 'recharge-2': { pic: 'recharge', size: 49 },
};
const SHORT = { 'Anti-nausea medication': 'Anti-nausea', 'Acetylcysteine (NAC)': 'Acetylcysteine', 'Niagen (nicotinamide riboside)': 'Nicotinamide riboside', 'Niagen (nicotinamide riboside), higher dose': 'Nicotinamide riboside, higher dose' };
const Label = ({ d, dark }) => {
  const l = LABELS[d.id], top = l.size ? 345 : l.y, first = l.size ? (l.size > 70 ? 465 : 450) : l.y + 17, id = dark ? 'labd' : 'lab';
  const c = dark ? ['#1f1f1d', '#131212', '#0f0e0e', '#131313'] : ['#31302e', '#1c1c1c', '#141414', '#1a1a1a'];
  return <g fontFamily="Inter,'Helvetica Neue',Helvetica,Arial,sans-serif">
    <linearGradient id={id}>{[0, 0.25, 0.7, 1].map((o, i) => <stop key={o} offset={o} stopColor={c[i]} />)}</linearGradient>
    <rect x="231" y={top} width="268" height={first + 20 * Math.ceil(d.has.length / 2) - 8 - top} fill={'url(#' + id + ')'} />
    <g transform="rotate(-.4 240 430)">
      {l.size && <text x="240" y={l.size > 70 ? 424 : 415} fontSize={l.size} fontWeight="600" letterSpacing="-.035em" fill="#fafaf5">{d.name}</text>}
      {d.has.map((h, i) => <text key={h} x={i % 2 ? 337 : 238} y={first + 20 * Math.floor(i / 2)} fontSize="16" fontWeight="500" letterSpacing="-.01em" fill="#b6b6ba">{SHORT[h] || h}</text>)}
    </g>
  </g>;
};
const Mint = () => <filter id="mint" colorInterpolationFilters="sRGB"><feColorMatrix values=".64 0 .36 0 0 .75 .2 .05 0 0 .78 0 .22 0 0 0 0 0 1 0" /></filter>;
const Bag = ({ d }) => {
  const l = LABELS[d.id] || LABELS[dripKey(d)], src = '/iv/' + (l.pic || dripKey(d)) + '.jpg';
  return <svg viewBox="0 0 750 1000" role="img" aria-label={d.name + ' IV bag'}>
    <image href={src} width="750" height="1000" />
    {l.tint && <>
      <clipPath id="liquid"><path clipRule="evenodd" d="M200 248H552V792H200ZM234 566H346V662H234ZM312 792H358V888H312ZM395 792H442V888H395Z" /></clipPath>
      <filter id="pale" colorInterpolationFilters="sRGB"><feColorMatrix values="1 0 0 0 0 .88 .12 0 0 0 .46 .24 .3 0 0 0 0 0 1 0" /></filter><Mint />
      <g clipPath="url(#liquid)"><image href={src} width="750" height="1000" style={{ filter: l.tint }} /></g>
      {l.fade && <>
        <linearGradient id="fadeg" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#000" /><stop offset=".84" stopColor="#ddd" /></linearGradient>
        <mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="750" height="1000"><rect width="750" height="1000" fill="url(#fadeg)" /></mask>
        <g mask="url(#fade)"><g clipPath="url(#liquid)"><image href={src} width="750" height="1000" style={{ filter: l.fade }} /></g></g>
      </>}
    </>}
    {(l.size || l.y) && <Label d={d} />}
  </svg>;
};
const HERO = [['reset', 426, 278, 0.644], ['defend', 1009, 277, 0.658]]; // where those two labels sit in the lineup picture
const Hero = () => <svg className="heropic" viewBox="0 0 1600 760" role="img" aria-label="Five Body Tan IV bags in deep colors">
  <image href="/iv/hero.jpg" width="1600" height="760" />
  <Mint /><clipPath id="heronad"><path clipRule="evenodd" d="M1232 218H1453V557H1232ZM1261 416H1334V473H1261ZM1303 557H1327V612H1303ZM1359 557H1383V612H1359Z" /></clipPath>
  <g clipPath="url(#heronad)"><image href="/iv/hero.jpg" width="1600" height="760" style={{ filter: 'url(#mint)' }} /></g>
  {HERO.map(([id, x, y, k]) => <g key={id} transform={`translate(${x - 235 * k} ${y - 345 * k}) scale(${k})`}><Label d={DRIPS.find((d) => d.id === id)} dark /></g>)}
</svg>;
const Pic = ({ d }) => LABELS[d.id] || LABELS[dripKey(d)] ? <span className="pic"><Bag d={d} /></span> : <span className="pic"><img src={'/iv/' + (d.photo || d.id) + '.jpg'} alt={d.name + ' IV bag'} loading="lazy" width="750" height="1000" /></span>;

// Picking a drip: narrow by kind or by typing, then tap a picture. Once picked it folds down to that one drip.
// Words people type that aren't in a drip's name or ingredients. Only used to find a drip, never shown. Keep to what the page already says about each one.
const ALSO = {
  hydrate: 'thirsty thirst dehydrated dehydration dry water heat hot summer sun travel flight workout electrolyte', energize: 'tired energy energized fatigue fatigued exhausted exhaustion sluggish drained worn low awake busy work boost wake',
  b12: 'tired energy fatigue quick fast short lunch cheap cheapest boost', myers: 'tired energy relax relaxed relaxing vitamins multivitamin classic popular general wellness mix pick me up', reset: 'travel traveling trip flight flying plane jetlag jet lag vacation weekend party worn tired busy restart refresh',
  defend: 'immune immunity cold season winter germs travel antioxidant kids school', defendmax: 'immune immunity cold season winter germs strong strongest high dose antioxidant', vitc: 'immune immunity skin antioxidant c orange simple',
  glow: 'skin hair nails nail face beauty beautiful glowing pretty wedding event radiant antioxidant', golden: 'tan tanning tanned skin dry beach summer bronze glowing', focus: 'concentrate concentration brain mind mental clarity foggy fog study studying work exam busy',
  hangover: 'hungover hung over drinking drunk alcohol party partying wedding weekend nausea nauseous queasy morning', settle: 'stomach tummy belly nausea nauseous queasy vomiting upset digestion', migraine: 'headache headaches head pain migraines ache',
  pms: 'period menstrual cramps cramp cramping monthly bloating bloated women', prefast: 'fast fasting before kippur ramadan holiday', postfast: 'fast fasting after kippur ramadan holiday break', recovery: 'workout gym exercise sore soreness muscle muscles sports sport athlete running run marathon race training lifting game',
  longevity: 'aging age ageing antiaging anti older young younger healthy nac', allin: 'everything all vitamins complete full most best multivitamin', nad: 'nad nad+ aging age antiaging energy focus brain cells cellular', recharge: 'nad nad+ aging age antiaging energy cells cellular nr niacin b3',
};
const CARE = ['sick', 'ill', 'flu', 'fever', 'covid', 'infection', 'pregnant', 'pregnancy', 'chest', 'faint', 'fainting', 'dizzy', 'breathing']; // needs a person, not a menu
const SKIP = 'i im ive am a an the my me is are and or of to for with in on some something someone want wants need needs feel feeling feels like help helps good get got have having had very so really after from drip drips iv ivs bag please what which'.split(' ');
const plain = (t) => String(t || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+]+/g, ' ').trim();
const near = (a, b, max) => { // is a within max typos of b?
  if (Math.abs(a.length - b.length) > max) return false; let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const now = [i]; for (let k = 1; k <= b.length; k++) now[k] = Math.min(row[k] + 1, now[k - 1] + 1, row[k - 1] + (a[i - 1] !== b[k - 1])); row = now; } return row[b.length] <= max;
};
const hit = (w, text) => text.split(' ').reduce((best, x) => Math.max(best, x === w ? 3 : w.length > 1 && x.startsWith(w) ? 2 : w.length > 4 && x[0] === w[0] && near(w, x, w.length > 7 ? 2 : 1) ? 1 : 0), 0);
/** Finds drips by name, ingredient, kind, or how someone feels. Best match first; if nothing has every word, it shows what has any. */
export const findDrips = (list, typed) => {
  const all = plain(typed).split(' ').filter(Boolean), words = all.filter((w) => !SKIP.includes(w)); if (!words.length) return list;
  const scored = list.map((d) => { const name = plain(d.name), top = plain([d.level, d.aka, ...d.has].join(' ')), more = plain([d.group, d.line, ALSO[d.id] || ALSO[d.photo]].join(' ')); const each = words.map((w) => Math.max(hit(w, name) * 10, hit(w, top) * 4, hit(w, more) * 3)); return { d, n: each.filter(Boolean).length, score: each.reduce((a, b) => a + b, 0) + (name.startsWith(plain(typed)) ? 50 : 0) }; });
  const full = scored.filter((x) => x.n === words.length), use = full.length ? full : scored.filter((x) => x.n); return use.sort((a, b) => b.n - a.n || b.score - a.score).map((x) => x.d);
};
const canAdd = (d, name) => !(name === 'Vitamin C' && d.has.includes('High-dose vitamin C'));
/** One add-on to tap on or off. It stays on the page and goes straight onto the visit. */
const AddOn = ({ x, d, shots, setShots, line }) => { const on = shots.includes(x.name); return <button type="button" className="add" aria-pressed={on} onClick={() => setShots(on ? shots.filter((s) => s !== x.name) : [...shots, x.name])}><img src={'/iv/shots/' + x.id + '.jpg'} alt="" width="36" height="48" loading="lazy" /><span><b>{d.has.includes(x.name) ? 'Extra ' : ''}{x.name}</b><small>{line ? x.line + ' ' : ''}{IN_DRIP.includes(x.name) ? 'Goes in your drip' : 'Given as a shot'}</small></span><em>{on ? 'Added ✓' : '+ ' + money(SHOTS[x.name])}</em></button>; };
const DripPicker = ({ list, chosen, plan, shots, setShots, onPick, onOpen, onTalk }) => {
  const [every, setEvery] = useState(false);
  const [find, setFind] = useState(''), [kind, setKind] = useState('All'), [swap, setSwap] = useState(false), back = useRef(null), search = useRef(null);
  const picked = chosen && list.includes(chosen) ? chosen : null, typed = find.trim(), care = plain(find).split(' ').some((w) => CARE.includes(w)), kinds = GROUPS.filter((g) => list.some((d) => d.group === g));
  const show = findDrips(list.filter((d) => typed || kind === 'All' || !kinds.includes(kind) || d.group === kind), find).filter((d, i, a) => a.findIndex((x) => dripKey(x) === dripKey(d) && x.name === d.name) === i);
  const price = (d) => plan ? 'Included' : (d.level && d.photo === 'nad' ? 'from ' : '') + money(d.price), pick = (d) => { onPick(d.id); setSwap(false); setFind(''); setTimeout(() => back.current && back.current.focus({ preventScroll: true }), 30); };
  if (picked && !swap) { const pair = (x) => PAIRS[dripKey(picked)].includes(x.id), levels = list.filter((d) => d.level && d.name === picked.name); return <div className="mine" id="drip"><Pic d={picked} /><div>
    <b>{picked.name}</b><em>{picked.aka}</em><p>{plan ? 'Included in your membership' : money(picked.price)} · about {!picked.mins ? '1 hour' : picked.mins < 60 ? picked.mins + ' minutes' : picked.mins / 60 + ' hours'}</p>
    {levels.length > 1 && <div className="row" role="group" aria-label="Dose level">{levels.map((d) => <button key={d.id} type="button" className="tab" aria-pressed={d.id === picked.id} onClick={() => onPick(d.id)}>{d.level}</button>)}</div>}
    <div className="row"><button type="button" className="txt" onClick={() => onOpen(picked)}>What’s in it</button><button type="button" className="txt" ref={back} onClick={() => { setSwap(true); setTimeout(() => search.current && search.current.focus({ preventScroll: true }), 30); }}>Change drip</button></div></div>
    <div className="extras"><b>Add-ons <small>(optional)</small></b>{SHOT_INFO.filter((x) => canAdd(picked, x.name)).sort((a, b) => pair(b) - pair(a)).filter((x) => every || pair(x) || shots.includes(x.name)).map((x) => <AddOn key={x.id} x={x} d={picked} shots={shots} setShots={setShots} />)}<button type="button" className="txt" onClick={() => setEvery(!every)}>{every ? 'Show fewer' : 'See all add-ons'}</button></div></div>; }
  return <div className="picker" id="drip"><label className="f">Your drip<input ref={search} type="search" value={find} placeholder="Try tired, skin, headache or B12" onChange={(e) => setFind(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (typed && show.length) pick(show[0]); } }} /></label>
    {!typed && kinds.length > 1 && <div className="kinds" role="group" aria-label="Kind of drip">{['All', ...kinds].map((g) => <button key={g} type="button" className="tab" aria-pressed={kind === g} onClick={() => setKind(g)}>{g}</button>)}</div>}
    {care && <p className="note">If you’re sick or pregnant, or have symptoms that worry you, talk with our medical provider before you book. For chest pain or trouble breathing, call 911. <button type="button" className="txt" onClick={onTalk}>Schedule a call</button></p>}
    <div className="tiles" aria-live="polite">{show.map((d) => <button key={d.id} type="button" className="tile" aria-pressed={!!picked && picked.name === d.name} onClick={() => pick(d)}><Pic d={d} /><b>{d.name}</b><small>{d.aka}</small><span>{price(d)}</span></button>)}
      {!show.length && <p>No match for that. <button type="button" className="txt" onClick={() => { setFind(''); setKind('All'); }}>Show all drips</button> or <button type="button" className="txt" onClick={onTalk}>ask our medical provider</button></p>}</div>
    {swap && <button type="button" className="txt" onClick={() => { setSwap(false); setFind(''); }}>Keep {picked && picked.name}</button>}</div>;
};

export default function IVTherapy({ test = false }) {
  // Open times come only from hours the nurses saved in the portal; no saved hours, no times.
  const LIVE = (test || ONLINE) && process.env.NEXT_PUBLIC_IV_BOOKING === 'true';
  const PHONED = !test && !LIVE; // public, booked by phone
  const [group, setGroup] = useState('All');
  const [planId, setPlanId] = useState(null);
  const [open, setOpen] = useState(null);
  const [drip, setDrip] = useState('');
  const [today, setToday] = useState(null);
  const [offset, setOffset] = useState(0);
  const [date, setDate] = useState(null);
  const [hour, setHour] = useState(null);
  const [who, setWho] = useState({ name: '', phone: '', email: '', dob: '', ok: false });
  const [step, setStep] = useState('pick');
  const [shots, setShots] = useState([]);
  const [svc, setSvc] = useState('iv');
  const [visit, setVisit] = useState([]);
  const [pack, setPack] = useState(false);
  const [health, setHealth] = useState({});
  const [formDone, setFormDone] = useState(false);
  const [open2, setTimes] = useState({ key: '', days: {}, home: false, state: '' }); // live open times for one month
  const [place, setPlace] = useState('salon');
  const [addr, setAddr] = useState({});
  const [texts, setTexts] = useState(false);
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [fresh, setFresh] = useState(0);
  const dlg = useRef(null);
  const head = useRef(null);

  useEffect(() => { const d = new Date(); setToday(d); if (window.location.search.includes('book=spray')) setSvc('spray'); }, []);
  // A link like /IV#glow opens that drip. The address follows the open drip, so Back returns to it.
  useEffect(() => {
    const show = () => { const k = window.location.hash.slice(1), d = DRIPS.find((x) => dripKey(x) === k); if (d) setOpen(d); };
    show(); window.addEventListener('hashchange', show); return () => window.removeEventListener('hashchange', show);
  }, []);
  // Ingredient lists the owner published in the portal replace the ones written above.
  const [, redraw] = useState(0);
  useEffect(() => { if (LIVE || PHONED) fetch('/api/iv?menu=1').then((r) => r.ok ? r.json() : null).then((j) => { if (!j || !j.has) return; DRIPS.forEach((d) => { if (Array.isArray(j.has[d.id])) d.has = j.has[d.id]; }); redraw((n) => n + 1); }).catch(() => {}); }, []);
  useEffect(() => { if (open) setHash(dripKey(open)); }, [open]);
  useEffect(() => { if (open && dlg.current && !dlg.current.open) dlg.current.showModal(); }, [open]);

  const chosen = DRIPS.find((d) => d.id === drip);
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const monthKey = today ? iso(new Date(today.getFullYear(), today.getMonth() + offset, 1)).slice(0, 7) : '';
  const talking = svc === 'consult', ask = talking ? { drip: 'consult', place: 'call' } : { drip, place };
  const wanted = [monthKey, ask.drip, ask.place, fresh].join('|');
  useEffect(() => {
    if (!LIVE || !monthKey || !ask.drip || svc === 'spray') return;
    let on = true;
    setTimes((t) => ({ ...t, key: wanted, days: {}, state: 'loading' }));
    fetch('/api/iv?' + new URLSearchParams({ month: monthKey, ...ask })).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; })
      .then((j) => on && setTimes((t) => ({ key: wanted, days: j.days, home: talking ? t.home : j.home, deposit: talking ? t.deposit : j.deposit, state: 'ok' })))
      .catch(() => on && setTimes((t) => ({ ...t, key: wanted, days: {}, state: 'failed' })));
    return () => { on = false; };
  }, [wanted, svc]);
  const plan = PLANS.find((p) => p.id === planId);
  const bookable = DRIPS.filter((d) => !d.consult && (!plan || plan.covers(d)));
  const choosePlan = (p) => { setPlanId(p.id); if (!chosen || !p.covers(chosen)) { setDrip(p.id === 'nad' ? 'nad-1' : p.id === 'b12' ? 'b12' : ''); setHour(null); } pickService('iv'); setStep('pick'); setVisit(visit.filter((v) => v.svc !== 'iv')); setShots([]); setTimeout(() => go('book'), 30); };
  const pickService = (k) => { if (k !== svc) { setSvc(k); setHour(null); } };
  const go = (id) => document.getElementById(id).scrollIntoView();
  const choose = (id) => { dlg.current.close(); setDrip(id); if (plan && !plan.covers(DRIPS.find((d) => d.id === id))) setPlanId(null); if (id !== drip) setHour(null); pickService('iv'); setStep('pick'); setVisit(visit.filter((v) => v.svc !== 'iv')); setShots(shots.filter((x) => canAdd(DRIPS.find((d) => d.id === id), x))); setTimeout(() => go('book'), 30); };
  const next = (s) => { setStep(s); setTimeout(() => { go('book'); if (head.current) head.current.focus({ preventScroll: true }); }, 30); };
  // Full slots, per service. Connect the booking system here; for now it only knows this visitor's own picks.
  const lasts = (k) => (k === 'iv' && chosen && chosen.mins) || SERVICES[k].mins;
  const isFull = (k, d, m) => {
    if (LIVE) return false; // taken times never arrive
    for (let t = m; t < m + lasts(k); t += 15) if (visit.filter((v) => v.svc === k && +v.date === +d && v.at <= t && t < v.at + v.mins).length >= SERVICES[k].spots) return true;
    return false;
  };
  const slotsFor = (d) => {
    if (LIVE) return (svc !== 'spray' && ask.drip && open2.key === wanted && open2.days[iso(d)]) || [];
    const { hours, every } = SERVICES[svc], h = hours[d.getDay()], out = [];
    if (!h) return out;
    const now = today.getHours() * 60 + today.getMinutes() + 60;
    for (let m = h[0] * 60; m + lasts(svc) <= h[1] * 60; m += every) if (d.toDateString() !== today.toDateString() || m >= now) out.push(m);
    return out;
  };
  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (LIVE && talking) return finish({ date, at: hour });
    if (BOOKING_LIVE) await sendBooking({ svc, drip, plan: planId, pack: svc === 'spray' && pack, date, hour, who });
    setVisit([...visit.filter((v) => v.svc !== svc), { svc, date, at: hour, mins: lasts(svc) }]);
    next(svc === 'iv' ? 'shots' : 'done');
  };

  // Last step: books it in the portal. If the time just went, back to the calendar with fresh times.
  const finish = async (call) => {
    if (!LIVE) return next(formDone ? 'done' : 'health');
    setBusy(true); setErr('');
    let ok = false, pay = null, say = 'Couldn’t book. Check your connection and try again.';
    try {
      const r = await fetch('/api/iv', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: who.name, phone: who.phone, email: who.email, dob: who.dob, texts, website: trap, ...(call ? { place: 'call', day: iso(call.date), start: call.at } : { place, address: addr, drip, day: iso(iv.date), start: iv.at, extras: [plan && plan.name + ' plan', ...shots].filter(Boolean).join(', ') }) }) });
      const j = await r.json(); ok = r.ok; pay = j.pay; if (!ok) say = j.error;
    } catch (e) { /* say stays */ }
    setBusy(false);
    if (ok && pay) return window.location.assign(pay); // the deposit page holds the time for 30 minutes
    if (ok) { if (call) setVisit([{ svc: 'consult', date: call.date, at: call.at, mins: 30 }]); return next('done'); }
    setErr(say); setVisit(visit.filter((v) => v.svc !== 'iv')); setHour(null); setFresh(fresh + 1); next('pick');
  };

  const month = today && new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const cells = [];
  if (month) {
    for (let i = 0; i < month.getDay(); i++) cells.push(null);
    const n = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= n; i++) cells.push(new Date(month.getFullYear(), month.getMonth(), i));
  }
  const start = today && new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const iv = visit.find((v) => v.svc === 'iv');
  const spray = visit.find((v) => v.svc === 'spray');
  const sprayPrice = pack ? SERVICES.spray.pack.price : SERVICES.spray.price;
  const freeBoost = plan && !plan.noBoost && iv && shots.some((x) => SHOTS[x] === 25) ? 25 : 0;
  const away = LIVE && iv && place === 'home' ? HOME_FEE : 0;
  const total = away + (iv && chosen ? (plan ? plan.price : chosen.price) : 0) - freeBoost + shots.reduce((n, s) => n + SHOTS[s], 0) + (spray ? sprayPrice : 0) + (visit.some((v) => v.svc === 'consult') && !iv && !plan ? SERVICES.consult.price : 0);
  const talk = visit.find((v) => v.svc === 'consult');
  const fee = SERVICES.consult.price;
  const bookTalk = () => { if (dlg.current.open) dlg.current.close(); pickService('consult'); setStep('pick'); setVisit(visit.filter((v) => v.svc !== 'consult')); setTimeout(() => go('book'), 30); };
  const other = LIVE ? null : !iv && !talk ? 'iv' : !spray ? 'spray' : null;
  const change = (k) => { const v = visit.find((x) => x.svc === k); setSvc(k); if (v) { setDate(v.date); setHour(v.at); } setVisit(visit.filter((x) => x.svc !== k)); next('pick'); };
  const addOther = () => { setSvc(other); setHour(null); next('pick'); };
  const missing = svc === 'iv' && !chosen ? 'Choose a drip' : !date ? 'Choose a day' : hour === null ? 'Choose a time' : '';

  const Summary = () => (
    <div className="sum">
      {iv && plan && <div><span>{plan.name} membership, first month</span><span>{money(plan.price)}</span></div>}
      {iv && <div><span>{dripName(chosen)} drip<br /><small>{longDate(iv.date)}, {clock(iv.at)}</small></span><span>{plan ? 'Included' : money(chosen.price)}</span></div>}
      {away > 0 && <div><span>Home visit</span><span>{money(away)}</span></div>}
      {shots.map((s) => <div key={s}><span>{shotLabel(s)}</span><span>{money(SHOTS[s])}</span></div>)}
      {freeBoost > 0 && <div><span>Free monthly boost</span><span>−{money(freeBoost)}</span></div>}
      {spray && <div><span>{pack ? 'Three spray tans, first one' : 'Spray tan'}<br /><small>{longDate(spray.date)}, {clock(spray.at)}</small></span><span>{money(sprayPrice)}</span></div>}
      {talk && <div><span>Consultation call<br /><small>{longDate(talk.date)}, {clock(talk.at)}</small></span><span>{money(fee)}</span></div>}
      {talk && (iv || plan) && <div><span>{plan ? 'Free with your plan' : 'Consultation credit'}</span><span>−{money(fee)}</span></div>}
      {total > 0 && <div className="tot"><span>Total</span><span>{money(total)}</span></div>}
    </div>
  );

  return (
    <>
      <Head>
        <title>IV Therapy | Body Tan and Wellness, Brooklyn</title>
        <meta name="description" content="IV drips, NAD+ and bonus vitamin shots at the Body Tan drip lounge on Avenue U in Brooklyn. IV services provided by Abramov Wellness Family Health." />
        {test && <meta name="robots" content="noindex, nofollow" />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
        <link rel="icon" type="image/png" href="/sun-16.png" sizes="16x16" />
        <link rel="icon" type="image/png" href="/sun-32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/sun-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/sun-apple.png" />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </Head>

      {test && <div className="pv wrap">{LIVE ? 'Private test page. Card payments are real now. Please don’t book real clients here yet.' : <>Preview. Online booking isn’t on yet, and nothing you enter is sent or saved. To book, call {PHONE}.</>}</div>}
      <nav className="nav wrap"><div className="in">
        <a href={HOME + '/'}><img src="/logoo.png" alt="Body Tan and Wellness Center home" /></a>
        <div className="links">
          <a href={HOME + '/#services'}>All services</a><a href="#menu">IV menu</a><a href="/IV/shots">Shots</a><a href="#members">Membership</a><a href="#info">Questions</a><a className="in-link" href="https://portal.bodytanandwellness.com/my">Log in</a>
          <a href="#book" className="gold">Book now</a>
        </div>
      </div></nav>

      <header className="hero"><div className="wrap">
        <p className="eye">IV Therapy</p>
        <h1>Your Glow,<em>From the Inside</em></h1>
        <p>IV therapy is now available at Body Tan.</p>
        <div className="row"><a className="gold" href="#menu">See the menu</a><a className="line" href="#book">{PHONED ? 'How to book' : 'Pick a time'}</a></div>
      </div>
        <Hero />
        <p className="by">IV services provided by Abramov Wellness Family Health.</p>
      </header>

      <section id="menu" className="menu wrap"><div className="in">
        <p className="eye">The Menu</p>
        <h2>What Do You<em>Need Today?</em></h2>
        <div className="row" role="group" aria-label="Filter drips" style={{ marginTop: 24 }}>
          {['All', ...GROUPS].map((g) => <button key={g} className="tab" aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</button>)}
        </div>
        {[group].map((g) => <div key={g}>
          {g !== 'All' && <h3 className="gh">{g}</h3>}
          <div className="grid">
            {DRIPS.filter((d) => (g === 'All' || d.group === g) && DRIPS.find((x) => dripKey(x) === dripKey(d)) === d).map((d) => (
              <button key={d.id} id={dripKey(d)} className="card" onClick={() => setOpen(d)}>
                <Pic d={d} />
                <span className="t"><b>{d.name}</b><span className="p">{d.level || d.consult ? 'from ' : ''}{money(d.price)}</span></span>
                <em>{d.aka}</em><small>{d.line}</small>
              </button>
            ))}
            {['All', 'Everyday'].includes(g) && <div className="card ask"><b>Just want the shot?</b><small>A B12 shot on its own is {money(B12_SHOT)}. No drip needed.</small><small>Any of our shots can be added to an IV.</small><a className="gold" href="/IV/shots">See all shots</a></div>}
            {['All', 'Specialty'].includes(g) && <div className="card ask"><b>Not sure which one?</b><small>{PHONED ? 'Talk to our medical provider by phone and find the right drip for you.' : 'Schedule a call with our medical provider and find the right drip for you.'}</small><small>The consultation is {money(fee)}, and all of it goes toward your IV.</small>{PHONED ? <a className="gold" href="tel:9297349858"><span>Call <span style={{ whiteSpace: 'nowrap' }}>{PHONE}</span></span></a> : <button className="gold" onClick={bookTalk}>Schedule a call</button>}</div>}
          </div>
        </div>)}
      </div></section>

      <section id="members" className="mem wrap"><div className="in">
        <p className="eye">Membership</p>
        <h2>Make It<em>a Habit</em></h2>
        <p className="sub">Come every month and pay less each time.</p>
        <div className="grid plans">
          {PLANS.map((p) => <div key={p.id} className={'plan' + (p.top ? ' top' : '')}>
            <h3>{p.name}</h3><div className="big">{money(p.price)}<small> a month</small></div>
            <ul>{p.list.map((x) => <li key={x}>{x}</li>)}</ul><p className="sv">{p.save}</p>
            {PHONED ? <a className={p.top ? 'gold' : 'line'} href={'https://portal.bodytanandwellness.com/join?plan=' + encodeURIComponent({ one: 'Monthly', two: 'Twice monthly', nad: 'NAD+ monthly', b12: 'Quick B12' }[p.id])}>Join online</a> : <button className={p.top ? 'gold' : 'line'} onClick={() => choosePlan(p)}>Choose {p.name}</button>}
          </div>)}
        </div>
        <p className="perks">Every plan: {PLAN_PERKS.map((x) => <span key={x}>{x}</span>)}</p>
      </div></section>

      <dialog ref={dlg} onClose={() => { setOpen(null); setHash(''); }} onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }} aria-labelledby="dt">
        {open && <>
          <button className="x" aria-label="Close" onClick={() => dlg.current.close()}>×</button>
          <Pic d={open} />
          <h3 id="dt">{open.name}</h3><em>{open.aka}</em><div className="p">{open.consult ? 'from ' : ''}{money(open.price)}</div>
          {open.level && <div className="row lv" role="group" aria-label="Dose level">{DRIPS.filter((d) => d.level && d.photo === open.photo).map((d) => <button key={d.id} className="tab" aria-pressed={d.id === open.id} onClick={() => setOpen(d)}>{d.level}</button>)}</div>}<p>{ABOUT[open.photo || open.id]}</p>{open.mins && <p>Allow about {open.mins < 60 ? open.mins + ' minutes' : open.mins / 60 + ' hours'}.</p>}
          <ul>{open.has.map((h) => <li key={h}>{h}</li>)}</ul>
          {open.note && <p className="note">{open.note}</p>}
          {!open.consult && <div className="pairs"><b>{PHONED ? 'Pairs well with' : 'Pairs well with. Tap to add it to your visit.'}</b>{PAIRS[dripKey(open)].map((k) => SHOT_INFO.find((x) => x.id === k)).map((x) => PHONED ? <a key={x.id} href={'/IV/shots#' + x.id}>{x.name}<span>{money(SHOTS[x.name])}</span></a> : <AddOn key={x.id} x={x} d={open} shots={shots} setShots={setShots} line />)}</div>}
          {PHONED ? <a className="gold" href="tel:9297349858"><span>Call to book, <span style={{ whiteSpace: 'nowrap' }}>{PHONE}</span></span></a> : open.consult ? <button className="gold" onClick={bookTalk}>Schedule a consultation, {money(fee)}</button> : <button className="gold" onClick={() => choose(open.id)}>Book {open.name}{shots.length > 0 && ` with ${shots.length} add-on${shots.length > 1 ? 's' : ''}`}</button>}
          {(test ? open.id === 'hydrate' || HSA_DRIPS.includes(open.id) : HSA_ON && HSA_DRIPS.includes(open.id)) && <HsaBadge />}
        </>}
      </dialog>

      <section id="book" className="book wrap"><div className="in">
        <p className="eye">Booking</p>
        <h2 ref={head} tabIndex={-1} style={{ outline: 'none' }}>{PHONED || step === 'pick' ? <>Book<em>Your Visit</em></> : step === 'shots' ? (shots.length ? 'Review your visit' : 'Add a bonus shot?') : step === 'health' ? 'Quick health form' : 'Your visit'}</h2>
        {PHONED ? <div className="box" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 18, marginBottom: 20 }}>Call us and we’ll set up your visit.</p>
          <a className="gold" href="tel:9297349858"><span>Call <span style={{ whiteSpace: 'nowrap' }}>{PHONE}</span></span></a>
          <p style={{ marginTop: 20 }}>Mon–Thu 10am–8pm, Fri–Sun 10am–9pm<br />721 Avenue U, Brooklyn</p>
        </div> : <div className="box">
          {err && <p className="note" role="alert">{err}</p>}
          {step === 'pick' && <form className="cols" onSubmit={submit}>
            <div>
              <div className="svc three" role="group" aria-label="Service">
                {Object.keys(SERVICES).map((k) => <button key={k} type="button" className="tab" aria-pressed={svc === k} onClick={() => pickService(k)}>{SERVICES[k].name}</button>)}
              </div>
              {svc === 'consult' && <p style={{ marginBottom: 18, fontSize: 18 }}>A phone call with our medical provider to choose your drip. It takes up to 30 minutes. {plan && LIVE ? `Included in your ${plan.name} plan: pay ${money(fee)} now and it comes off your first month.` : plan ? 'Free with your ' + plan.name + ' plan.' : money(fee) + ', credited toward your IV.'}{LIVE && <><br />Already on an IV plan? <a href="https://portal.bodytanandwellness.com/my"><u>Sign in and book it free</u></a>.</>}</p>}
              {svc === 'spray' && <p style={{ marginBottom: 18, fontSize: 18 }}>Full-body spray tan, applied by hand.</p>}
              {svc === 'spray' && <div className="svc" role="group" aria-label="Spray tan price">
                <button type="button" className="tab" aria-pressed={!pack} onClick={() => setPack(false)}>One for {money(SERVICES.spray.price)}</button>
                <button type="button" className="tab" aria-pressed={pack} onClick={() => setPack(true)}>Three for {money(SERVICES.spray.pack.price)}</button>
              </div>}
              {svc === 'spray' && pack && <p style={{ marginBottom: 18 }}>Pick a time for your first one. You’ll schedule the other two later.</p>}
              {svc === 'iv' && plan && <p className="note">{plan.name} membership, {money(plan.price)} a month. <button type="button" className="txt" onClick={() => setPlanId(null)}>Remove</button></p>}
              {LIVE && svc === 'iv' && <p style={{ marginBottom: 14, fontSize: 15 }}>Already on a monthly plan? <a href="https://portal.bodytanandwellness.com/my"><u>Sign in</u></a> to book your included drips with nothing to pay.</p>}
              {svc === 'iv' && <DripPicker list={bookable} chosen={chosen} plan={plan} shots={shots} setShots={setShots} onPick={(id) => { setDrip(id); setHour(null); setShots(shots.filter((x) => canAdd(DRIPS.find((d) => d.id === id), x))); }} onOpen={setOpen} onTalk={bookTalk} />}
              {LIVE && svc === 'iv' && open2.home && <div className="svc" role="group" aria-label="Where">
                <button type="button" className="tab" aria-pressed={place === 'salon'} onClick={() => { setPlace('salon'); setHour(null); }}>At the drip lounge</button>
                <button type="button" className="tab" aria-pressed={place === 'home'} onClick={() => { setPlace('home'); setHour(null); }}>Home visit, + {money(HOME_FEE)}</button>
              </div>}
              {LIVE && svc === 'spray' && <p className="note">To book this one, call <a href="tel:7183752167"><u>{SALON_PHONE}</u></a>.</p>}
              {month && (!LIVE || svc !== 'spray') && <>
                <div className="mon">
                  <button type="button" aria-label="Previous month" disabled={offset === 0} onClick={() => setOffset(offset - 1)}>‹</button>
                  <span aria-live="polite">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  <button type="button" aria-label="Next month" disabled={offset === MONTHS_AHEAD - 1} onClick={() => setOffset(offset + 1)}>›</button>
                </div>
                <div className="cal">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <span key={d}>{d}</span>)}
                  {cells.map((d, i) => d
                    ? <button key={i} type="button" className="day" aria-label={longDate(d)} aria-pressed={!!date && +date === +d} disabled={(!LIVE && d < start) || !slotsFor(d).length} onClick={() => { setDate(d); setHour(null); }}>{d.getDate()}</button>
                    : <span key={i} />)}
                </div>
                {LIVE && <p role="status" style={{ marginTop: 10 }}>{!ask.drip ? 'Choose a drip to see open days.' : open2.key !== wanted || open2.state === 'loading' ? 'Checking open times…' : open2.state === 'failed' ? <>Couldn’t load open times. <button type="button" className="txt" onClick={() => setFresh(fresh + 1)}>Try again</button> or call {PHONE}.</> : !Object.keys(open2.days).length ? <>No open times this month. Try the next month or call {PHONE}.</> : talking ? 'Same-day calls are open up to 1 hour ahead.' : 'Book at least 12 hours ahead.'}</p>}
              </>}
            </div>
            <div>
              <div aria-live="polite">{date ? longDate(date) : 'Pick a day to see ' + ({ iv: 'IV', spray: 'spray tan', consult: 'call' })[svc] + ' times'}</div>
              <div className="times">{date && slotsFor(date).map((h) => <button key={h} type="button" className="time" disabled={isFull(svc, date, h)} aria-pressed={hour === h} onClick={() => setHour(h)}>{clock(h)}</button>)}</div>
              <label className="f">Your name<input id="name" autoComplete="name" required value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} /></label>
              <label className="f">Mobile number<input id="phone" type="tel" autoComplete="tel" required value={who.phone} onChange={(e) => setWho({ ...who, phone: e.target.value })} /></label>
              <label className="f">Email<input id="email" type="email" autoComplete="email" maxLength={120} required value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} /></label>
              <label className="f">Date of birth<input id="dob" type="date" autoComplete="bday" required min="1905-01-01" max={today ? iso(new Date(today.getFullYear() - 18, today.getMonth(), today.getDate())) : undefined} value={who.dob} onChange={(e) => setWho({ ...who, dob: e.target.value })} /></label>
              {LIVE && svc === 'iv' && place === 'home' && <Address cls="f" d={addr} onChange={setAddr} />}
              {LIVE && <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: 'absolute', left: '-9999px' }} />}
              {/* Optional and unchecked by default (10DLC carrier rule), same terms as the contact form's service texts box */}
              {LIVE && <label className="ck"><input id="texts" type="checkbox" checked={texts} onChange={(e) => setTexts(e.target.checked)} /><span>(Optional) Service texts: By checking this box and booking, I agree to receive text messages from Body Tan And Wellness Center at the number provided about my visits and account, such as appointment reminders, service updates and replies to my questions. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase. We do not share mobile information with third parties for marketing.</span></label>}
              <label className="ck"><input id="ok" type="checkbox" required checked={who.ok} onChange={(e) => setWho({ ...who, ok: e.target.checked })} /><span>{svc === 'iv' ? 'I’m 18 or older, and I understand a clinician reviews my health history before any drip.' : 'I’m 18 or older.'}</span></label>
              <button className="gold" style={{ width: '100%' }} disabled={!!missing || busy || (LIVE && svc === 'spray')}>{missing || (busy ? 'Booking…' : LIVE && talking ? 'Continue to payment' : LIVE ? 'Continue' : 'Request this time')}</button>
              {LIVE && talking && <p style={{ marginTop: 10, fontSize: 15 }}>You pay {money(fee)} on the next page to book the call. Cancel at least 12 hours ahead for a full refund. There’s no refund after that, for calls less than 12 hours away when you book, or if you miss the call.</p>}
            </div>
          </form>}

          {step === 'shots' && iv && <>
            <p style={{ fontSize: 18 }}>{dripName(chosen)}, {longDate(iv.date)} at {clock(iv.at)}. {shots.length ? 'Check your add-ons, then book.' : <>Add a boost to the same visit, from {money(25)}.</>}{plan && !plan.noBoost && ' Your plan covers one $25 boost.'}</p>
            <div className="shots">{Object.keys(SHOTS).filter((s) => !(s === 'Vitamin C' && chosen.has.includes('High-dose vitamin C'))).map((s) => {
              const on = shots.includes(s);
              return <button key={s} className="shot" aria-pressed={on} onClick={() => setShots(on ? shots.filter((x) => x !== s) : [...shots, s])}>{chosen.has.includes(s) ? 'Extra ' + s.replace('Vitamin', 'vitamin').replace('Biotin', 'biotin').replace('Glutathione', 'glutathione') : s}<span>{(on ? 'Added, ' : '+ ') + money(SHOTS[s])}{IN_DRIP.includes(s) && ', goes in your drip'}</span></button>;
            })}</div>
            <Summary />
            {LIVE && <p style={{ marginBottom: 12 }}>Your time isn’t booked until you tap the button below{open2.deposit && ', add a card and pay the $75 deposit on the next page'}.</p>}
            <div className="row"><button className="gold" disabled={busy} onClick={() => finish()}>{LIVE ? (busy ? 'Booking…' : shots.length ? 'Book my visit' : 'No thanks, book my visit') : shots.length ? 'Add to my visit' : 'No thanks'}</button><button className="line" onClick={() => change('iv')}>Change my time</button></div>
          </>}

          {step === 'health' && <form onSubmit={(e) => { e.preventDefault(); setFormDone(true); next('done'); }}>
            <p style={{ marginBottom: 12, maxWidth: '62ch' }}>The clinician goes over this with you before your drip. A yes doesn’t always rule one out.</p>
            {HEALTH.map(([k, q]) => <fieldset key={k} className="q"><legend>{q}</legend>
              {['No', 'Yes', 'Not sure'].map((a) => <label key={a}><input type="radio" name={k} required checked={health[k] === a} onChange={() => setHealth({ ...health, [k]: a })} />{a}</label>)}
            </fieldset>)}
            <div className="cols" style={{ gap: '0 24px', marginTop: 20 }}>
              <label className="f">Allergies<input id="allergies" required placeholder="Write none if none" value={health.allergies || ''} onChange={(e) => setHealth({ ...health, allergies: e.target.value })} /></label>
              <label className="f">Medicines and supplements you take<input id="meds" required placeholder="Write none if none" value={health.meds || ''} onChange={(e) => setHealth({ ...health, meds: e.target.value })} /></label>
            </div>
            <div className="row"><button className="gold">Finish</button><button type="button" className="line" onClick={() => next('done')}>I’ll do this at the drip lounge</button></div>
          </form>}

          {step === 'done' && <>
            <Summary />
            <p className="note">{LIVE ? <>You’re booked. See or move it under <a href="https://portal.bodytanandwellness.com/my"><u>My visits</u></a>, or call <a href="tel:9297349858"><u>{PHONE}</u></a>.</> : BOOKING_LIVE ? 'Request received. We’ll call or text you to confirm.' : <>Online booking isn’t switched on yet, so nothing was sent. To book, call <a href="tel:9297349858"><u>{PHONE}</u></a>.</>}</p>
            {iv && <p style={{ marginBottom: 18 }}>{LIVE ? 'You’ll fill in your health form with the nurse at your visit, and our clinician reviews it before your drip.' : formDone ? 'Health form filled in.' : <>Health form still to do. <button className="line" onClick={() => next('health')}>Fill it in now</button></>}</p>}
            {talk && !iv && <p style={{ marginBottom: 18 }}>We’ll call you at that time. Your {money(fee)} comes off your IV when you book it.</p>}
            <div className="row">{other && <button className="gold" onClick={addOther}>{other === 'spray' ? 'Add a spray tan' : 'Add an IV drip'}</button>}
            <button className="line" onClick={() => { setVisit([]); setPlanId(null); setPack(false); setShots([]); setHealth({}); setFormDone(false); setAddr({}); setPlace('salon'); setTexts(false); setFresh(fresh + 1); setDate(null); setHour(null); setDrip(''); next('pick'); }}>Start over</button></div>
          </>}
        </div>}
      </div></section>

      <section id="info" className="info wrap"><div className="in">
        <p className="eye">Good to Know</p>
        <h2>Before You<em>Come In</em></h2>
        <div className="cols">
          <div>
            <details open><summary>Who gives the drip?</summary><p>IV services at the Body Tan drip lounge are provided by Abramov Wellness Family Health, a separate medical practice.</p></details>
            <details><summary>What if I don’t know which drip to get?</summary><p>{PHONED ? 'Call us and we’ll set up a phone consultation with our medical provider. It’s $100, paid when you book, and the full $100 comes off your IV. It’s free for plan members.' : 'Schedule a call with our medical provider. The consultation is $100, paid when you book, and the full $100 comes off your IV. Plan members sign in and book it free.'}</p></details>
            <details><summary>Can anyone get one?</summary><p>You need to be 18 or older. A clinician reviews your health history, medications and allergies first, and may recommend a different drip or none at all.</p></details>
            <details><summary>How long is an IV drip?</summary><p>Most drips take about 30 to 60 minutes. NAD+ runs from about an hour and a half to four hours, depending on the dose. Iron takes 30 to 60 minutes, plus at least 30 minutes of monitoring.</p></details>
            <details><summary>How does membership work?</summary><p>Your card is charged when you join, then on the same day every month until you cancel. There’s no minimum, and you can cancel any time when you <a href="https://portal.bodytanandwellness.com/my"><u>log in</u></a>. Unused drips roll over for one month. A medical provider has to approve you first. If they don’t, you get a full refund.</p></details>
            <details><summary>What’s your cancellation policy?</summary><p>You can cancel an IV free within 1 hour of booking it, or at least 12 hours before your visit. An IV booking takes a $75 deposit that goes toward your visit. If you cancel later than that, miss your visit or arrive more than 10 minutes late, you lose the deposit. A consultation is $100, paid when you book. Cancel it at least 12 hours ahead for a full refund. There’s no refund after that, for a call less than 12 hours away when you book, or if you miss the call.</p></details>
            <details><summary>Can I tan the same day?</summary><p>Ask the clinician before you tan. Some vitamins and medications can make skin more sensitive to UV.</p></details>
          </div>
          <div>
            <h3 style={{ fontSize: 24, marginBottom: 12 }}>Visit us</h3>
            <p>721 Avenue U, Brooklyn, NY 11223<br />Mon–Thu 10am–8pm, Fri–Sun 10am–9pm<br /><a href="tel:9297349858"><u>{PHONE}</u></a></p>
          </div>
        </div>
      </div></section>

      <footer className="wrap">
        <img src="/logoo.png" alt="Body Tan" />
        <p>These statements have not been evaluated by the Food and Drug Administration. These services are not intended to diagnose, treat, cure or prevent any disease. In an emergency, call 911.</p>
        <p>© 1989–2026 Body Tan And Wellness Center, Brooklyn, NY</p>
        <p><a href={HOME + '/health-safety'}><u>Health &amp; Safety</u></a></p>
      </footer>
    </>
  );
}
