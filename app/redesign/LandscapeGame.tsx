// @ts-nocheck
"use client";
// Landscape redesign preview, ported from the design canvas (Landscape.dc.html).
import React, { useEffect, useReducer, useRef, useState } from "react";
import htm from "htm";
import { LOAN, CAST, INTRO, BEFORE, REACT, HOOK, GOAL_ASK, LIFE, MORE, LOOKS, AREAS } from "./story";
import { count } from "./count";

// Days open to players. Raise to 10 once Days 6 to 10 are written.
const LIVE_DAYS = 5;
// Set to true once real Google and email sign-in is connected.
const SHOW_SIGN_IN = false;

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Kalam:wght@400;700&family=Mukta:wght@500;600;700;800&display=swap');


@keyframes drift{0%{transform:scale(1) translate(0,0)}50%{transform:scale(1.025) translate(-6px,-3px)}100%{transform:scale(1) translate(0,0)}}
@keyframes revealC{from{clip-path:circle(0% at var(--cx) var(--cy))}to{clip-path:circle(150% at var(--cx) var(--cy))}}
@keyframes steam{0%{transform:translateY(0) scaleX(1);opacity:0}25%{opacity:.8}100%{transform:translateY(-26px) scaleX(1.6);opacity:0}}
@keyframes mote{0%{transform:translate(0,0);opacity:0}20%{opacity:.9}100%{transform:translate(14px,26px);opacity:0}}
@keyframes beam{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes twinkle{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.25)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}
@keyframes flick{0%,100%{transform:scaleY(1) scaleX(1);opacity:1}30%{transform:scaleY(1.15) scaleX(.9);opacity:.9}60%{transform:scaleY(.9) scaleX(1.08);opacity:1}}
@keyframes rain{from{background-position:0 0}to{background-position:-20px 120px}}
@keyframes sheen{0%{background-position:-160% 0}60%,100%{background-position:260% 0}}
@keyframes flap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.2)}}
@keyframes flutter1{0%{transform:translate(0,0)}25%{transform:translate(26px,-14px)}50%{transform:translate(46px,6px)}75%{transform:translate(18px,18px)}100%{transform:translate(0,0)}}
@keyframes flutter2{0%{transform:translate(0,0)}25%{transform:translate(-22px,-18px)}50%{transform:translate(-40px,4px)}75%{transform:translate(-14px,14px)}100%{transform:translate(0,0)}}
@keyframes fly{0%{transform:translate(-60px,10px);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(160px,-16px);opacity:0}}
@keyframes wing{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.6)}}
@keyframes glowPulse{0%,100%{opacity:.55}50%{opacity:.9}}
@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes ring{0%{transform:scale(1);opacity:.8}100%{transform:scale(2.2);opacity:0}}
@keyframes puff{from{transform:translate(0,0) scale(.5);opacity:.85}to{transform:translate(var(--dx),var(--dy)) scale(2.2);opacity:0}}
@keyframes spark{from{transform:translate(0,0) scale(1) rotate(0);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.3) rotate(220deg);opacity:0}}
@keyframes confetti{0%{transform:translate(0,-10px) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(540deg);opacity:0}}
@keyframes popA{0%{transform:scale(1)}40%{transform:scale(1.15)}100%{transform:scale(1)}}
@keyframes popB{0%{transform:scale(1)}40%{transform:scale(1.15)}100%{transform:scale(1)}}
@keyframes shakeA{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}
@keyframes shakeB{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}
@keyframes hop{0%,100%{transform:translateY(0)}30%{transform:translateY(-14px)}55%{transform:translateY(0)}75%{transform:translateY(-6px)}}
@keyframes modalIn{from{transform:translateY(20px) scale(.97);opacity:0}to{transform:none;opacity:1}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideL{from{transform:translateX(-105%)}to{transform:none}}
@keyframes slideR{from{transform:translateX(105%)}to{transform:none}}
@keyframes slideUp{from{transform:translateY(105%)}to{transform:none}}
@keyframes rise{from{transform:translateY(10px);opacity:0}to{transform:none;opacity:1}}
@keyframes floatUp{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-24px);opacity:0}}
@keyframes breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes flashRed{from{box-shadow:inset 0 0 0 999px rgba(245,158,11,.2)}to{box-shadow:inset 0 0 0 999px rgba(245,158,11,0)}}
@keyframes playPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes twk{0%,100%{opacity:0;transform:scale(.4) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(35deg)}}
@keyframes riseP{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-60px)}}
@keyframes fallP{0%{opacity:0;transform:translate(0,-20px) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate(24px,100px) rotate(260deg)}}
@keyframes pulseP{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.12)}}
@keyframes wispP{0%{opacity:0;transform:translateY(0) scaleX(1)}25%{opacity:.9}100%{opacity:0;transform:translateY(-50px) scaleX(1.8)}}
@keyframes flyP{0%{opacity:1;transform:translate(0,0)}25%{transform:translate(30px,-18px)}50%{transform:translate(52px,8px)}75%{transform:translate(20px,22px)}100%{opacity:1;transform:translate(0,0)}}
.twk{animation:twk 2s ease-in-out infinite}.riseP{animation:riseP 3s ease-out infinite}.fallP{animation:fallP 5s linear infinite}.pulseP{animation:pulseP 2.4s ease-in-out infinite}.wispP{animation:wispP 3s ease-out infinite}.flyP{animation:flyP 7s ease-in-out infinite}
.drift{animation:drift 22s ease-in-out infinite}
.reveal{animation:revealC 1.5s cubic-bezier(.3,.7,.2,1)}
.steam{animation:steam 2.8s ease-out infinite}.mote{animation:mote 6.5s linear infinite}.beam{animation:beam 5s ease-in-out infinite}
.twinkle{animation:twinkle 1.8s ease-in-out infinite}
.hand-s{animation:spin 60s steps(60) infinite;transform-box:view-box;transform-origin:50% 50%}
.hand-m{animation:spin 600s linear infinite;transform-box:view-box;transform-origin:50% 50%}
.sway{animation:sway 4s ease-in-out infinite;transform-origin:50% 0}
.flick{animation:flick .9s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
.rain{animation:rain .6s linear infinite}
.sheen{animation:sheen 4.5s ease-in-out infinite}
.flap{animation:flap .25s ease-in-out infinite;transform-origin:50% 50%}
.fl1{animation:flutter1 7s ease-in-out infinite}.fl2{animation:flutter2 8s ease-in-out infinite}
.fly{animation:fly 9s linear infinite}.wing{animation:wing .5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
.glowPulse{animation:glowPulse 3s ease-in-out infinite}
.bounce{animation:bounce 1.2s ease-in-out infinite}.ring{animation:ring 1.6s ease-out infinite}
.puff{animation:puff 1.1s ease-out forwards}.spark{animation:spark 1.2s cubic-bezier(.2,.7,.3,1) forwards}
.confetti{animation:confetti 1.6s cubic-bezier(.2,.6,.4,1) forwards}
.popA{animation:popA .45s ease-out}.popB{animation:popB .45s ease-out}
.shakeA{animation:shakeA .42s ease-out}.shakeB{animation:shakeB .42s ease-out}
.hop{animation:hop .9s ease-out}.modalIn{animation:modalIn .3s cubic-bezier(.2,.9,.3,1.1) both}.fadeIn{animation:fadeIn .25s ease-out both}
.slideL{animation:slideL .32s cubic-bezier(.2,.9,.3,1) both}.slideR{animation:slideR .32s cubic-bezier(.2,.9,.3,1) both}.slideUp{animation:slideUp .4s cubic-bezier(.2,.9,.3,1.1) both}
.rise{animation:rise .35s ease-out both}.floatUp{animation:floatUp 1.6s ease-out forwards}.breathe{animation:breathe 3.2s ease-in-out infinite}
.flash{animation:flashRed .6s ease-out}.playPulse{animation:playPulse 1.8s ease-in-out infinite}
.cam{transition:transform 1.1s cubic-bezier(.45,.05,.2,1)}
.fadeT{transition:opacity .35s ease}
.press{transition:transform .08s}.press:active{transform:scale(.94)}
@keyframes tilt{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}
.tilt{animation:tilt 2.2s ease-in-out infinite}
@keyframes idleA{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.014)}}
@keyframes idleB{0%,100%{transform:rotate(0)}40%,60%{transform:rotate(-1.4deg) translateY(-1px)}}
@keyframes idleC{0%,100%{transform:translateX(0) scaleY(1)}30%{transform:translateX(1.5px) scaleY(1.01)}70%{transform:translateX(-1px) scaleY(1)}}
.idleA{animation:idleA 3.2s ease-in-out infinite;transform-origin:50% 100%}.idleB{animation:idleB 4.2s ease-in-out infinite;transform-origin:50% 100%}.idleC{animation:idleC 5s ease-in-out infinite;transform-origin:50% 100%}
@keyframes starFly{0%{transform:translate(330px,-170px) scale(.8);opacity:1}70%{transform:translate(0,0) scale(1.8);opacity:1}100%{transform:translate(0,0) scale(2.6);opacity:0}}
.starFly{animation:starFly 1s cubic-bezier(.5,0,.6,1) both}
@keyframes custIn{0%{transform:translateX(-340px);opacity:0}30%{transform:translateX(0);opacity:1}100%{transform:translateX(0);opacity:1}}
.custIn{animation:custIn .9s ease-out both}
@keyframes serve{0%{transform:translateY(0)}45%{transform:translateY(-34px) scale(.92)}100%{transform:translateY(0)}}
.serve{animation:serve .55s ease-in-out both}
@keyframes cupGo{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(-10px,-80px) scale(.6);opacity:0}}
.cupGo{animation:cupGo .5s .2s ease-in both}
@keyframes ticket{0%{transform:translateX(-120%)}25%,100%{transform:none}}
.ticket{animation:ticket .6s ease-out both}
@keyframes coinUp{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:1;transform:translateY(-10px) scale(1.15)}100%{transform:translateY(-60px) scale(1);opacity:0}}
.coinUp{animation:coinUp .9s ease-out both}
@keyframes banner{0%{transform:translate(-50%,-50%) scale(.3) rotate(-8deg);opacity:0}25%{transform:translate(-50%,-50%) scale(1.15) rotate(2deg);opacity:1}40%,85%{transform:translate(-50%,-50%) scale(1) rotate(0);opacity:1}100%{transform:translate(-50%,-50%) scale(1.1);opacity:0}}
.banner{animation:banner 1.6s ease-out both}
@media (prefers-reduced-motion: reduce){.tilt,.starFly,.custIn,.banner,.twk,.riseP,.fallP,.pulseP,.wispP,.flyP,.drift,.reveal,.steam,.mote,.beam,.twinkle,.hand-s,.hand-m,.sway,.flick,.rain,.sheen,.flap,.fl1,.fl2,.fly,.wing,.glowPulse,.bounce,.ring,.puff,.spark,.confetti,.popA,.popB,.shakeA,.shakeB,.hop,.modalIn,.fadeIn,.slideL,.slideR,.slideUp,.rise,.floatUp,.breathe,.flash,.playPulse{animation:none}.cam,.fadeT{transition:none}.press:active{transform:none}}
`;

class DCLogic { constructor(props) { this.props = props || {}; this.state = {}; this._update = () => {}; } setState(u, cb) { this.state = { ...this.state, ...(typeof u === "function" ? u(this.state) : u) }; this._update(); if (cb) cb(); } }

const DATA = {"P":[{"t":"Stocking the Pantry","l":1,"c":"Cash Cushion vs. Stock","s":"Welcome to Sharma's Café! We have ₹40,000 cash in the bank and empty coffee shelves. Our roaster offers three starter packages to kick off our opening week:","q":"Which starter bean order is the safest move for Day 1?","o":[["A","Buy 1 bulk bag for ₹5,000 cash — preserve ₹35,000 liquid cushion while testing customer tastes.",true,"Genius! In a new café, keeping cash cushion while testing demand is much safer than over-buying. You swapped ₹5,000 cash for ₹5,000 inventory—your total wealth is completely safe!"],["B","Buy 4 bulk bags for ₹18,000 cash — grab an upfront ₹2,000 discount before bean prices rise.",false,"Tempting discount, but risky! Tying up nearly half your cash before knowing customer taste leaves you vulnerable if unexpected repairs arise."],["C","Buy 8 bulk bags for ₹35,000 cash — pack all shelves completely to impress walk-in customers.",false,"Dangerous trap! You'd have only ₹5,000 cash left in the bank to pay rent or staff. A full shelf cannot pay tomorrow's electricity bills."]],"r":{"cash":-5000,"inventory":5000},"n":"Repair tables"},{"t":"Pricing the Signature Cappuccino","l":2,"c":"Price & Profit Margin","s":"Opening rush! Customers are lining up. Each cappuccino uses ₹30 worth of roasted beans and milk from inventory. How should we price each cup?","q":"Which pricing choice gives us the strongest profit to pay rent and wages?","o":[["A","Price at ₹40 per cup (₹10 profit) to undercut every café on the street and maximize volume.",false,"The race to the bottom! At only ₹10 profit per cup, you would need to brew 1,200 cups just to cover basic monthly shop rent."],["B","Price at ₹120 per cup (₹90 profit) to build a healthy margin for daily expenses and café upgrades.",true,"Spot on! An ₹90 contribution margin per cup gives you the cash flow to pay rent, reward your staff, and reinvest into upgrading your café!"],["C","Price at ₹280 per cup (₹250 profit) to position Sharma's Café as an exclusive luxury lounge.",false,"Too steep! While ₹250 profit sounds appealing, exorbitant prices scare away regular neighborhood commuters."]],"r":{"cash":12000,"inventory":-3000,"profit":9000},"n":"Repair espresso machine"},{"t":"The Dairy Supplier Invoice","l":3,"c":"Early Payment Discount","s":"Our dairy distributor delivers ₹10,000 of fresh milk and butter. We have ₹47,000 in bank cash. The distributor offers three invoice settlement choices:","q":"Which payment choice makes the most financial sense today?","o":[["A","Pay ₹9,500 cash today to secure a ₹500 instant cash discount and carry zero debt.",true,"Smart cash management! With plenty of cash buffer (₹47,000), taking the ₹500 discount is guaranteed savings. You earn ₹500 profit and owe nothing!"],["B","Pay ₹10,000 in 30 days so we can keep all ₹47,000 cash sitting in our account this month.",false,"Delaying is only helpful if cash is tight. When you have a solid ₹47,000 surplus, passing up a guaranteed ₹500 discount wastes free money."],["C","Split the payment: pay ₹5,000 today and ₹5,000 in 30 days to partially delay cash outflow.",false,"Splitting loses the entire ₹500 discount without providing any real cash advantage when your bank balance is already healthy."]],"r":{"cash":-9500,"inventory":10000,"profit":500},"n":"Restock counter"},{"t":"The Tech Park Catering Deal","l":4,"c":"Cash Sales vs. Invoicing","s":"A software studio next door orders ₹15,000 of coffee & pastries for their team. The ingredients cost us ₹6,000. They can only pay via official 30-day corporate bank transfer.","q":"How should Sharma's Café handle this corporate proposal?","o":[["A","Decline the order — only accept counter orders that pay cash or UPI immediately upon pickup.",false,"Too rigid! B2B corporate catering is the most lucrative revenue stream in the neighborhood. Turning them away hands high-margin repeat business to competitors."],["B","Demand a 50% cash advance of ₹7,500 upfront and cancel the catering if they insist on standard billing.",false,"Corporate accounting departments rarely issue informal cash advances. Demanding this will cause them to switch to a competitor who understands corporate invoicing."],["C","Fulfill the ₹15,000 order — record ₹9,000 profit today and track the ₹15,000 as Accounts Receivable.",true,"Masterful business move! You earn ₹9,000 profit by delivering great service. The ₹15,000 isn't bank cash yet, but it's a legally binding asset (Receivable) coming in 30 days!"]],"r":{"receivables":15000,"inventory":-6000,"profit":9000},"n":"Open patio"},{"t":"Expiring Strawberry Pastries","l":5,"c":"Perishable Stock & Clearance","s":"We have ₹6,000 worth of artisanal strawberry tarts in the showcase that expire in 48 hours. Foot traffic has slowed due to afternoon rain.","q":"What is the best way to recover our invested money?","o":[["A","Keep full retail price at ₹10,000 and wait, hoping evening dessert shoppers buy them all.",false,"Perishable gamble! If they expire unsold in 48 hours, they turn into total waste worth ₹0. Hope is not a sound inventory strategy."],["B","Run a 'Rainy Day Special' at ₹6,000 to recover 100% of our ingredient cost in liquid cash.",true,"Masterful inventory management! Recovering your ₹6,000 cash before spoilage keeps your working capital liquid and attracts happy customers who will return!"],["C","Freeze the tarts for 30 days and sell them next month as fresh pastries to protect full markup.",false,"Defrosting fresh pastries ruins taste and reputation. Disappointed guests will leave negative reviews that harm long-term sales."]],"r":{"cash":6000,"inventory":-6000},"n":"Upgrade seating"},{"t":"Collecting the Corporate Invoice","l":6,"c":"Receivables Collection","s":"Day 30 is here! The software studio's ₹15,000 catering invoice is now due. We need funds to pay upcoming bakery supplies. How should we proceed?","q":"Which action converts this ₹15,000 receivable into bank cash most efficiently?","o":[["A","Send an automated invoice reminder with our instant bank QR code to collect the full ₹15,000.",true,"Prompt and professional! Active receivables management speeds up cash flow without sacrificing a single rupee. The ₹15,000 lands straight in our bank account!"],["B","Offer an extra ₹2,000 discount if they pay today, accepting ₹13,000 just to avoid waiting.",false,"Unnecessary surrender! The invoice is already due today. Giving up ₹2,000 of your hard-earned profit without first asking for payment gives away 13% of your revenue for free."],["C","Hire an outside recovery agency for a ₹3,000 fee to demand immediate payment from the company.",false,"Way too aggressive! They are a friendly local corporate client on standard 30-day payment terms. Sending debt collectors damages high-value relationships."]],"r":{"cash":15000,"receivables":-15000},"n":"Paint the storefront"},{"t":"The Espresso Machine Upgrade","l":7,"c":"Equipment CapEx & Runway","s":"An equipment vendor offers an Italian commercial espresso machine for ₹25,000 cash. Our bank balance is ₹28,000, and our monthly shop rent of ₹12,000 is due in 3 days.","q":"Should we purchase the espresso machine right now?","o":[["A","Buy it immediately for ₹25,000 — high-end coffee equipment always drives faster growth than paying rent.",false,"Fatal cash crisis! Spending ₹25,000 leaves only ₹3,000 in your account. You will default on your ₹12,000 rent in 3 days and risk eviction!"],["B","Put down a ₹15,000 deposit and promise to pay the remaining ₹10,000 next week after rent.",false,"Still too risky! Paying ₹15,000 leaves only ₹13,000. After paying ₹12,000 rent, you are left with just ₹1,000 with a ₹10,000 debt hanging over you."],["C","Hold off until next month — spending ₹25,000 leaves only ₹3,000, causing an immediate rent default.",true,"Superb financial discipline! A business can be profitable on paper, but a badly timed capital expense (CapEx) that empties your bank right before rent can shut you down overnight!"]],"r":{"cash":0,"profit":0},"n":"Install new machine"},{"t":"The Rainy Week Dilemma","l":8,"c":"Fixed Overhead vs. Volume","s":"Our monthly café rent and power is fixed at ₹12,000 regardless of sales. Each cup costs ₹35 in milk & beans and sells for ₹120 (₹85 margin). A rainy week slows foot traffic.","q":"How should we think about our ₹12,000 fixed overhead when sales slow down?","o":[["A","Fixed rent drops automatically whenever customer foot traffic decreases during monsoon season.",false,"Unfortunately landlords don't adjust rent for rain! Fixed overhead must be paid in full regardless of weather or customer count."],["B","Fixed costs stay ₹12,000 regardless, so running promotions to boost cup volume lowers our fixed cost per cup.",true,"Brilliant operating leverage insight! Because rent stays ₹12,000, selling 1,200 cups costs ₹10 rent per cup, while selling only 300 cups costs ₹40 rent per cup. Volume wins!"],["C","Ingredient costs stay ₹12,000 fixed every month even if we brew 200 cups or 2,000 cups.",false,"Ingredients are variable costs, not fixed. If you brew 200 cups you use ₹7,000 in ingredients; if you brew 2,000 cups you use ₹70,000."]],"r":{"cash":-12000,"profit":-12000},"n":"Unlock second location"},{"t":"The Daily Break-Even Target","l":9,"c":"Daily Break-Even Target","s":"Our daily café overhead (rent, electricity, barista wages) is ₹1,600. Every cup of coffee sells for ₹110 with ₹30 in beans & milk, generating ₹80 in gross profit per cup.","q":"How many cups must we sell each day just to break even (cover our ₹1,600 daily expenses)?","o":[["A","20 cups per day (20 cups × ₹80 gross profit = ₹1,600 to cover all daily overhead).",true,"Exact financial math! Break-even = Fixed Expenses (₹1,600) ÷ Profit per Cup (₹80) = 20 cups. Once you brew cup #21, you enter pure daily profit!"],["B","40 cups per day (40 cups × ₹80 gross profit = ₹3,200, generating ₹1,600 excess profit).",false,"40 cups generates ₹3,200 gross margin, which creates a wonderful ₹1,600 net profit! But the minimum threshold to break even is 20 cups."],["C","15 cups per day (15 cups × ₹110 total revenue = ₹1,650, disregarding ingredient costs).",false,"Watch out for the revenue trap! 15 cups brings ₹1,650 in revenue, but ingredients cost ₹450, leaving only ₹1,200—which is ₹400 short of paying daily bills."]],"r":{"cash":15000,"profit":15000},"n":"Add delivery counter"},{"t":"The Grand Profit Audit","l":10,"c":"Profit vs. Cash in Bank","s":"End of the quarter! Mr. Sharma's books show ₹25,000 in Net Profit, yet the café bank account only has ₹15,000 in liquid cash. A local shopkeeper asks how this can happen.","q":"What explains why Sharma's Café has ₹25,000 Profit but only ₹15,000 Cash in the bank?","o":[["A","The bank deducted a ₹10,000 secret accounting penalty for earning more profit than expected.",false,"Banks charge standard transaction fees, but they don't seize profits. The gap is caused by the timing of business operations."],["B","₹10,000 of profit is tied up in unsold shelf inventory and pending client invoices not yet collected.",true,"You have mastered business finance! Accrual profit measures the value your café created, but cash measures spendable bank money. Understanding working capital is what separates master entrepreneurs from amateurs!"],["C","Cash and net profit are legally required to match, so our accountant made a ₹10,000 bookkeeping error.",false,"The biggest misconception in business! Cash and profit almost never match because inventory purchases and customer payment terms happen at different times."]],"r":{"cash":15000,"payables":-5000,"profit":10000},"n":"Save the business"}],"D":{"Repair tables":[["Warm oak", "Solid wood, yellow cloth", "#854d0e", "#fef08a"], ["White marble", "Cool stone, blue cloth", "#475569", "#e2e8f0"], ["Painted teal", "Bright tops, cream cloth", "#0f766e", "#99f6e4"]],"Repair espresso machine":[["Ruby red", "A 1950s classic", "#991b1b", "#fca5a5"], ["Polished chrome", "Clean and modern", "#334155", "#cbd5e1"], ["Royal gold", "A proper show-off", "#a16207", "#fef08a"]],"Restock counter":[["Fresh pastries", "Croissants and cakes", "#b45309", "#fde68a"], ["Coffee bean jars", "Dark wood, roasted beans", "#78350f", "#fed7aa"], ["Desi snack bar", "Samosas and laddoos", "#047857", "#a7f3d0"]],"Open patio":[["Green garden", "Flowers in daylight", "#15803d", "#bbf7d0"], ["Fairy-light evening", "Lanterns after sunset", "#1e3a8a", "#fef08a"], ["Sunny umbrellas", "Stripes and shade", "#0369a1", "#bae6fd"]],"Upgrade seating":[["Purple velvet", "Buttoned and royal", "#6b21a8", "#e9d5ff"], ["Tan leather", "Warm and worn-in", "#7c2d12", "#fed7aa"], ["Striped linen", "White with blue lines", "#1e293b", "#f1f5f9"]],"Paint the storefront":[["Emerald & Gold Sign","Rich deep green with gold foil lettering.","#065f46","#fde68a"],["Royal Navy Facade","Elegant dark navy with white trim.","#1e3a8a","#93c5fd"],["Tuscan Terracotta","Warm Mediterranean sunbaked terracotta.","#9a3412","#ffedd5"]],"Install new machine":[["Digital Touch Espresso","Dual boiler high-capacity digital machine.","#0284c7","#e0f2fe"],["In-House Coffee Roaster","Roast signature beans right in store.","#9a3412","#ffedd5"],["Nitro Cold Brew Tap","Draft nitro cold brew on tap.","#334155","#cbd5e1"]],"Unlock second location":[["Tech Park Kiosk","High-volume commuter coffee hub.","#4338ca","#c7d2fe"],["Beachside Roastery","Relaxed coastal café with ocean views.","#0d9488","#99f6e4"],["Heritage Square Store","Charming historic district landmark.","#b45309","#fde68a"]],"Add delivery counter":[["Express Bike Hatch","Fast dispatch window for delivery riders.","#b91c1c","#fca5a5"],["Heated Pick-Up Lockers","Contactless thermal customer lockers.","#0369a1","#bae6fd"],["Drive-Thru Lane","Quick grab-and-go ordering window.","#15803d","#bbf7d0"]],"Save the business":[["Golden Café Award","The city's #1 Financial Success Café!","#a16207","#fef08a"],["Franchise Headquarters","The flagship store of a thriving empire!","#6b21a8","#e9d5ff"],["Community Cultural Center","A beloved neighborhood sanctuary.","#047857","#a7f3d0"]]}};
DATA.P = DATA.P.slice(0, LIVE_DAYS);
const LESSONS = [
{ title: 'Stock the shelves', hook: 'Beans cost \u20b95,000 a bag. Bills of \u20b935,000 are due this week!', chips: [['Bank', '\u20b940,000'], ['Bills this week', '\u20b935,000'], ['1 bag', '\u20b95,000']], q: 'How many bags should we buy?', kind: 'slider', min: 1, max: 7, start: 4, answer: 1, unit: n => n + (n === 1 ? ' bag' : ' bags'), left: n => 40000 - n * 5000, need: 35000,
  bad: n => 'That leaves only \u20b9' + (40000 - n * 5000).toLocaleString('en-IN') + '. We can\u2019t pay \u20b935,000 of bills!', win: 'Just enough stock, and the bills are safe. That\u2019s a cash cushion.', tag: 'Emergency fund', life: 'Keep 3\u20136 months of expenses saved before you spend big or invest.' },
{ title: 'Price the cappuccino', hook: 'A cup costs us \u20b930 to make. We sell it for \u20b9120.', chips: [['Sell price', '\u20b9120'], ['Cost to make', '\u20b930']], q: 'How much do we earn per cup?', kind: 'pick',
  tiles: [['\u20b9150', 'price + cost', false, 'Careful! Cost comes out of the price, it isn\u2019t added.'], ['\u20b990', 'price \u2212 cost', true], ['\u20b9120', 'the full price', false, 'The \u20b930 of milk and beans isn\u2019t ours to keep, beta.']], win: 'Price \u2212 cost = margin. \u20b990 a cup pays the rent and wages.', tag: 'Your real earnings', life: 'A \u20b920,000 gig with \u20b96,000 of travel and data earns you \u20b914,000, not \u20b920,000.' },
{ title: 'The milkman\u2019s bill', hook: 'The milkman offers a deal on his \u20b910,000 bill.', chips: [['Bill', '\u20b910,000'], ['Pay today', '\u20b99,500']], q: 'When should we pay?', kind: 'pick',
  tiles: [['Today', 'pay \u20b99,500', true], ['In 30 days', 'pay \u20b910,000', false, 'Waiting a month costs \u20b9500 extra. That\u2019s 5% in one month!']], win: 'Saving \u20b9500 in 30 days is a 5% return. No savings account pays that!', tag: 'Credit card bills', life: 'Always pay the full card bill. Interest on what you leave is about 3\u20134% a month, over 36% a year.' },
{ title: 'The big office order', hook: 'The office next door orders \u20b915,000 of coffee. They pay in 30 days.', chips: [['Order', '\u20b915,000'], ['Our cost', '\u20b96,000'], ['They pay', 'in 30 days']], q: 'How much does our cash go up today?', kind: 'pick',
  tiles: [['+\u20b915,000', 'the full order', false, 'Not yet! They haven\u2019t paid. No money has come in.'], ['\u20b90', 'nothing yet', true], ['+\u20b99,000', 'the profit', false, 'We earned \u20b99,000 profit, but the money is still with them.']], win: 'Profit is earned today, but cash comes later. What they owe us is a receivable.', tag: 'Owed isn\u2019t money', life: 'Don\u2019t spend the \u20b92,000 a friend owes you until it reaches your account.' },
{ title: 'Rainy-day tarts', hook: 'It\u2019s raining. These tarts cost \u20b96,000 and spoil in 2 days.', chips: [['Tarts cost', '\u20b96,000'], ['Spoil in', '2 days']], q: 'What do we do?', kind: 'pick',
  tiles: [['Wait', 'hope for \u20b910,000', false, 'Hoping isn\u2019t a plan. In 2 days they\u2019re worth \u20b90.'], ['Sell today', 'get \u20b96,000 back', true], ['Bin them', 'later', false, 'Then all \u20b96,000 is lost. We can still save it!']], win: 'Get your money back while you still can. Hoping costs more.', tag: 'Cut your losses', life: 'In trading too: don\u2019t hold a falling stock just hoping to get back what you paid.' },
{ title: 'Collect the payment', hook: 'Day 30! The office still owes us \u20b915,000.', chips: [['They owe', '\u20b915,000']], q: 'Which gets us the most money?', kind: 'pick',
  tiles: [['\u20b915,000', 'polite reminder + UPI link', true], ['\u20b913,000', 'give \u20b92,000 off', false, 'We\u2019d throw away \u20b92,000 they already agreed to pay.'], ['\u20b912,000', 'agency, \u20b93,000 fee', false, 'The agency\u2019s fee eats \u20b93,000 of our own money.']], win: 'A clear reminder with an easy way to pay gets the full \u20b915,000.', tag: 'Get paid on time', life: 'Send a polite UPI request with the amount and date. Clear asks get paid faster.' },
{ title: 'The shiny new machine', hook: 'A fancy espresso machine, \u20b925,000. But rent is due in 3 days!', chips: [['Bank', '\u20b928,000'], ['Rent in 3 days', '\u20b912,000'], ['Machine', '\u20b925,000']], q: 'Buy the machine today?', kind: 'pick',
  tiles: [['Buy now', 'leaves \u20b93,000', false, '\u20b93,000 can\u2019t pay \u20b912,000 of rent. We\u2019d lose the shop!'], ['Wait', 'buy next month', true]], win: 'Needs before wants. Rent first, upgrades when the cash is there.', tag: 'Needs before wants', life: 'Don\u2019t buy a new phone with rent money. An EMI is still a bill every month.' },
{ title: 'The rainy week', hook: 'An empty rainy week. Which costs still come?', chips: [['Customers', 'very few']], q: 'Tap Fixed or Changes for each cost.', kind: 'sort', bins: ['Fixed', 'Changes'],
  items: [['Shop rent', 0], ['Milk & beans', 1], ['Barista salary', 0], ['Paper cups', 1]], win: 'Fixed costs come even in an empty week. Sell more cups to cover them.', tag: 'Budget basics', life: 'Rent, phone plan and EMIs are fixed. Food delivery and shopping change: cut those first.' },
{ title: 'Break-even day', hook: 'Daily bills: \u20b91,600. Every cup earns \u20b980.', chips: [['Daily bills', '\u20b91,600'], ['Earned per cup', '\u20b980']], q: 'How many cups pay all the bills?', kind: 'step', start: 10, max: 40, answer: 20,
  bad: n => n < 20 ? 'Only \u20b9' + (n * 80).toLocaleString('en-IN') + ' covered. Still short!' : 'That\u2019s past break-even. Find the exact cup!', win: '\u20b91,600 \u00f7 \u20b980 = 20 cups. From cup 21, it\u2019s profit!', tag: 'Your break-even', life: 'Add up rent, food, phone and travel. That\u2019s what you must earn each month before saving.' },
{ title: 'Where did the money go?', hook: 'The books show \u20b925,000 profit. The bank has only \u20b915,000!', chips: [['Profit', '\u20b925,000'], ['In the bank', '\u20b915,000']], q: 'Where is the other \u20b910,000?', kind: 'pick',
  tiles: [['Bank fee', 'a secret penalty', false, 'Banks don\u2019t take secret penalties for profit, beta.'], ['Stock & IOUs', 'unsold goods, unpaid bills', true], ['A mistake', 'by the accountant', false, 'No mistake! Profit and cash are often different.']], win: 'Profit is on paper. Cash is in the bank. Stock and IOUs sit in between.', tag: 'Reading company results', life: 'When you study a stock, check its cash flow too. Profitable companies can still run out of cash.' }
];
const stepsOf = i => 1 + (MORE[i] ? MORE[i].length : 0);
const lessonAt = (i, st) => st ? { ...LESSONS[i], ...MORE[i][st - 1] } : LESSONS[i];
class Component extends DCLogic {
constructor(p) {
super(p);
this.timers = [];
this.DEF = { cash: 40000, inventory: 10000, receivables: 0, payables: 0, profit: 0, stars: 0 };
let sv = null;
try { sv = JSON.parse(window.localStorage.getItem('cc_land_v1') || 'null'); } catch (e) {}
const metrics = sv && sv.metrics ? sv.metrics : { ...this.DEF };
this.state = { metrics, disp: { ...metrics }, completed: sv ? sv.completed || [] : [], decor: sv ? sv.decor || {} : {}, streak: sv && sv.streak ? sv.streak : { n: 0, last: '' }, told: sv ? sv.told || [] : [], goal: sv ? sv.goal || null : null, met: sv ? !!sv.met || (sv.completed || []).length > 0 : false, prog: sv ? sv.prog || {} : {}, step: 0, scene: null, ans: null, sl: 1, sortMap: {}, stepVal: 10, node: null, pick: null, land: true, user: (() => { try { return JSON.parse(window.localStorage.getItem('cc_user_v1') || 'null'); } catch (e) { return null; } })(), line: 0, emailMode: false, email: '', codeOpen: false, code: '', authErr: '', recentDelta: null, cur: null, selected: null, panel: null, fresh: null, cam: null, n: 0, conf: 0, muted: false, holding: false, confirmReset: false, pose: 'welcome',
say: { text: 'Arre beta, welcome to Sharma Café! Solve each day\u2019s money puzzle and we\u2019ll fix this place up together. Tap the glowing spot to begin.', pose: 'gesture' } };
}
componentDidMount() { count('1-opened'); this.iv = setInterval(() => { if (this.state.land) this.setState({ line: (this.state.line + 1) % 5 }); }, 4200); this.later(() => { if (this.state.say) this.setState({ say: { ...this.state.say, pose: 'welcome' } }); }, 1400); }
fullReset(text) {
this.sound('wrong'); this.buzz(40);
const f = { ...this.DEF };
try { window.localStorage.removeItem('cc_land_v1'); } catch (e) {}
this.setState({ ending: false, metrics: f, completed: [], decor: {}, told: [], goal: null, met: false, prog: {}, step: 0, scene: null, streak: { n: 0, last: '' }, recentDelta: null, confirmReset: false, panel: null, cur: null, selected: null, fresh: null, cam: null, pick: null, pov: null, n: this.state.n + 1, say: { text, pose: 'gesture' } });
this.countTo(f);
}
today(off) { const d = new Date(Date.now() + (off || 0) * 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
answer(ok, fb, key) {
const st = this.state, P = DATA.P, pz = P[st.cur];
if (st.ans && st.ans.ok) return;
if (!ok) { this.sound('wrong'); this.buzz([40, 60, 40]); this.setState({ ans: { ok: false, fb }, selected: key, n: st.n + 1, pose: 'gesture' }); return; }
this.sound('right'); this.buzz(30);
const last = st.step >= stepsOf(st.cur) - 1;
const upd = { ans: { ok: true, fb }, selected: key, n: st.n + 1, conf: last ? st.conf + 1 : st.conf, pose: 'knowing', streakUp: false };
if (!last) { const prog = { ...st.prog, [st.cur]: st.step + 1 }; upd.prog = prog; this.persist({ prog }); this.setState(upd); return; }
if (!st.completed.includes(pz.n)) {
const dl = pz.r, mm = st.metrics;
const nm = { cash: Math.max(0, mm.cash + (dl.cash || 0)), inventory: Math.max(0, mm.inventory + (dl.inventory || 0)), receivables: Math.max(0, mm.receivables + (dl.receivables || 0)), payables: Math.max(0, mm.payables + (dl.payables || 0)), profit: mm.profit + (dl.profit || 0), stars: mm.stars + 1 };
const t = this.today(), sk = st.streak || { n: 0, last: '' };
const covered = sk.last === this.today(-2) && !sk.used;
const kept = sk.last === this.today(-1) || covered;
const streak = sk.last === t ? sk : { n: kept ? sk.n + 1 : 1, last: t, used: kept && (sk.n + 1) % 7 !== 0 ? !!sk.used || covered : false };
Object.assign(upd, { metrics: nm, recentDelta: dl, streak, streakUp: sk.last !== t, prog: { ...st.prog, [st.cur]: 0 } });
upd.covered = sk.last !== t && covered && sk.n > 0;
this.persist({ metrics: nm, streak, prog: upd.prog }); this.countTo(nm);
if (upd.streakUp) this.later(() => { this.sound('coin'); this.buzz([20, 40, 20]); }, 700);
}
this.setState(upd);
}
signIn(user) {
count('2-started');
this.sound('reveal'); this.buzz([20, 30, 40]);
if (this.voice) this.voice.pause();
try { window.localStorage.setItem('cc_user_v1', JSON.stringify(user)); } catch (e) {}
const first = user.guest ? 'beta' : user.name;
const back = this.state.completed.length > 0;
this.setState({ user, land: false, emailMode: false, authErr: '', n: this.state.n + 1, say: back ? { text: 'You’re back, ' + first + '! The café missed you. So did I, a little.', pose: 'gesture' } : null });
if (!this.state.met) this.play(INTRO, () => { this.setState({ met: true, say: null }); this.persist({ met: true }); });
}
liveStreak() { const k = this.state.streak || { n: 0, last: '' }; return [0, -1].some(o => k.last === this.today(o)) || (k.last === this.today(-2) && !k.used) ? k.n : 0; }
play(lines, then) { if (!lines || !lines.length) { if (then) then(); return; } this.sceneThen = then; this.setState({ scene: { lines, i: 0, id: (this.sceneId = (this.sceneId || 0) + 1) }, say: null, panel: null }); }
advance(extra) {
const sc = this.state.scene; if (!sc) return;
this.sound('tap'); this.buzz(6);
const lines = extra ? sc.lines.slice(0, sc.i + 1).concat([extra], sc.lines.slice(sc.i + 1)) : sc.lines;
if (sc.i + 1 < lines.length) { this.setState({ scene: { ...sc, lines, i: sc.i + 1 } }); return; }
const then = this.sceneThen; this.sceneThen = null; this.setState({ scene: null }); if (then) then();
}
startShift() {
this.setState({ pov: { k: 0, end: false } });
const step = () => {
const k = this.state.pov ? this.state.pov.k + 1 : 0; if (!k) return;
this.sound(k === 20 ? 'reveal' : 'coin'); this.buzz(k === 20 ? [30, 40, 60] : 10);
this.setState({ pov: { k, end: k >= 24 }, conf: k === 20 ? this.state.conf + 1 : this.state.conf });
if (k < 24) this.later(step, k === 20 ? 1600 : k < 3 ? 1000 : k < 20 ? 300 : 650);
};
this.later(step, 900);
}
componentWillUnmount() { clearInterval(this.iv); if (this.voice) this.voice.pause(); this.timers.forEach(clearTimeout); cancelAnimationFrame(this.raf); }
later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
still() { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
persist(o) { try { const s = { ...this.state, ...o }; window.localStorage.setItem('cc_land_v1', JSON.stringify({ metrics: s.metrics, completed: s.completed, decor: s.decor, streak: s.streak, told: s.told, goal: s.goal, met: s.met, prog: s.prog })); } catch (e) {} }
sound(kind) {
if (this.state.muted) return;
try {
const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
this.ac = this.ac || new C(); const ac = this.ac; if (ac.state === 'suspended') ac.resume();
const t = ac.currentTime;
const tone = (f, st, d, type, vol) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + st); g.gain.setValueAtTime(0.0001, t + st); g.gain.exponentialRampToValueAtTime(vol, t + st + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + st + d); o.connect(g); g.connect(ac.destination); o.start(t + st); o.stop(t + st + d + 0.03); };
if (kind === 'pop') { tone(420, 0, 0.08, 'sine', 0.18); tone(820, 0.03, 0.08, 'sine', 0.12); }
if (kind === 'tap') tone(1900, 0, 0.035, 'square', 0.05);
if (kind === 'coin') { tone(1568, 0, 0.1, 'triangle', 0.2); tone(2093, 0.08, 0.3, 'triangle', 0.18); }
if (kind === 'right') { tone(2400, 0, 0.03, 'square', 0.05); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.02 + i * 0.08, 0.3, 'triangle', 0.18)); tone(1568, 0.36, 0.3, 'triangle', 0.15); }
if (kind === 'wrong') { tone(330, 0, 0.14, 'triangle', 0.14); tone(262, 0.11, 0.22, 'triangle', 0.12); }
if (kind === 'whoosh') { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(200, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.5); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.65); }
if (kind === 'reveal') { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.07, 0.5, 'sine', 0.13)); tone(2637, 0.45, 0.6, 'sine', 0.06); }
} catch (e) {}
}
buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
countTo(target) {
cancelAnimationFrame(this.raf);
const from = { ...this.state.disp };
if (this.still()) { this.setState({ disp: { ...target } }); return; }
const t0 = performance.now(), dur = 900;
const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); const d = {}; Object.keys(target).forEach(key => { d[key] = from[key] + (target[key] - from[key]) * e; }); this.setState({ disp: d }); if (k < 1) this.raf = requestAnimationFrame(step); };
this.raf = requestAnimationFrame(step);
}
renderVals() {
const s = this.state, P = DATA.P;
const SPOTS = {
'Repair tables': ['Tables & Seating', 22, 72, 'polygon(0% 32%, 39% 32%, 46% 100%, 0% 100%)'],
'Repair espresso machine': ['Espresso Bar', 36, 45, 'polygon(24% 28%, 49% 28%, 49% 68%, 24% 68%)'],
'Restock counter': ['Bakery Showcase', 58, 62, 'polygon(44% 38%, 73% 38%, 73% 86%, 44% 86%)'],
'Open patio': ['Garden Patio', 86, 54, 'polygon(68% 4%, 100% 4%, 100% 100%, 68% 100%)'],
'Upgrade seating': ['Lounge Seating', 46, 86, 'polygon(5% 62%, 55% 62%, 55% 100%, 5% 100%)'],
'Paint the storefront': ['Lighting & Facade', 40, 20, 'polygon(0% 0%, 70% 0%, 70% 36%, 0% 36%)'],
'Install new machine': ['Back Shelves', 54, 27, 'polygon(40% 12%, 67% 12%, 67% 42%, 40% 42%)'],
'Unlock second location': ['Branch #2 Arch', 34, 30, 'polygon(27% 16%, 42% 16%, 42% 44%, 27% 44%)'],
'Add delivery counter': ['Order Counter', 42, 62, 'polygon(34% 45%, 49% 45%, 49% 82%, 34% 82%)'],
'Save the business': ['Grand Reopening', 50, 50, 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)']
};
const FX = {
'Repair tables': [['diyas', 'Flickering diyas'], ['sheen', 'Polished shimmer'], ['petals', 'Floating petals']],
'Repair espresso machine': [['steam', 'Big steam clouds'], ['sheen', 'Chrome glint'], ['gold', 'Golden sparkle']],
'Restock counter': [['sheen', 'Glass sparkle'], ['aroma', 'Coffee aroma'], ['twinkle', 'Treat twinkles']],
'Open patio': [['butterflies', 'Butterflies'], ['fireflies', 'Fairy lights'], ['sun', 'Sunshine and birds']],
'Upgrade seating': [['notes', 'Music in the air'], ['lamps', 'Warm lamplight'], ['snow', 'Soft drifting light']],
'Paint the storefront': [['lights', 'Twinkling lights'], ['bunting', 'Festive bunting'], ['evening', 'Golden evening']],
'Install new machine': [['led', 'Blue glow'], ['smoke', 'Roaster smoke'], ['bubbles', 'Cold brew bubbles']],
'Unlock second location': [['sheen', 'Neon shine'], ['bubbles', 'Sea breeze'], ['toran', 'Marigold toran']],
'Add delivery counter': [['twinkle', 'Speedy sparks'], ['lamps', 'Heated glow'], ['sheen', 'Drive-thru shine']],
'Save the business': [['confetti', 'Gold confetti'], ['fireworks', 'Fireworks'], ['festival', 'Festival lights']]
};
const inr = v => (v < 0 ? '−' : '') + '₹' + Math.abs(Math.round(v)).toLocaleString('en-IN');
const sinr = v => (v > 0 ? '+' : v < 0 ? '−' : '') + '₹' + Math.abs(Math.round(v)).toLocaleString('en-IN');
const odd = s.n % 2 === 1, done = s.completed;
const nextIdx = Math.max(0, P.findIndex(p => !done.includes(p.n)));
const allDone = done.length >= P.length;
const next = allDone ? P[P.length - 1] : P[nextIdx];
const layers = done.filter(nm => SPOTS[nm]).map(nm => ({ src: AREAS[nm][0], l: AREAS[nm][1], t: AREAS[nm][2], w: AREAS[nm][3], h: AREAS[nm][4], cx: SPOTS[nm][1] + '%', cy: SPOTS[nm][2] + '%', cls: s.fresh === nm ? 'reveal' : '' }));
const motes = []; for (let i = 0; i < 9; i++) motes.push({ x: 33 + (i * 37 % 22), y: 26 + (i * 53 % 50), s: 2 + (i % 3), d: -(i * 0.5).toFixed(2) });
const STEAM = { 'Repair tables': [[19, 72], [26.5, 72.5], [7.5, 53], [14.5, 48]], 'Repair espresso machine': [[30.5, 36]], 'Upgrade seating': [[50.5, 89]] };
const steams = []; done.forEach(nm => (STEAM[nm] || []).forEach(([x, y], k) => steams.push({ x, y, d: -(k * 0.9).toFixed(1), d2: -(k * 0.9 + 1.4).toFixed(1) })));
const BULBS = [[0.3,15.5],[2,16.7],[4.2,17],[6.3,16.5],[8,15.2],[9.8,16.8],[11.3,17.1],[12.5,17.7],[14.1,17.8],[16,17.4],[17.6,16.5],[18.7,17.8],[20.4,19.1],[22.1,19.7],[23.9,19.6],[25.4,18.9],[27.4,18.2],[28.6,18.9],[30.4,19],[32.1,18.4],[34.9,17.4],[36.5,18.1],[38.3,17.9],[39.9,16.9],[78.9,17.4],[81.2,19.7],[84.8,19.5],[90.6,23],[94.4,23.9]];
const toran = [], toranLeaves = [];
for (let i = 0; i <= 14; i++) { const x = i * (200 / 14), y = 4 + 18 * Math.sin(Math.PI * i / 14) + 6; toran.push({ x: x.toFixed(1), y: y.toFixed(1), c: i % 2 ? '#F59E0B' : '#EA580C' }); if (i % 2 === 0 && i < 14) toranLeaves.push({ d: 'M' + (x + 7).toFixed(1) + ' ' + (y + 4).toFixed(1) + ' l4 12 l4 -12 z' }); }
const flags = []; const fc = ['#E5484D', '#F59E0B', '#16A34A', '#2563EB', '#A855F7', '#EC4899'];
for (let i = 0; i < 18; i++) { const x = 8 + i * 21.5, y = 4 + 22 * Math.sin(Math.PI * (x / 400)); flags.push({ d: 'M' + (x - 7).toFixed(1) + ' ' + y.toFixed(1) + ' L' + (x + 7).toFixed(1) + ' ' + y.toFixed(1) + ' L' + x.toFixed(1) + ' ' + (y + 16).toFixed(1) + ' Z', c: fc[i % 6] }); }
const diyas = [[23, 75], [12.5, 56.5], [31, 61]].map(([x, y]) => ({ x, y }));
const birds = [[76, 10, 0], [79, 14, -1.2], [75, 17, -2.4], [80, 9, -3.6]].map(([x, y, d]) => ({ x, y, d }));
const clockLive = done.includes('Install new machine') || done.includes('Paint the storefront');
const puffs = [], sparks = [];
for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; puffs.push({ dx: Math.round(Math.cos(a) * 55), dy: Math.round(Math.sin(a) * 36 - 10) }); }
const sc = ['#FFD27A', '#FFF1DC', '#F5A623', '#FFE9A8'];
for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const r = 55 + (i % 3) * 26; sparks.push({ dx: Math.round(Math.cos(a) * r), dy: Math.round(Math.sin(a) * r - 18), c: sc[i % 4], d: (0.2 + (i % 4) * 0.05).toFixed(2) }); }
const confetti = []; const cc = ['#F5B90A', '#22A355', '#E5484D', '#5AB0E6', '#FDECC8', '#A855F7'];
for (let i = 0; i < 36; i++) { const a = -Math.PI / 2 + (i / 36 - 0.5) * Math.PI * 1.7; const r = 140 + (i * 37 % 130); confetti.push({ dx: Math.round(Math.cos(a) * r * 1.6), dy: Math.round(Math.sin(a) * r + 220), c: cc[i % 6], w: 6 + (i % 3) * 2, h: 9 + (i % 2) * 4, d: ((i % 8) * 0.03).toFixed(2) }); }
const F = s.fresh ? SPOTS[s.fresh] : null;
let camS = 1, camX = 0, camY = -40;
if (s.cam) { const A = SPOTS[s.cam]; camS = s.cam === 'Save the business' ? 1 : 1.75; camX = Math.max(844 - 844 * camS, Math.min(0, 422 - A[1] / 100 * 844 * camS)); const low = s.pick ? 84 : 0; camY = Math.max(390 - low - 471 * camS, Math.min(0, (s.pick ? 150 : 195) - A[2] / 100 * 471 * camS)); if (camS === 1) camY = -40; }
const load = (idx, step) => { const Ls = lessonAt(idx, step); return { step, selected: null, ans: null, sl: Ls.start || Ls.min || 1, sortMap: {}, stepVal: Ls.start || 0, streakUp: false, covered: false, pose: 'welcome' }; };
const openIdx = idx => {
const step = done.includes(P[idx].n) ? 0 : (this.state.prog[idx] || 0), key = 'b' + idx;
if (BEFORE[idx] && !this.state.told.includes(key) && !done.includes(P[idx].n)) { this.sound('pop'); this.play(BEFORE[idx], () => { const told = this.state.told.concat([key]); this.setState({ told }); this.persist({ told }); openNow(idx, step); }); return; }
openNow(idx, step); };
const openNow = (idx, step) => { this.sound('pop'); this.buzz(10); const Ls = lessonAt(idx, step); this.setState({ cur: idx, ...load(idx, step), selected: null, ans: null, sl: Ls.start || Ls.min || 1, sortMap: {}, stepVal: Ls.start || 0, streakUp: false, node: null, panel: null, say: null, pose: 'welcome', confirmReset: false }); };
const m = s.disp, R = s.recentDelta || {};
const CARDS = [['cash', 'Cash in Bank', '#7EE2A8', '#163626', '#2c6b4a'], ['inventory', 'Inventory', '#FDE68A', '#3a2a10', '#7a5a1c'], ['receivables', 'Receivables', '#93C5FD', '#13283f', '#2c5a8a'], ['payables', 'Payables', '#FCA5A5', '#3a1414', '#7a2c2c'], ['profit', 'Net Profit', '#D8B4FE', '#2a1638', '#5a3a7a']];
const cards = CARDS.map(([k, label, ink, bg, ring]) => { const dv = R[k]; const has = typeof dv === 'number' && dv !== 0; return { label, value: inr(m[k]), ink: k === 'profit' && m[k] < 0 ? '#FCA5A5' : ink, bg, ring: has ? '#FDE68A' : ring, cls: has ? (odd ? 'popA' : 'popB') : '', hasDelta: has, delta: has ? sinr(dv) : '', deltaInk: has && dv > 0 ? '#7EE2A8' : '#FCA5A5' }; });
const cur = s.cur !== null ? P[s.cur] : null;
const L = cur ? lessonAt(s.cur, s.step) : null, lastStep = !!cur && s.step >= stepsOf(s.cur) - 1, A = s.ans, correct = !!(A && A.ok), selOpt = A;
const tiles = L && L.kind === 'pick' ? L.tiles.map((t, k) => { const sel = s.selected === k; let border = '#6b4426', bg = '#3a2214', ink = '#FDECC8', cls = ''; if (sel && t[2]) { border = '#22A355'; bg = '#0f3b24'; ink = '#7EE2A8'; cls = odd ? 'popA' : 'popB'; } if (sel && !t[2] && A && !A.ok) { border = '#F59E0B'; bg = '#4a2f10'; ink = '#FDE68A'; cls = odd ? 'shakeA' : 'shakeB'; } if (correct && !sel) { bg = '#2a170c'; ink = '#8a6a4a'; } return { big: t[0], small: t[1], border, bg, ink, cls, choose: () => this.answer(t[2], t[2] ? L.win : t[3], k) }; }) : [];
const slv = s.sl, slLeft = L && L.kind === 'slider' ? L.left(slv) : 0;
const sortItems = L && L.kind === 'sort' ? L.items.map((it, k) => { const v = s.sortMap[k], wrong = A && !A.ok && v !== undefined && v !== it[1]; return { label: it[0], b: L.bins.map((bn, j) => ({ t: bn, bg: v === j ? (wrong ? '#E5484D' : j === 0 ? '#2563EB' : '#F59E0B') : 'transparent', ink: v === j ? '#FFFFFF' : '#E9C98F', go: () => { if (this.state.ans && this.state.ans.ok) return; this.sound('tap'); this.buzz(6); this.setState({ sortMap: { ...this.state.sortMap, [k]: j }, ans: null }); } })) }; }) : [];
const moves = cur ? Object.keys(cur.r).filter(k => cur.r[k]).map(k => ({ t: ({ cash: 'Cash', inventory: 'Stock', receivables: 'Receivables', payables: 'Payables', profit: 'Profit' })[k] + ' ' + sinr(cur.r[k]), c: cur.r[k] > 0 ? '#7EE2A8' : '#FCA5A5' })) : [];
const jNodes = P.map((p, i) => { const isDone = done.includes(p.n), isNext = !allDone && i === nextIdx, locked = !isDone && !isNext, x = 50 + i * (P.length > 5 ? 54 : 112), y = 118 + Math.round(Math.sin(i * 1.15) * 62), sel = s.node === i;
return { x, y, day: p.l, isDone, isNext, locked, notDone: !isDone, bg: isDone ? '#22A355' : isNext ? '#F59E0B' : '#5c4030', ring: sel ? '#FDE68A' : isDone ? '#15803D' : isNext ? '#B45309' : '#3a2214', size: isNext ? 50 : 42, cls: isNext ? 'bounce' : '', ink: locked ? '#a08670' : '#FFFFFF',
tap: () => { if (locked) { this.sound('wrong'); this.buzz([20, 30, 20]); this.setState({ node: i, nodeLocked: true }); return; } this.sound('pop'); this.buzz(10); this.setState({ node: i, nodeLocked: false }); } }; });
const jTrail = 'M ' + jNodes.map(n => n.x + ' ' + n.y).join(' L ');
const jDoneTrail = done.length ? 'M ' + jNodes.filter(n => n.isDone || n.isNext).map(n => n.x + ' ' + n.y).join(' L ') : 'M 0 0';
const ni = s.node, nP = ni != null ? P[ni] : null, nN = ni != null ? jNodes[ni] : null;
const rows = P.map((p, i) => { const isDone = done.includes(p.n), isNext = !allDone && i === nextIdx; return { day: p.l, label: SPOTS[p.n] ? SPOTS[p.n][0] : p.n, concept: p.c, bg: isDone ? '#E3F5EA' : isNext ? '#FFF4D6' : '#FFFFFF', dayBg: isDone ? '#22A355' : isNext ? '#F59E0B' : '#B9A58E', btn: isDone ? 'Practise' : 'Play', btnBg: isDone ? '#2563EB' : '#22A355', isDone, open: () => openIdx(i), style: () => { this.sound('whoosh'); this.setState({ panel: null, cam: p.n, pick: { name: p.n, idx: this.state.decor[p.n] || 0 } }); } }; });

const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
const BOX = { 'Repair tables': [3, 48, 38, 92], 'Repair espresso machine': [26, 30, 47, 60], 'Restock counter': [49, 46, 70, 78], 'Open patio': [74, 22, 97, 68], 'Upgrade seating': [8, 70, 52, 96], 'Paint the storefront': [2, 4, 68, 32], 'Install new machine': [42, 14, 66, 40], 'Unlock second location': [28, 18, 41, 42], 'Add delivery counter': [35, 47, 48, 80], 'Save the business': [4, 8, 96, 92] };
const parts = [], sheens = []; let fLights = false, fPatio = false, fBunting = false, fToran = false, fDiyas = false, fEvening = false, fBirds = false;
const add = (n, area, o) => { const b = BOX[area]; for (let i = 0; i < n; i++) { const w = o.size + Math.round(rnd(i, 3) * (o.vary || 0)); const h = o.tall ? w * 2 : w; parts.push({ x: (b[0] + rnd(i + o.seed, 1) * (b[2] - b[0])).toFixed(1), y: (b[1] + rnd(i + o.seed, 2) * (b[3] - b[1])).toFixed(1), w, h, mx: -w / 2, my: -h / 2, d: (-rnd(i + o.seed, 4) * o.dur).toFixed(2), dur: (o.dur * (0.8 + rnd(i, 5) * 0.4)).toFixed(2), cls: o.cls, c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c, isStar: o.shape === 'star', isDot: o.shape === 'dot', isPetal: o.shape === 'petal', isNote: o.shape === 'note', isBubble: o.shape === 'bubble', isWisp: o.shape === 'wisp', isFly: o.shape === 'fly', isRect: o.shape === 'rect' }); } };
const fxOf = area => { const k = (s.pick && s.pick.name === area) ? s.pick.idx : (s.decor[area] || 0); return FX[area][k][0]; };
done.filter(nm => FX[nm] && !(s.fresh === nm)).concat(s.pick && !done.includes(s.pick.name) ? [s.pick.name] : []).forEach(area => {
const t = fxOf(area), A = SPOTS[area];
if (t === 'diyas') { fDiyas = true; add(5, area, { shape: 'dot', size: 60, cls: 'pulseP', c: 'rgba(255,170,60,0.55)', dur: 2.4, seed: 7 }); }
if (t === 'sheen') { sheens.push({ poly: A[3] }); add(10, area, { shape: 'star', size: 16, vary: 8, cls: 'twk', c: '#FFFFFF', dur: 2.2, seed: 3 }); }
if (t === 'petals') add(16, area, { shape: 'petal', size: 11, vary: 5, cls: 'fallP', c: ['#5EEAD4', '#F9A8D4', '#FDE68A'], dur: 5, seed: 11 });
if (t === 'steam') add(7, area, { shape: 'wisp', size: 26, vary: 10, tall: true, cls: 'wispP', c: 'rgba(255,255,255,0.9)', dur: 3, seed: 5 });
if (t === 'gold') add(16, area, { shape: 'star', size: 14, vary: 10, cls: 'riseP', c: '#FCD34D', dur: 3, seed: 2 });
if (t === 'aroma') add(8, area, { shape: 'wisp', size: 22, vary: 8, tall: true, cls: 'wispP', c: 'rgba(196,140,90,0.95)', dur: 3.4, seed: 9 });
if (t === 'twinkle') add(16, area, { shape: 'star', size: 16, vary: 10, cls: 'twk', c: ['#F472B6', '#FCD34D', '#60A5FA', '#34D399'], dur: 2, seed: 13 });
if (t === 'butterflies') { add(6, area, { shape: 'fly', size: 22, vary: 6, cls: 'flyP', c: ['#F472B6', '#FBBF24', '#A78BFA'], dur: 7, seed: 4 }); add(8, area, { shape: 'petal', size: 10, cls: 'fallP', c: '#4ADE80', dur: 6, seed: 8 }); }
if (t === 'fireflies') { fPatio = true; add(14, area, { shape: 'dot', size: 16, vary: 6, cls: 'riseP', c: 'rgba(255,240,120,1)', dur: 3.5, seed: 6 }); }
if (t === 'sun') { fBirds = true; add(3, area, { shape: 'dot', size: 150, vary: 40, cls: 'pulseP', c: 'rgba(255,230,140,0.7)', dur: 3.5, seed: 1 }); }
if (t === 'notes') add(12, area, { shape: 'note', size: 20, vary: 8, cls: 'riseP', c: ['#C084FC', '#F9A8D4', '#FFFFFF'], dur: 3.2, seed: 12 });
if (t === 'lamps') add(6, area, { shape: 'dot', size: 70, vary: 30, cls: 'pulseP', c: 'rgba(255,180,80,0.7)', dur: 2.6, seed: 14 });
if (t === 'snow') add(18, area, { shape: 'dot', size: 9, vary: 5, cls: 'fallP', c: 'rgba(255,255,255,0.95)', dur: 6, seed: 15 });
if (t === 'lights') fLights = true;
if (t === 'bunting') fBunting = true;
if (t === 'evening') fEvening = true;
if (t === 'led') add(8, area, { shape: 'dot', size: 46, vary: 20, cls: 'pulseP', c: 'rgba(80,170,255,0.75)', dur: 2, seed: 16 });
if (t === 'smoke') add(7, area, { shape: 'wisp', size: 28, vary: 8, tall: true, cls: 'wispP', c: 'rgba(200,200,200,0.9)', dur: 3.6, seed: 17 });
if (t === 'bubbles') add(16, area, { shape: 'bubble', size: 10, vary: 8, cls: 'riseP', c: 'rgba(220,240,255,0.95)', dur: 3, seed: 18 });
if (t === 'toran') fToran = true;
if (t === 'confetti') add(30, area, { shape: 'rect', size: 9, vary: 3, cls: 'fallP', c: ['#FCD34D', '#F59E0B', '#FDE68A', '#FFFFFF'], dur: 5, seed: 19 });
if (t === 'fireworks') add(20, area, { shape: 'star', size: 26, vary: 18, cls: 'twk', c: ['#F87171', '#60A5FA', '#FCD34D', '#34D399', '#F472B6'], dur: 2.4, seed: 20 });
if (t === 'festival') { fBunting = true; fToran = true; fDiyas = true; fLights = true; }
});
const bulbsOn = BULBS.map(([x, y], i) => ({ x, y, d: -((i * 0.37) % 1.8).toFixed(2) })).filter(b => (fLights && b.x < 45) || (fPatio && b.x > 70));
const wcv = m.cash + m.inventory + m.receivables - m.payables;
const sayPose = s.say ? s.say.pose : 'welcome';
return {
camX: camX.toFixed(1), camY: camY.toFixed(1), camS: camS.toFixed(3),
layers, motes, steams, bulbs: bulbsOn, toran, toranLeaves, flags, diyas, birds, puffs, sparks, confetti, cards, moves, rows, tiles, jNodes, jTrail, jDoneTrail, sortItems, parts, sheens,
dLights: bulbsOn.length > 0, dClock: clockLive, dToran: fToran, dDiyas: fDiyas, dEvening: fEvening, dBirds: fBirds, dBunting: fBunting,
clockFace: clockLive ? '#CEB79C' : '#807971',
showLayers: !s.holding,
burstA: !!s.fresh && odd, burstB: !!s.fresh && !odd, burstX: F ? F[1] : 0, burstY: F ? F[2] : 0,
showSpot: !allDone && !s.ending && !s.holding && !s.cam && !s.scene && !!SPOTS[next.n], spotX: SPOTS[next.n] ? SPOTS[next.n][1] : 0, spotY: SPOTS[next.n] ? SPOTS[next.n][2] : 0, spotLabel: SPOTS[next.n] ? SPOTS[next.n][0] : '',
landOpen: s.land, daadiLine: ["Arre beta, welcome to Sharma Caf\u00e9!", "I\u2019ve run this little caf\u00e9 for years, and now it\u2019s your turn to take over.", "Running a caf\u00e9 means managing money, handling surprises, and knowing when to save or spend.", "Don\u2019t worry, I\u2019ll help you. Through fun puzzles you\u2019ll learn how money really works.", "Ready, beta? Chalo, let\u2019s get started!"][s.line], lineA: s.line % 2 === 0, lineB: s.line % 2 === 1,
dots: [0, 1, 2, 3, 4].map(i => ({ bg: i === s.line ? '#E7B965' : 'rgba(247,240,227,0.3)', w: i === s.line ? 18 : 7 })),
isNew: SHOW_SIGN_IN && !s.user, isGuestOnly: !SHOW_SIGN_IN && !s.user, canSignOut: SHOW_SIGN_IN, isBack: !!s.user, userName: s.user ? (s.user.guest ? 'Guest player' : s.user.name) : '', userSub: s.user ? (s.user.guest ? 'Progress saved on this device' : s.user.email + (s.user.code ? ' \u00b7 ' + s.user.code : '')) : '', userInitial: s.user ? (s.user.guest ? '\u2605' : s.user.name.charAt(0).toUpperCase()) : '',
backSub: done.length ? (allDone ? 'Chapter 1 complete' : 'Day ' + (done.length + 1) + ' of ' + P.length) : 'Day 1 of ' + P.length,
emailMode: s.emailMode, notEmail: !s.emailMode, email: s.email, code: s.code, codeOpen: s.codeOpen, codeClosed: !s.codeOpen, hasErr: !!s.authErr, authErr: s.authErr,
voiceOn: !!s.voiceOn, voiceText: s.voiceOn ? 'Pause Daadi' : 'Listen to Daadi',
toggleVoice: () => { try { if (!this.voice) { this.voice = new Audio('/daadi_welcome.mp3'); this.voice.onended = () => this.setState({ voiceOn: false }); } if (this.state.voiceOn) { this.voice.pause(); this.setState({ voiceOn: false }); } else { this.voice.currentTime = 0; this.voice.play(); this.setState({ voiceOn: true, line: 0 }); } } catch (e) {} },
googleIn: () => this.signIn({ name: 'Aarav', email: 'aarav.sharma@gmail.com', via: 'google', code: this.state.code.trim().toUpperCase() }),
openEmail: () => { this.sound('pop'); this.setState({ emailMode: true, authErr: '' }); },
closeEmail: () => { this.sound('pop'); this.setState({ emailMode: false, authErr: '' }); },
onEmail: e => this.setState({ email: e.target.value, authErr: '' }),
onCode: e => this.setState({ code: e.target.value }),
toggleCode: () => { this.sound('tap'); this.setState({ codeOpen: !this.state.codeOpen }); },
emailIn: e => { if (e && e.preventDefault) e.preventDefault(); const em = this.state.email.trim(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { this.sound('wrong'); this.buzz([40, 30, 40]); this.setState({ authErr: 'That email doesn\u2019t look right, beta. Try again?' }); return; } const nm = em.split('@')[0].split(/[._\-0-9]/)[0] || 'friend'; this.signIn({ name: nm.charAt(0).toUpperCase() + nm.slice(1), email: em, via: 'email', code: this.state.code.trim().toUpperCase() }); },
guestIn: () => this.signIn({ guest: true, name: 'Guest', code: this.state.code.trim().toUpperCase() }),
continueIn: () => this.signIn(this.state.user),
signOut: () => { this.sound('tap'); try { window.localStorage.removeItem('cc_user_v1'); } catch (e) {} this.setState({ user: null, email: '', code: '' }); },
goLanding: () => { this.sound('whoosh'); this.setState({ land: true, panel: null, line: 0 }); },
isDev: process.env.NODE_ENV === 'development', endOpen: !!s.ending && !s.land && !s.scene, endCash: inr(m.cash), endLeft: inr(Math.max(0, LOAN - m.cash)), endCopied: !!s.copied, endLink: s.copied ? 'Link copied!' : 'Send it to a friend',
endShare: () => { this.sound('tap'); const url = 'https://www.exposure-ly.com', done = () => this.setState({ copied: true }); try { if (navigator.share) { navigator.share({ title: 'Save Daadi’s café', text: 'Can you save Daadi’s café? It’s ₹75,000 in debt.', url }).catch(() => {}); } else navigator.clipboard.writeText(url).then(done, () => {}); } catch (e) {} },
endClose: () => { this.sound('pop'); this.setState({ ending: false, copied: false }); },
showHud: !s.ending && !s.land && !s.cam && !s.cur && !s.pick && !s.pov && !s.scene,
flyA: !!s.fly && s.fly % 2 === 1, flyB: !!s.fly && s.fly % 2 === 0,
people: [['/redesign/person_barista.png', 44.91, 32.55, 6.83, 22.14, 'idleA', 'Repair espresso machine', 0], ['/redesign/person_green.png', 38.66, 39.71, 9.45, 41.67, 'idleC', 'Add delivery counter', -1], ['/redesign/person_red.png', 23.98, 61.2, 8.36, 28.65, 'idleB', 'Repair tables', -0.6], ['/redesign/person_reader.png', 11.63, 41.41, 7.85, 27.6, 'idleA', 'Repair tables', -1.8], ['/redesign/person_girl.png', 42.3, 77.86, 10.32, 22.14, 'idleB', 'Upgrade seating', -2.2]].filter(p => done.includes(p[6]) && s.fresh !== p[6]).map(([src, l, t, w, h, cls, a, d]) => ({ src, l, t, w, h, cls, d })),
povOpen: !!s.pov, povK: s.pov ? s.pov.k : 0, povEnd: !!(s.pov && s.pov.end), povRun: !!(s.pov && !s.pov.end),
povA: !!s.pov && s.pov.k % 2 === 1, povB: !!s.pov && s.pov.k > 0 && s.pov.k % 2 === 0,
povCust: ['/redesign/person_green.png', '/redesign/person_red.png', '/redesign/person_girl.png'][s.pov ? s.pov.k % 3 : 0],
povOrder: s.pov ? 'Order #' + (100 + s.pov.k) + ' · ' + ['Cappuccino', 'Masala chai latte', 'Cold coffee', 'Filter coffee'][s.pov.k % 4] : '',
povPct: s.pov ? Math.min(100, s.pov.k / 24 * 100).toFixed(1) : 0,
povGross: s.pov ? inr(s.pov.k * 80) : '',
povEven: !!(s.pov && s.pov.k >= 20), povBelow: !(s.pov && s.pov.k >= 20),
povLeft: s.pov ? inr(Math.max(0, 1600 - s.pov.k * 80)) : '', povProfit: s.pov ? inr(Math.max(0, s.pov.k - 20) * 80) : '',
povBar: s.pov && s.pov.k >= 20 ? '#22C55E' : '#F59E0B',
povBanner: !!(s.pov && s.pov.k === 20),
povSay: !s.pov ? '' : s.pov.k < 3 ? 'Beta, every cup sells for ₹110 and the beans and milk cost ₹30. So each cup earns us ₹80.' : s.pov.k < 20 ? 'Our bills are ₹1,600 a day. Keep serving, watch the bar fill up!' : s.pov.k < 24 ? 'Cup 20 paid every bill. From cup 21, every ₹80 is pure profit!' : 'That is break-even: ₹1,600 ÷ ₹80 = 20 cups. Now you know your daily target!',
skipShift: () => { this.sound('tap'); this.setState({ pov: { k: 24, end: true } }); },
endShift: () => { this.sound('whoosh'); this.setState({ pov: null, pick: { name: 'Add delivery counter', idx: this.state.decor['Add delivery counter'] || 0 } }); },
stars: Math.round(m.stars), cashText: inr(m.cash), day: Math.min(P.length, done.length + 1), dayCount: P.length, doneCount: Math.min(P.length, done.length), progressPct: Math.min(100, done.length / P.length * 100), starCls: s.n ? (odd ? 'popA' : 'popB') : '',
left: P.length - done.length, hasLeft: done.length < P.length, 
nextDay: next.l, playSub: allDone ? 'What happens next?' : 'Day ' + next.l + ' · ' + LESSONS[nextIdx].tag, playText: allDone ? 'Chapter 2' : 'Play',
wc: inr(wcv),
resetText: s.confirmReset ? 'Tap again to erase' : 'Reset progress',
confA: s.conf > 0 && s.conf % 2 === 1, confB: s.conf > 0 && s.conf % 2 === 0,
sayOpen: !s.ending && !s.land && !!s.say && !s.scene && !s.cur && !s.cam && !s.pick && !s.pov, sayText: s.say ? s.say.text : '', sWelcome: sayPose === 'welcome' ? 1 : 0, sGesture: sayPose === 'gesture' ? 1 : 0, sKnowing: sayPose === 'knowing' ? 1 : 0,
booksOpen: s.panel === 'books', journalOpen: s.panel === 'journal',
picking: !!s.pick, twOn: !!s.pick && !!s.twinkle, twKey: s.twinkle || 0,  pickArea: s.pick && SPOTS[s.pick.name] ? SPOTS[s.pick.name][0] : '',
pickOpts: s.pick ? (DATA.D[s.pick.name] || []).map((o, k) => ({ name: o[0], fx: FX[s.pick.name][k][1], thumb: LOOKS[s.pick.name] ? LOOKS[s.pick.name][k].thumb : '', noThumb: !LOOKS[s.pick.name], c1: o[2], c2: o[3], sub: LOOKS[s.pick.name] ? o[1] : FX[s.pick.name][k][1], ring: s.pick.idx === k ? '#FDE68A' : '#6b4426', bg: s.pick.idx === k ? '#5c3a22' : '#3a2214', go: () => { this.sound('coin'); this.buzz(8); this.setState({ pick: { ...this.state.pick, idx: k }, twinkle: (this.state.twinkle || 0) + 1 }); } })) : [],
puzzleOpen: !!cur, pTitle: L ? L.title : '', pDay: cur ? cur.l : '', pConcept: cur ? cur.c.toUpperCase() : '', pStory: A ? A.fb : L ? L.hook : '', pQuestion: L ? L.q : '',
lChips: L && !(correct && lastStep) ? L.chips.map(c => ({ k: c[0], v: c[1] })) : [], isPick: !!L && L.kind === 'pick', isSlider: !!L && L.kind === 'slider', isSort: !!L && L.kind === 'sort', isStep: !!L && L.kind === 'step',
slVal: slv, slMin: L && L.min, slMax: L && L.max, slLabel: L && L.unit ? L.unit(slv) + ' \u00b7 \u20b9' + (slv * 5000).toLocaleString('en-IN') : '', slLeftText: inr(slLeft), slPct: L && L.kind === 'slider' ? (slLeft / 40000 * 100).toFixed(0) : 0, slNeedPct: L && L.need ? (L.need / 40000 * 100).toFixed(1) : 0, slBar: L && L.kind === 'slider' && slLeft >= L.need ? '#22C55E' : '#E5484D',
onSlide: e => { if (this.state.ans && this.state.ans.ok) return; const v = +e.target.value; if (v !== this.state.sl) { this.sound('tap'); this.buzz(5); } this.setState({ sl: v, ans: null }); },
stVal: s.stepVal, stPct: L && L.kind === 'step' ? Math.min(100, s.stepVal * 80 / 1600 * 100).toFixed(1) : 0, stCovered: inr(s.stepVal * 80), stBar: s.stepVal * 80 >= 1600 ? '#22C55E' : '#F59E0B',
stepMinus: () => { if (this.state.ans && this.state.ans.ok) return; this.sound('tap'); this.buzz(5); this.setState({ stepVal: Math.max(0, this.state.stepVal - 1), ans: null }); },
stepPlus: () => { if (this.state.ans && this.state.ans.ok) return; this.sound('tap'); this.buzz(5); this.setState({ stepVal: Math.min(L.max, this.state.stepVal + 1), ans: null }); },
canCheck: !!L && L.kind !== 'pick' && !correct, checkOn: !!L && (L.kind !== 'sort' || Object.keys(s.sortMap).length === L.items.length), checkBg: !!L && (L.kind !== 'sort' || Object.keys(s.sortMap).length === L.items.length) ? '#22A355' : '#6b4426',
check: () => { const Lc = lessonAt(this.state.cur, this.state.step), st = this.state;
if (Lc.kind === 'slider') this.answer(st.sl === Lc.answer, st.sl === Lc.answer ? Lc.win : Lc.bad(st.sl), 'sl');
if (Lc.kind === 'step') this.answer(st.stepVal === Lc.answer, st.stepVal === Lc.answer ? Lc.win : Lc.bad(st.stepVal), 'st');
if (Lc.kind === 'sort') { if (Object.keys(st.sortMap).length < Lc.items.length) return; const bad = Lc.items.filter((it, k) => st.sortMap[k] !== it[1]).length; this.answer(!bad, bad ? bad + (bad === 1 ? ' cost is' : ' costs are') + ' in the wrong box. Does it change when fewer customers come?' : Lc.win, 'so'); } },
nodeOpen: ni != null, nodeLocked: !!s.nodeLocked, nodeOk: ni != null && !s.nodeLocked, nodeX: nN ? Math.min(470, Math.max(8, nN.x - 105)) : 0, nodeY: nN ? (nN.y > 120 ? nN.y - 118 : nN.y + 34) : 0,
nodeDay: nP ? nP.l : '', nodeTitle: ni != null ? LESSONS[ni].title : '', nodeTag: ni != null ? LESSONS[ni].tag : '', nodeDone: !!(nN && nN.isDone), nodeBtn: nN && nN.isDone ? 'Practise' : 'Start',
nodeGo: () => openIdx(this.state.node), nodeStyle: () => { const p = P[this.state.node]; this.sound('whoosh'); this.setState({ panel: null, node: null, cam: p.n, pick: { name: p.n, idx: this.state.decor[p.n] || 0 } }); },
chapters: [['2', 'Where did it go?', 'The Malhotra mystery · budgets, UPI scams'], ['3', 'Read the numbers', 'P&L, balance sheets, cash flow'], ['4', 'Borrow & grow', 'Loans, EMIs, SIPs, compounding'], ['5', 'The markets', 'Shares, risk, valuation \u00b7 with the Exposure community']].map(c => ({ n: c[0], t: c[1], d: c[2] })),
jSub: done.length + ' of ' + P.length + ' days \u00b7 ' + (allDone ? 'chapter complete!' : 'next: ' + LESSONS[nextIdx].tag),
hasLife: correct && lastStep, lifeTag: L ? ((LIFE[s.goal] || [])[s.cur] ? GOAL_ASK.c.find(g => g[2] === s.goal)[0] : L.tag) : '', lifeText: L ? ((LIFE[s.goal] || [])[s.cur] || L.life) : '', covered: !!s.covered, isLast: !!cur && s.cur === P.length - 1,
streakUp: correct && !!s.streakUp, streakN: this.liveStreak(), hasStreak: ((s.streak || {}).n || 0) > 0, streakToday: (s.streak || {}).last === this.today(),
streakCls: (s.streak || {}).last === this.today() ? '#F97316' : '#8a6a4a',
panelCls: selOpt && !correct ? 'flash' : '', daadiCls: selOpt ? (correct ? 'hop' : (odd ? 'shakeA' : 'shakeB')) : '',
oWelcome: s.pose === 'welcome' ? 1 : 0, oGesture: s.pose === 'gesture' ? 1 : 0, oKnowing: s.pose === 'knowing' ? 1 : 0,
hasFeedback: !!A, fbTitle: correct ? 'Correct! +1 star' : 'Not quite, try again', fbText: '', fbRing: correct ? '#22A355' : '#E5484D', fbBg: correct ? '#0f3b24' : '#4a1416', fbInk: correct ? '#7EE2A8' : '#FCA5A5',
showMoves: correct && lastStep && !!cur && !s.completedBefore, canRestore: correct && lastStep, canNext: correct && !lastStep,
nextStep: () => { this.sound('pop'); this.buzz(8); this.setState(load(this.state.cur, this.state.step + 1)); },
hasSteps: !!cur && stepsOf(s.cur) > 1, segs: cur ? Array.from({ length: stepsOf(s.cur) }, (_, i) => ({ bg: i < s.step || (i === s.step && correct) ? '#22A355' : i === s.step ? '#F59E0B' : '#2a170c' })) : [], stepText: cur ? 'Step ' + (s.step + 1) + ' of ' + stepsOf(s.cur) : '',
fixPct: cur ? Math.round(((s.step + (correct ? 1 : 0)) / stepsOf(s.cur)) * 100) : 0, fixArea: cur && SPOTS[cur.n] ? SPOTS[cur.n][0] : '', fixPos: cur && BOX[cur.n] ? (() => { const b = BOX[cur.n], cx = (b[0] + b[2]) / 2 / 100, cy = (b[1] + b[3]) / 2 / 100, W = 330, H = 184; return Math.round(Math.min(0, Math.max(118 - W, 59 - cx * W))) + 'px ' + Math.round(Math.min(0, Math.max(62 - H, 31 - cy * H))) + 'px'; })() : '0 0',
looks: s.holding ? [] : done.concat(s.pick && !done.includes(s.pick.name) ? [s.pick.name] : []).filter(nm => LOOKS[nm] && s.fresh !== nm).sort((a, b) => (a === 'Upgrade seating') - (b === 'Upgrade seating')).map(nm => { const ix = s.pick && s.pick.name === nm ? s.pick.idx : s.decor[nm]; const o = ix == null ? null : LOOKS[nm][ix]; return o && o.src ? { src: o.src, l: o.at[0], t: o.at[1], w: o.at[2], h: o.at[3] } : null; }).filter(Boolean),
loanPct: Math.min(100, m.cash / LOAN * 100).toFixed(1), loanText: inr(m.cash) + ' of ' + inr(LOAN),
...(() => { const sc = s.scene, ln = sc ? sc.lines[sc.i] : null; if (!ln) return { sceneOpen: false }; const who = ln.w ? CAST[ln.w] : null;
return { sceneOpen: true, scKey: sc.id + '-' + sc.i, scNote: ln.note === 'loan', scLedger: ln.note === 'ledger', scAsk: !!ln.c, scSay: !!ln.w, scDaadi: ln.w === 'daadi' || !!ln.goal, scYou: ln.w === 'you' || (!!ln.c && !ln.goal), scOther: !!who && ln.w !== 'daadi' && ln.w !== 'you', scFace: who ? who[1] : '', scName: who ? who[0] : ln.goal ? 'Daadi' : 'You', scText: ln.t || ln.ask || '', scPhoto: ln.photo || '', scG: ln.pose === 'gesture' ? 1 : 0, scK: ln.pose === 'knowing' ? 1 : 0, scW: ln.pose === 'gesture' || ln.pose === 'knowing' ? 0 : 1,
scNext: () => this.advance(), scOpts: (ln.c || []).map(o => ({ t: o[0], go: () => { if (o[2]) { this.setState({ goal: o[2] }); this.persist({ goal: o[2] }); } this.advance(o[1]); } })) }; })(), showClose: false, restoreText: cur && SPOTS[cur.n] ? 'Restore the ' + SPOTS[cur.n][0].toLowerCase() + (s.completed.includes(cur.n) ? '' : '  ·  ★ 1') : 'Continue',
muted: s.muted, soundOn: !s.muted, muteLabel: s.muted ? 'Turn sound on' : 'Turn sound off',
toggleMute: () => this.setState({ muted: !this.state.muted }),
openNext: e => { if (e && e.preventDefault) e.preventDefault(); if (allDone && !s.cur) { this.sound('pop'); this.setState({ ending: true, say: null }); return; } openIdx(nextIdx); },
closePuzzle: () => { this.sound('pop'); this.setState({ cur: null, selected: null, ans: null }); },
restore: () => {
const st = this.state, pz = P[st.cur], nm = pz.n, isNew = !st.completed.includes(nm);
const completed = isNew ? st.completed.concat([nm]) : st.completed;
this.sound('whoosh');
const mStar = isNew ? { ...st.metrics, stars: Math.max(0, st.metrics.stars - 1) } : st.metrics;
this.setState({ cur: null, selected: null, ans: null, cam: nm, metrics: mStar, disp: { ...st.disp, stars: mStar.stars }, fly: isNew ? (st.fly || 0) + 1 : st.fly });
if (isNew) { this.persist({ metrics: mStar }); this.later(() => { this.sound('coin'); this.buzz(12); }, 650); }
this.later(() => {
this.sound('reveal'); this.buzz([30, 40, 60]);
this.setState({ completed, fresh: nm, n: this.state.n + 1, conf: this.state.conf + 1 });
this.persist({ completed });
if (isNew) count((st.cur + 3) + '-day-' + (st.cur + 1) + '-done');
this.later(() => {
if (nm === 'Add delivery counter') { this.setState({ fresh: null }); this.startShift(); return; }
this.setState({ fresh: null, pick: { name: nm, idx: this.state.decor[nm] || 0 } });
}, 1900);
}, 1150);
},
closeSay: () => { this.sound('tap'); this.setState({ say: null }); },
openBooks: () => { this.sound('pop'); this.setState({ panel: 'books', say: null }); },
closeBooks: () => { this.sound('pop'); this.setState({ panel: null }); },
openJournal: () => { this.sound('pop'); this.setState({ panel: 'journal', say: null, confirmReset: false }); },
closeJournal: () => { this.sound('pop'); this.setState({ panel: null, node: null }); }, closeNode: () => this.setState({ node: null }),
applyStyle: () => {
const st = this.state, nm = st.pick.name, decor = { ...st.decor, [nm]: st.pick.idx };
const allNow = st.completed.length >= P.length;
this.sound('coin'); this.buzz(20);
const idx = P.findIndex(p => p.n === nm), key = 'a' + idx, first = !st.told.includes(key);
const told = first ? st.told.concat([key]) : st.told;
const react = REACT[idx] ? { w: 'daadi', t: REACT[idx][st.pick.idx], pose: 'knowing' } : null;
const end = st.metrics.cash >= LOAN ? 'We have ' + inr(st.metrics.cash) + ' in the bank. The ₹75,000 loan is covered! Dada ji would be so proud of you, beta.' : 'Beta, you did it! The café is full of customers again. I knew you could run a business!';
this.setState({ decor, told, pick: null, cam: null, n: st.n + 1, say: react && !(allNow && idx === 9) ? null : { text: allNow && idx === 9 ? end : 'Wah! ' + (DATA.D[nm] ? DATA.D[nm][st.pick.idx][0] : 'Lovely') + '. Customers will love it.', pose: 'knowing' } });
if (react) this.play([react].concat(first && idx === 0 ? [GOAL_ASK] : [], first ? HOOK[idx] || [] : []), first && allNow ? () => { this.sound('reveal'); this.setState({ ending: true, conf: this.state.conf + 1 }); } : null);
this.persist({ told });
this.persist({ decor });
},
demoAll: () => {
const st = this.state; let mm = { ...st.metrics }; const completed = st.completed.slice();
P.forEach(pz => { if (completed.includes(pz.n)) return; const dl = pz.r; mm = { cash: Math.max(0, mm.cash + (dl.cash || 0)), inventory: Math.max(0, mm.inventory + (dl.inventory || 0)), receivables: Math.max(0, mm.receivables + (dl.receivables || 0)), payables: Math.max(0, mm.payables + (dl.payables || 0)), profit: mm.profit + (dl.profit || 0), stars: mm.stars }; completed.push(pz.n); });
this.sound('reveal'); this.buzz([30, 40, 60]);
const streak = { n: Math.max(7, (st.streak || {}).n || 0), last: this.today() }; this.setState({ streak, metrics: mm, completed, panel: null, n: st.n + 1, conf: st.conf + 1, say: { text: 'Demo mode: the whole café is restored! Open Days and tap Style on any area to try its three looks.', pose: 'knowing' } });
this.persist({ metrics: mm, completed, streak }); this.countTo(mm);
},
resetTap: () => {
if (!this.state.confirmReset) { this.sound('tap'); this.setState({ confirmReset: true }); return; }
this.fullReset('A fresh start, beta. The café needs us again!');
},
holdOn: () => { this.sound('tap'); this.setState({ holding: true }); },
holdOff: () => { if (this.state.holding) this.setState({ holding: false }); }
};
}
}


const camel = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const parseStyle = (s) => { const o = {}; let depth = 0, cur = "", parts = []; for (const ch of s) { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === ";" && depth === 0) { parts.push(cur); cur = ""; } else cur += ch; } parts.push(cur); for (const p of parts) { const i = p.indexOf(":"); if (i < 0) continue; const k = p.slice(0, i).trim(), val = p.slice(i + 1).trim(); if (!k) continue; o[k.startsWith("--") ? k : camel(k)] = val; } return o; };
const ATTR = { class: "className", for: "htmlFor", autocomplete: "autoComplete", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength" };
function h(type, props, ...children) {
  const p = {};
  if (props) for (const k in props) { let v = props[k]; if (v === undefined) continue; let key = ATTR[k] || (k.startsWith("aria-") || k.startsWith("data-") || k.startsWith("--") ? k : camel(k));
    if (key === "style" && typeof v === "string") { v = parseStyle(v); if (type === "path" && v.d) { const m = /path\(['"](.*)['"]\)/.exec(v.d); if (m) p.d = m[1]; delete v.d; } }
    if (key === "onInput" && type === "input") key = "onChange";
    p[key] = v; }
  return React.createElement(type, p, ...children.map((c, i) => Array.isArray(c) ? c.map((x, j) => React.isValidElement(x) && x.key == null ? React.cloneElement(x, { key: j }) : x) : c));
}
const html = htm.bind(h);

function view(v) {
  return html`<div style="width: 844px; height: 390px; position: relative; overflow: hidden; background: #120a06; font-family: Mukta, system-ui, sans-serif; color: #FDECC8">

<div class="cam" style="position: absolute; left: 0; top: 0; width: 844px; height: 471px; transform-origin: 0 0; transform: translate(${v.camX}px, ${v.camY}px) scale(${v.camS})">
<div class="drift" style="position: absolute; inset: 0; transform-origin: 50% 50%">
<img src="/redesign/cafe_broken.jpg" alt="Sharma Café" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none" />
${v.showLayers ? html`
${(v.layers || []).map((a) => html`
<div class="${a.cls}" style="position: absolute; inset: 0; --cx: ${a.cx}; --cy: ${a.cy}; pointer-events: none"><img src="${a.src}" alt="" style="position: absolute; left: ${a.l}%; top: ${a.t}%; width: ${a.w}%; height: ${a.h}%; display: block" /></div>
`)}
` : null}

${(v.people || []).map((pp) => html`<img class="${pp.cls}" src="${pp.src}" alt="" style="position: absolute; left: ${pp.l}%; top: ${pp.t}%; width: ${pp.w}%; height: ${pp.h}%; animation-delay: ${pp.d}s; pointer-events: none" />`)}
${(v.looks || []).map((lk) => html`<img class="fadeIn" key="${lk.src}" src="${lk.src}" alt="" style="position: absolute; left: ${lk.l}%; top: ${lk.t}%; width: ${lk.w}%; height: ${lk.h}%; pointer-events: none" />`)}
<div class="beam" aria-hidden="true" style="position: absolute; inset: 0; clip-path: polygon(30.5% 21%, 40% 19%, 63% 88%, 43% 94%); background: linear-gradient(160deg, rgba(255,236,180,0.3), rgba(255,236,180,0)); mix-blend-mode: screen; pointer-events: none"></div>
${(v.motes || []).map((m) => html`<span class="mote" aria-hidden="true" style="position: absolute; left: ${m.x}%; top: ${m.y}%; width: ${m.s}px; height: ${m.s}px; border-radius: 999px; background: #FFF4D0; box-shadow: 0 0 5px 2px rgba(255,236,170,0.7); animation-delay: ${m.d}s; opacity: 0; pointer-events: none"></span>`)}
${(v.steams || []).map((s) => html`<div aria-hidden="true" style="position: absolute; left: ${s.x}%; top: ${s.y}%; width: 14px; height: 28px; margin: -28px 0 0 -7px; pointer-events: none; opacity: 0.85"><svg class="steam" width="14" height="28" viewBox="0 0 16 30" style="position: absolute; left: 0; top: 0; animation-delay: ${s.d}s; opacity: 0"><path d="M8 30 C2 24 14 18 8 12 C3 7 11 4 8 0" stroke="rgba(255,255,255,0.9)" stroke-width="2.4" fill="none" stroke-linecap="round"></path></svg><svg class="steam" width="14" height="28" viewBox="0 0 16 30" style="position: absolute; left: 3px; top: 0; animation-delay: ${s.d2}s; opacity: 0"><path d="M8 30 C13 24 3 18 8 12 C12 7 5 4 8 0" stroke="rgba(255,255,255,0.75)" stroke-width="2" fill="none" stroke-linecap="round"></path></svg></div>`)}

${v.dEvening ? html`<div class="fadeIn" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(ellipse at 45% 40%, rgba(255,170,80,0.10), rgba(40,10,30,0.42)); mix-blend-mode: multiply; pointer-events: none"></div><span class="glowPulse" aria-hidden="true" style="position: absolute; left: 41.3%; top: 21%; width: 90px; height: 90px; margin: -45px 0 0 -45px; border-radius: 999px; background: radial-gradient(closest-side, rgba(255,200,110,0.75), rgba(255,200,110,0)); pointer-events: none"></span>` : null}





${v.dLights ? html`${(v.bulbs || []).map((b) => html`<span class="twinkle" aria-hidden="true" style="position: absolute; left: ${b.x}%; top: ${b.y}%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 999px; background: radial-gradient(closest-side, rgba(255,246,200,1), rgba(255,200,90,0.6) 45%, rgba(255,200,90,0)); animation-delay: ${b.d}s; pointer-events: none"></span>`)}` : null}

${v.dClock ? html`<svg aria-hidden="true" viewBox="0 0 100 100" style="position: absolute; left: 63%; top: 19.2%; width: 38px; height: 38px; margin: -19px 0 0 -19px; pointer-events: none"><circle cx="50" cy="50" r="31" fill="${v.clockFace}"></circle><g class="hand-m"><line x1="50" y1="50" x2="50" y2="24" stroke="#2a1b12" stroke-width="5" stroke-linecap="round"></line></g><g style="transform: rotate(140deg); transform-box: view-box; transform-origin: 50% 50%"><line x1="50" y1="50" x2="50" y2="32" stroke="#2a1b12" stroke-width="6" stroke-linecap="round"></line></g><g class="hand-s"><line x1="50" y1="58" x2="50" y2="20" stroke="#C0392B" stroke-width="2.5" stroke-linecap="round"></line></g><circle cx="50" cy="50" r="4" fill="#2a1b12"></circle></svg>` : null}

${v.dToran ? html`<svg class="sway" aria-hidden="true" viewBox="0 0 200 40" style="position: absolute; left: 75%; top: 12.5%; width: 22%; pointer-events: none; overflow: visible"><path d="M0 4 Q100 22 200 4" stroke="#7a4a1c" stroke-width="2" fill="none"></path>${(v.toran || []).map((t) => html`<circle cx="${t.x}" cy="${t.y}" r="5.5" fill="${t.c}" stroke="#c2410c" stroke-width="0.8"></circle>`)}${(v.toranLeaves || []).map((t) => html`<path d="${t.d}" fill="#3f8f3a"></path>`)}</svg>` : null}

${v.dBunting ? html`<svg class="sway" aria-hidden="true" viewBox="0 0 400 40" style="position: absolute; left: 3%; top: 4%; width: 64%; pointer-events: none; overflow: visible"><path d="M0 4 Q200 26 400 4" stroke="#5c3a22" stroke-width="1.5" fill="none"></path>${(v.flags || []).map((f) => html`<path d="${f.d}" fill="${f.c}" opacity="0.92"></path>`)}</svg>` : null}

${v.dDiyas ? html`${(v.diyas || []).map((d) => html`<svg aria-hidden="true" viewBox="0 0 30 30" style="position: absolute; left: ${d.x}%; top: ${d.y}%; width: 22px; height: 22px; margin: -18px 0 0 -11px; pointer-events: none; overflow: visible"><circle cx="15" cy="10" r="12" fill="rgba(255,190,90,0.35)"></circle><path class="flick" d="M15 3 C19 9 18 14 15 16 C12 14 11 9 15 3z" fill="#FFB020"></path><path d="M15 8 C16.5 11 16 13.5 15 14.5 C14 13.5 13.5 11 15 8z" fill="#FFF3B0"></path><path d="M4 17 Q15 28 26 17z" fill="#B5542C"></path></svg>`)}` : null}



${v.dBirds ? html`${(v.birds || []).map((b) => html`<div class="fly" aria-hidden="true" style="position: absolute; left: ${b.x}%; top: ${b.y}%; animation-delay: ${b.d}s; opacity: 0; pointer-events: none"><svg class="wing" viewBox="0 0 20 8" style="width: 14px; height: 6px; display: block"><path d="M0 6 Q5 0 10 5 Q15 0 20 6" stroke="#3a2a20" stroke-width="1.8" fill="none"></path></svg></div>`)}` : null}

${(v.sheens || []).map((sh) => html`<div class="sheen" aria-hidden="true" style="position: absolute; inset: 0; clip-path: ${sh.poly}; background: linear-gradient(105deg, rgba(255,255,255,0) 38%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0) 62%); background-size: 45% 100%; background-repeat: no-repeat; mix-blend-mode: screen; pointer-events: none"></div>`)}
${(v.parts || []).map((q) => html`<div class="${q.cls}" aria-hidden="true" style="position: absolute; left: ${q.x}%; top: ${q.y}%; width: ${q.w}px; height: ${q.h}px; margin-left: ${q.mx}px; margin-top: ${q.my}px; animation-delay: ${q.d}s; animation-duration: ${q.dur}s; opacity: 0; pointer-events: none">
${q.isStar ? html`<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; display: block; overflow: visible; filter: drop-shadow(0 0 5px ${q.c})"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" style="fill: ${q.c}"></path></svg>` : null}
${q.isDot ? html`<div style="width: 100%; height: 100%; border-radius: 999px; background: radial-gradient(closest-side, ${q.c}, rgba(255,255,255,0))"></div>` : null}
${q.isPetal ? html`<div style="width: 100%; height: 100%; border-radius: 60% 0 60% 0; background: ${q.c}; box-shadow: 0 0 4px rgba(0,0,0,0.25)"></div>` : null}
${q.isNote ? html`<svg viewBox="0 0 24 24" style="width: 100%; height: 100%; display: block; filter: drop-shadow(0 0 4px rgba(255,255,255,0.6))"><path d="M9 18a3 3 0 1 1-2-2.8V4l11-2v12a3 3 0 1 1-2-2.8V5.4L9 6.7z" style="fill: ${q.c}"></path></svg>` : null}
${q.isBubble ? html`<div style="width: 100%; height: 100%; border-radius: 999px; border: 2px solid ${q.c}; box-sizing: border-box; background: rgba(255,255,255,0.15)"></div>` : null}
${q.isWisp ? html`<svg viewBox="0 0 16 30" style="width: 100%; height: 100%; display: block"><path d="M8 30 C2 24 14 18 8 12 C3 7 11 4 8 0" style="stroke: ${q.c}" stroke-width="2.6" fill="none" stroke-linecap="round"></path></svg>` : null}
${q.isFly ? html`<svg class="flap" viewBox="0 0 20 14" style="width: 100%; height: 100%; display: block"><path d="M10 7 C6 0 0 1 2 7 C0 13 6 13 10 7z M10 7 C14 0 20 1 18 7 C20 13 14 13 10 7z" style="fill: ${q.c}"></path></svg>` : null}
${q.isRect ? html`<div style="width: 100%; height: 100%; border-radius: 2px; background: ${q.c}"></div>` : null}
</div>`)}
${v.burstA ? html`<div aria-hidden="true" style="position: absolute; left: ${v.burstX}%; top: ${v.burstY}%; width: 0; height: 0; pointer-events: none">${(v.puffs || []).map((p) => html`<span class="puff" style="position: absolute; left: -18px; top: -18px; width: 36px; height: 36px; border-radius: 999px; background: rgba(214,196,170,0.85); --dx: ${p.dx}px; --dy: ${p.dy}px; opacity: 0"></span>`)}${(v.sparks || []).map((p) => html`<svg class="spark" width="18" height="18" viewBox="0 0 24 24" style="position: absolute; left: -9px; top: -9px; --dx: ${p.dx}px; --dy: ${p.dy}px; animation-delay: ${p.d}s; opacity: 0"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${p.c}"></path></svg>`)}</div>` : null}
${v.burstB ? html`<div aria-hidden="true" style="position: absolute; left: ${v.burstX}%; top: ${v.burstY}%; width: 0; height: 0; pointer-events: none">${(v.puffs || []).map((p) => html`<span class="puff" style="position: absolute; left: -18px; top: -18px; width: 36px; height: 36px; border-radius: 999px; background: rgba(214,196,170,0.85); --dx: ${p.dx}px; --dy: ${p.dy}px; opacity: 0"></span>`)}${(v.sparks || []).map((p) => html`<svg class="spark" width="18" height="18" viewBox="0 0 24 24" style="position: absolute; left: -9px; top: -9px; --dx: ${p.dx}px; --dy: ${p.dy}px; animation-delay: ${p.d}s; opacity: 0"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${p.c}"></path></svg>`)}</div>` : null}

${v.showSpot ? html`<div style="position: absolute; left: ${v.spotX}%; top: ${v.spotY}%; width: 0; height: 0"><span class="ring" aria-hidden="true" style="position: absolute; left: -21px; top: -21px; width: 42px; height: 42px; border-radius: 999px; border: 3px solid #FDE68A; box-sizing: border-box"></span><button class="press bounce" onClick=${v.openNext} aria-label="Repair ${v.spotLabel}" style="position: absolute; left: -21px; top: -21px; width: 42px; height: 42px; border-radius: 999px; border: 3px solid #FDE68A; background: #F59E0B; box-shadow: 0 0 20px rgba(245,158,11,0.75); display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; color: #4a2c18"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"></path></svg></button><span style="position: absolute; left: 0; bottom: 26px; transform: translateX(-50%); white-space: nowrap; background: rgba(42,23,12,0.92); border: 2px solid #FDE68A; color: #FDE68A; border-radius: 10px; padding: 2px 8px; font-size: 12px; font-weight: 800">${v.spotLabel}</span></div>` : null}
</div>
</div>

${v.showHud ? html`
<div class="fadeIn" style="position: absolute; left: 10px; top: 10px; background: rgba(42,23,12,0.9); border: 2px solid #8a5a32; border-radius: 14px; padding: 6px 12px; display: flex; flex-direction: column; gap: 4px; min-width: 170px">
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; line-height: 1">Sharma Café <span style="font-family: Mukta, sans-serif; font-size: 12px; font-weight: 800; color: #E9C98F">· Day ${v.day}/${v.dayCount}</span></span>
<div style="display: flex; align-items: center; gap: 8px"><div style="flex: 1; height: 7px; border-radius: 999px; background: #4A2F21; overflow: hidden"><div style="width: ${v.progressPct}%; height: 100%; background: #7EE2A8; transition: width .8s"></div></div><span style="font-size: 12px; font-weight: 800">${v.doneCount}/${v.dayCount}</span></div>
<div style="display: flex; justify-content: space-between; gap: 10px; font-size: 12px; font-weight: 700; line-height: 1.1; margin-top: 1px"><span style="color: #FDBA74">Loan</span><span>${v.loanText}</span></div><div style="height: 7px; border-radius: 999px; background: #4A2F21; overflow: hidden; margin-top: -1px"><div style="width: ${v.loanPct}%; height: 100%; background: #F59E0B; transition: width .8s"></div></div>
</div>
<div class="fadeIn" style="position: absolute; right: 10px; top: 10px; display: flex; gap: 6px; align-items: center">
<div aria-label="${v.streakN} day streak" style="display: flex; align-items: center; gap: 3px; background: rgba(42,23,12,0.9); border: 2px solid ${v.streakCls}; border-radius: 999px; padding: 3px 11px 3px 5px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; color: #FDBA74"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" style="fill: ${v.streakCls}"></path><path d="M12 13c1 1.5 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1-2.5 2-4z" fill="#FDE68A"></path></svg>${v.streakN}</div><div class="${v.starCls}" aria-label="${v.stars} stars" style="display: flex; align-items: center; gap: 5px; background: rgba(42,23,12,0.9); border: 2px solid #F5B90A; border-radius: 999px; padding: 3px 12px 3px 5px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#FFC531" stroke="#FFF1DC" stroke-width="1.2"></path></svg>${v.stars}</div>
<div aria-label="Cash in bank ${v.cashText}" style="background: rgba(42,23,12,0.9); border: 2px solid #2c6b4a; border-radius: 999px; padding: 5px 12px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; color: #7EE2A8">${v.cashText}</div>
<button onClick=${v.toggleMute} aria-label="${v.muteLabel}" style="width: 40px; height: 40px; border: 2px solid #8a5a32; border-radius: 999px; background: rgba(42,23,12,0.9); color: #FDECC8; display: flex; align-items: center; justify-content: center; cursor: pointer">
${v.muted ? html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"></path><path d="M17 9l4 6M21 9l-4 6"></path></svg>` : null}
${v.soundOn ? html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"></path><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"></path></svg>` : null}
</button>
</div>
<button class="press fadeIn" onPointerDown=${v.holdOn} onPointerUp=${v.holdOff} onPointerLeave=${v.holdOff} aria-label="Hold to see the café before" style="position: absolute; right: 10px; top: 58px; width: 40px; height: 40px; border: 2px solid #8a5a32; border-radius: 999px; background: rgba(42,23,12,0.9); color: #FDECC8; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
<div class="fadeIn" style="position: absolute; left: 10px; top: 92px; display: flex; flex-direction: column; gap: 8px">
<button class="press" onClick=${v.openBooks} style="width: 58px; height: 58px; border-radius: 16px; background: #7A4A2E; border: 3px solid #FDECC8; box-shadow: 0 4px 0 #4A2A18; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; cursor: pointer; padding: 0; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 13px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M8 8h8M8 12h8M8 16h5"></path></svg>Books</button>
<button class="press" onClick=${v.openJournal} style="position: relative; width: 58px; height: 58px; border-radius: 16px; background: #2563EB; border: 3px solid #FDECC8; box-shadow: 0 4px 0 #1E40AF; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; cursor: pointer; padding: 0; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 13px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"></path></svg>Journey${v.hasLeft ? html`<span style="position: absolute; right: -6px; top: -6px; min-width: 20px; height: 20px; border-radius: 999px; background: #E5484D; border: 2px solid #FFFFFF; font-family: Mukta, sans-serif; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center">${v.left}</span>` : null}</button>

</div>
<button class="press playPulse fadeIn" onClick=${v.openNext} style="position: absolute; right: 12px; bottom: 12px; width: 150px; height: 70px; padding: 0; cursor: pointer; border-radius: 22px; background: #15803D; border: 3px solid #FDECC8; box-shadow: 0 6px 0 #0F5A2B; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #FFFFFF; text-decoration: none">
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 26px; line-height: 1">${v.playText}</span><span style="font-size: 12px; font-weight: 800; max-width: 136px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${v.playSub}</span>
</button>
` : null}

${v.flyA ? html`<svg class="starFly" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" style="position: absolute; left: 50%; top: 50%; margin: -17px 0 0 -17px; z-index: 65; pointer-events: none; filter: drop-shadow(0 0 8px #FFC531)"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#FFC531" stroke="#FFF1DC" stroke-width="1.2"></path></svg>` : null}
${v.flyB ? html`<svg class="starFly" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" style="position: absolute; left: 50%; top: 50%; margin: -17px 0 0 -17px; z-index: 65; pointer-events: none; filter: drop-shadow(0 0 8px #FFC531)"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#FFC531" stroke="#FFF1DC" stroke-width="1.2"></path></svg>` : null}
${v.povOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; z-index: 70; overflow: hidden; background: #2a170c">
<div aria-hidden="true" style="position: absolute; inset: -10px; background-image: url(/redesign/cafe_restored.jpg); background-size: 230% auto; background-position: 8% 62%; filter: blur(2.5px) brightness(0.85)"></div>
<div class="drift" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 30%, rgba(255,220,160,0.18), rgba(0,0,0,0.35))"></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: linear-gradient(#8B5A2B, #5c3a1c); border-top: 8px solid #B07A44; box-shadow: 0 -6px 18px rgba(0,0,0,0.45); z-index: 2"></div>
${v.povA ? html`<img class="custIn" src="${v.povCust}" alt="A customer at your counter" style="position: absolute; left: 50%; bottom: 70px; height: 260px; margin-left: -90px" /><div class="serve" style="position: absolute; left: 50%; bottom: -20px; width: 260px; height: 150px; margin-left: -130px"><svg viewBox="0 0 260 150" style="width: 100%; height: 100%; display: block; overflow: visible" aria-hidden="true"><path d="M20 150 L70 70 Q80 58 94 62 L112 70 L80 150z" fill="#F8F4EC" stroke="#d8cfc0" stroke-width="2"></path><path d="M240 150 L190 70 Q180 58 166 62 L148 70 L180 150z" fill="#F8F4EC" stroke="#d8cfc0" stroke-width="2"></path><path d="M60 92 L100 92 L96 104 L64 104z" fill="#4A2C18"></path><path d="M200 92 L160 92 L164 104 L196 104z" fill="#4A2C18"></path><ellipse cx="102" cy="64" rx="17" ry="13" fill="#D9996C"></ellipse><ellipse cx="158" cy="64" rx="17" ry="13" fill="#D9996C"></ellipse><g class="cupGo"><ellipse cx="130" cy="58" rx="40" ry="9" fill="#FFFFFF" stroke="#c9bba5" stroke-width="2"></ellipse><path d="M106 22 L154 22 L148 56 Q130 62 112 56z" fill="#FFFFFF" stroke="#c9bba5" stroke-width="2"></path><ellipse cx="130" cy="22" rx="24" ry="6" fill="#8B5A2B"></ellipse><path d="M122 21 Q130 17 138 21 Q130 25 122 21z" fill="#F3E2C7"></path><path d="M154 30 Q168 32 160 46 L150 46" stroke="#c9bba5" stroke-width="4" fill="none"></path></g></svg></div><span class="coinUp" style="position: absolute; left: 50%; bottom: 150px; margin-left: 30px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 26px; color: #4ADE80; text-shadow: 0 2px 0 #0f3b24, 0 0 10px rgba(0,0,0,0.6)">+₹80</span><div class="ticket" style="position: absolute; left: 0; top: 64px; background: #FFF8EA; color: #3a2214; border-radius: 0 12px 12px 0; padding: 8px 14px 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.4); border-left: 6px solid #F59E0B; font-weight: 800; font-size: 14px">${v.povOrder}<span style="display: block; font-size: 12px; color: #15803D">Sold ₹110 · cost ₹30 · earns ₹80</span></div>` : null}${v.povB ? html`<img class="custIn" src="${v.povCust}" alt="A customer at your counter" style="position: absolute; left: 50%; bottom: 70px; height: 260px; margin-left: -90px" /><div class="serve" style="position: absolute; left: 50%; bottom: -20px; width: 260px; height: 150px; margin-left: -130px"><svg viewBox="0 0 260 150" style="width: 100%; height: 100%; display: block; overflow: visible" aria-hidden="true"><path d="M20 150 L70 70 Q80 58 94 62 L112 70 L80 150z" fill="#F8F4EC" stroke="#d8cfc0" stroke-width="2"></path><path d="M240 150 L190 70 Q180 58 166 62 L148 70 L180 150z" fill="#F8F4EC" stroke="#d8cfc0" stroke-width="2"></path><path d="M60 92 L100 92 L96 104 L64 104z" fill="#4A2C18"></path><path d="M200 92 L160 92 L164 104 L196 104z" fill="#4A2C18"></path><ellipse cx="102" cy="64" rx="17" ry="13" fill="#D9996C"></ellipse><ellipse cx="158" cy="64" rx="17" ry="13" fill="#D9996C"></ellipse><g class="cupGo"><ellipse cx="130" cy="58" rx="40" ry="9" fill="#FFFFFF" stroke="#c9bba5" stroke-width="2"></ellipse><path d="M106 22 L154 22 L148 56 Q130 62 112 56z" fill="#FFFFFF" stroke="#c9bba5" stroke-width="2"></path><ellipse cx="130" cy="22" rx="24" ry="6" fill="#8B5A2B"></ellipse><path d="M122 21 Q130 17 138 21 Q130 25 122 21z" fill="#F3E2C7"></path><path d="M154 30 Q168 32 160 46 L150 46" stroke="#c9bba5" stroke-width="4" fill="none"></path></g></svg></div><span class="coinUp" style="position: absolute; left: 50%; bottom: 150px; margin-left: 30px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 26px; color: #4ADE80; text-shadow: 0 2px 0 #0f3b24, 0 0 10px rgba(0,0,0,0.6)">+₹80</span><div class="ticket" style="position: absolute; left: 0; top: 64px; background: #FFF8EA; color: #3a2214; border-radius: 0 12px 12px 0; padding: 8px 14px 8px 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.4); border-left: 6px solid #F59E0B; font-weight: 800; font-size: 14px">${v.povOrder}<span style="display: block; font-size: 12px; color: #15803D">Sold ₹110 · cost ₹30 · earns ₹80</span></div>` : null}
${v.povBanner ? html`<div class="banner" style="position: absolute; left: 50%; top: 42%; z-index: 9; background: #15803D; border: 4px solid #FDE68A; border-radius: 20px; padding: 10px 26px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 34px; color: #FFFFFF; box-shadow: 0 8px 30px rgba(0,0,0,0.5); white-space: nowrap">BREAK-EVEN! 20 cups</div>` : null}
<div style="position: absolute; left: 12px; top: 10px; z-index: 5; background: rgba(42,23,12,0.9); border: 2px solid #FDE68A; border-radius: 999px; padding: 4px 14px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; color: #FDE68A">Day 9 · Your shift at the order counter</div>
<div style="position: absolute; right: 12px; top: 10px; width: 230px; z-index: 5; background: #17202b; border: 4px solid #3b4b5e; border-radius: 16px; padding: 10px 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.5); color: #E5EDF5">
<span style="display: block; font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #93A4B8">TODAY'S TILL</span>
<span style="display: block; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 30px; line-height: 1.1">${v.povK} <span style="font-size: 15px">cups sold</span></span>
<div style="position: relative; height: 16px; border-radius: 999px; background: #2b3746; margin: 8px 0 4px; overflow: visible"><div style="height: 100%; width: ${v.povPct}%; border-radius: 999px; background: ${v.povBar}; transition: width .25s"></div><span style="position: absolute; left: 83.3%; top: -5px; bottom: -5px; width: 3px; background: #FDE68A"></span><span style="position: absolute; left: 83.3%; top: 19px; transform: translateX(-50%); font-size: 12px; font-weight: 800; color: #FDE68A; white-space: nowrap">20 = bills paid</span></div>
<span style="display: block; margin-top: 16px; font-size: 13px; font-weight: 800">Earned: ${v.povGross} <span style="color: #93A4B8">(₹80 × cups)</span></span>
${v.povBelow ? html`<span style="display: block; font-size: 13px; font-weight: 800; color: #FBBF24">Bills still to cover: ${v.povLeft}</span>` : null}
${v.povEven ? html`<span style="display: block; font-size: 14px; font-weight: 800; color: #4ADE80">Bills paid ✓ Profit: ${v.povProfit}</span>` : null}
</div>
<div style="position: absolute; left: 12px; bottom: 12px; right: 190px; z-index: 6; display: flex; align-items: center; gap: 10px; background: rgba(42,23,12,0.94); border: 3px solid #FDE68A; border-radius: 16px; padding: 7px 12px 7px 7px">
<img src="/redesign/daadi_face.jpg" alt="Daadi" style="width: 46px; height: 46px; border-radius: 999px; border: 2px solid #FDE68A; object-fit: cover; flex-shrink: 0" />
<span style="font-size: 14px; font-weight: 800; line-height: 1.35">${v.povSay}</span>
</div>
${v.povRun ? html`<button class="press" onClick=${v.skipShift} style="position: absolute; right: 12px; bottom: 16px; z-index: 6; border: 2px solid #FDECC8; border-radius: 14px; background: rgba(42,23,12,0.9); color: #FDECC8; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; padding: 10px 16px; min-height: 44px; cursor: pointer">Skip ›</button>` : null}
${v.povEnd ? html`<button class="press playPulse" onClick=${v.endShift} style="position: absolute; right: 12px; bottom: 12px; z-index: 6; border: 3px solid #FDECC8; border-radius: 16px; background: #22A355; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; padding: 12px 18px; min-height: 52px; box-shadow: 0 4px 0 #15803D; cursor: pointer">Style the counter ›</button>` : null}
</div>
` : null}
${v.landOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; z-index: 90; overflow: hidden; background: #140b06">
<img class="drift" src="/redesign/daadi_welcome_bg.jpg" alt="Daadi welcoming you to Sharma Café" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%" />
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(20,11,6,0.94) 0%, rgba(20,11,6,0.7) 42%, rgba(20,11,6,0.15) 62%, rgba(20,11,6,0.55) 100%)"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(0deg, rgba(20,11,6,0.85), rgba(20,11,6,0) 40%)"></div>
${(v.motes || []).map((m) => html`<span class="mote" aria-hidden="true" style="position: absolute; left: ${m.x}%; top: ${m.y}%; width: ${m.s}px; height: ${m.s}px; border-radius: 999px; background: #FFF4D0; box-shadow: 0 0 5px 2px rgba(255,236,170,0.7); animation-delay: ${m.d}s; opacity: 0; pointer-events: none"></span>`)}

<div style="position: absolute; left: 22px; top: 14px; display: flex; align-items: center; gap: 10px">
<span style="display: flex; align-items: center; gap: 8px; background: rgba(29,17,9,0.85); border: 1px solid rgba(200,121,85,0.5); border-radius: 14px; padding: 5px 12px"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; color: #F7F0E3">Exposure</span><span style="width: 4px; height: 4px; border-radius: 9px; background: #E7B965"></span><span style="font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #E7B965">SHARMA CAFÉ</span></span>
<button class="press" onClick=${v.toggleVoice} style="border: 1px solid rgba(200,121,85,0.6); border-radius: 12px; background: rgba(29,17,9,0.85); color: #FDE68A; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; padding: 6px 12px; min-height: 32px; cursor: pointer">${v.voiceText}</button>
</div>

<div style="position: absolute; left: 24px; top: 62px; width: 440px">
<span class="rise" style="display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 0; color: #E7B965">A MONEY GAME FOR 18–25s</span>
<h1 class="rise" style="margin: 6px 0 0; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 34px; line-height: 1.08; color: #F7F0E3; text-shadow: 0 3px 12px rgba(0,0,0,0.6)">Save Daadi’s café.<br /><span style="color: #FDE68A">Learn money for real.</span></h1>
<div style="display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap">
<span style="font-size: 12px; font-weight: 800; color: #FDECC8; background: rgba(200,121,85,0.28); border: 1px solid rgba(231,185,101,0.5); border-radius: 999px; padding: 3px 10px">5 days · 15 money puzzles</span>
<span style="font-size: 12px; font-weight: 800; color: #FDECC8; background: rgba(200,121,85,0.28); border: 1px solid rgba(231,185,101,0.5); border-radius: 999px; padding: 3px 10px">Real books: cash, profit, stock</span>
<span style="font-size: 12px; font-weight: 800; color: #FDECC8; background: rgba(200,121,85,0.28); border: 1px solid rgba(231,185,101,0.5); border-radius: 999px; padding: 3px 10px">5 minutes a day</span>
</div>
</div>

<div style="position: absolute; left: 24px; bottom: 16px; width: 450px; display: flex; gap: 12px; align-items: flex-start; background: linear-gradient(#F7F0E3, #ECE2D0); border: 4px solid #38251E; border-radius: 22px; padding: 10px 14px 10px 10px; box-shadow: 0 16px 40px rgba(0,0,0,0.7); color: #29231F">
<img class="breathe" src="/redesign/daadi_face.jpg" alt="Daadi" style="width: 64px; height: 64px; border-radius: 16px; border: 3px solid #C87955; object-fit: cover; flex-shrink: 0" />
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; color: #38251E">Daadi <span style="font-family: Mukta, sans-serif; font-size: 12px; font-weight: 800; color: #8a4f33">· Sharma Café owner</span></span>
<div style="min-height: 38px">${v.lineA ? html`<span class="rise" style="display: block; font-size: 14px; font-weight: 800; line-height: 1.35">${v.daadiLine}</span>` : null}${v.lineB ? html`<span class="rise" style="display: block; font-size: 14px; font-weight: 800; line-height: 1.35">${v.daadiLine}</span>` : null}</div>
<div style="display: flex; gap: 4px">${(v.dots || []).map((d) => html`<span style="height: 5px; width: ${d.w}px; border-radius: 9px; background: ${d.bg}; transition: width .3s"></span>`)}</div>
</div>
</div>

<div style="position: absolute; right: 22px; top: 0; bottom: 0; width: 296px; display: flex; align-items: center; pointer-events: none"><div class="modalIn" style="pointer-events: auto; width: 100%; box-sizing: border-box; background: linear-gradient(#FFF8EA, #F4E7CF); border: 4px solid #38251E; border-radius: 24px; padding: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.75); color: #29231F; display: flex; flex-direction: column; gap: 9px">

${v.isBack ? html`
<span style="font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #C87955">WELCOME BACK</span>
<div style="display: flex; align-items: center; gap: 10px"><span style="width: 44px; height: 44px; border-radius: 999px; background: #C87955; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; flex-shrink: 0">${v.userInitial}</span><span style="display: flex; flex-direction: column; min-width: 0"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; color: #38251E">${v.userName}</span><span style="font-size: 12px; font-weight: 800; color: #8a5a32; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${v.userSub}</span></span></div>
<button class="press playPulse" onClick=${v.continueIn} style="font-family: 'Baloo 2', sans-serif; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; border: 0; border-radius: 16px; background: #22A355; color: #FFFFFF; font-size: 19px; min-height: 56px; box-shadow: 0 5px 0 #15803D; flex-direction: column; gap: 0">Continue playing<span style="font-family: Mukta, sans-serif; font-size: 12px; font-weight: 800; opacity: 0.9">${v.backSub}</span></button>
${v.canSignOut ? html`<button onClick=${v.signOut} style="border: 0; background: transparent; color: #8a5a32; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; text-decoration: underline; cursor: pointer; padding: 6px; min-height: 32px">Not you? Sign out</button>` : null}
` : null}

${v.isGuestOnly ? html`
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 25px; color: #38251E; line-height: 1.1">Take over the café</span>
<span style="font-size: 16px; font-weight: 600; color: #6b4426; line-height: 1.35">Daadi owes ₹75,000. There’s ₹40,000 in the bank. Can you turn it around?</span>
<button class="press playPulse" onClick=${v.guestIn} style="font-family: 'Baloo 2', sans-serif; font-weight: 700; cursor: pointer; width: 100%; border: 0; border-radius: 16px; background: #15803D; color: #FFFFFF; font-size: 22px; min-height: 60px; box-shadow: 0 5px 0 #0F5A2B; margin: 4px 0">Start playing</button>
<span style="font-size: 13px; font-weight: 600; color: #6b4426; text-align: center">Free, no sign-up. Saved on this device.</span>
` : null}
${v.isNew ? html`
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; color: #38251E; line-height: 1.1">Take over the café</span>
<span style="font-size: 13px; font-weight: 800; color: #8a5a32; margin-top: -5px">Sign in to save your progress on any device.</span>
${v.notEmail ? html`
<button class="press" onClick=${v.googleIn} style="font-family: 'Baloo 2', sans-serif; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; border: 2px solid #38251E; border-radius: 14px; background: #FFFFFF; color: #29231F; font-size: 15px; min-height: 46px; box-shadow: 0 3px 0 #38251E"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="#2563EB" stroke-width="3"></circle><path d="M12 12h9" stroke="#2563EB" stroke-width="3"></path></svg>Continue with Google</button>
<button class="press" onClick=${v.openEmail} style="font-family: 'Baloo 2', sans-serif; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; border: 0; border-radius: 14px; background: #C87955; color: #FFFFFF; font-size: 15px; min-height: 46px; box-shadow: 0 3px 0 #8a4f33"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>Continue with email</button>
` : null}
${v.emailMode ? html`
<form onSubmit=${v.emailIn} style="display: flex; flex-direction: column; gap: 7px; margin: 0">
<label style="font-size: 12px; font-weight: 800; color: #38251E">Your email<input type="email" value="${v.email}" onInput=${v.onEmail} placeholder="you@college.edu" autocomplete="email" style="display: block; width: 100%; box-sizing: border-box; margin-top: 4px; border: 2px solid #38251E; border-radius: 12px; padding: 10px 12px; font-family: Mukta, sans-serif; font-size: 14px; font-weight: 700; background: #FFFFFF; color: #29231F" /></label>
${v.hasErr ? html`<span class="shakeA" style="font-size: 13px; font-weight: 800; color: #B91C1C">${v.authErr}</span>` : null}
<button class="press" type="submit" style="font-family: 'Baloo 2', sans-serif; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; border: 0; border-radius: 14px; background: #22A355; color: #FFFFFF; font-size: 15px; min-height: 46px; box-shadow: 0 3px 0 #15803D">Start playing</button>
<button type="button" onClick=${v.closeEmail} style="border: 0; background: transparent; color: #8a5a32; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; cursor: pointer; padding: 2px; min-height: 28px">‹ Other ways to sign in</button>
</form>
` : null}
${v.codeClosed ? html`<button onClick=${v.toggleCode} style="border: 0; background: transparent; color: #2563EB; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; cursor: pointer; padding: 2px; min-height: 28px; text-align: left">+ I have a college access code</button>` : null}
${v.codeOpen ? html`<label style="font-size: 12px; font-weight: 800; color: #38251E">College access code<input value="${v.code}" onInput=${v.onCode} placeholder="e.g. SRCC-2026" style="display: block; width: 100%; box-sizing: border-box; margin-top: 4px; border: 2px dashed #2563EB; border-radius: 12px; padding: 8px 12px; font-family: Mukta, sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; background: #FFFFFF; color: #29231F" /></label>` : null}
<div style="display: flex; align-items: center; gap: 8px; color: #8a5a32; font-size: 12px; font-weight: 800"><span style="flex: 1; height: 1px; background: rgba(56,37,30,0.25)"></span>or<span style="flex: 1; height: 1px; background: rgba(56,37,30,0.25)"></span></div>
<button onClick=${v.guestIn} style="border: 0; background: transparent; color: #38251E; font-family: Mukta, sans-serif; font-weight: 800; font-size: 14px; text-decoration: underline; cursor: pointer; padding: 4px; min-height: 34px">Play as a guest</button>
` : null}
</div></div>
</div>
` : null}
${v.confA ? html`<div aria-hidden="true" style="position: absolute; left: 50%; top: 20%; width: 0; height: 0; pointer-events: none; z-index: 80">${(v.confetti || []).map((p) => html`<span class="confetti" style="position: absolute; width: ${p.w}px; height: ${p.h}px; background: ${p.c}; border-radius: 2px; --dx: ${p.dx}px; --dy: ${p.dy}px; animation-delay: ${p.d}s; opacity: 0"></span>`)}</div>` : null}
${v.confB ? html`<div aria-hidden="true" style="position: absolute; left: 50%; top: 20%; width: 0; height: 0; pointer-events: none; z-index: 80">${(v.confetti || []).map((p) => html`<span class="confetti" style="position: absolute; width: ${p.w}px; height: ${p.h}px; background: ${p.c}; border-radius: 2px; --dx: ${p.dx}px; --dy: ${p.dy}px; animation-delay: ${p.d}s; opacity: 0"></span>`)}</div>` : null}

${v.twOn ? html`<div key="tw${v.twKey}" aria-hidden="true" style="position: absolute; left: 50%; top: 38%; width: 0; height: 0; z-index: 41; pointer-events: none">${(v.sparks || []).map((p) => html`<svg class="spark" width="26" height="26" viewBox="0 0 24 24" style="position: absolute; left: -13px; top: -13px; --dx: ${p.dx * 2.2}px; --dy: ${p.dy * 1.5}px; animation-delay: ${p.d}s; opacity: 0"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${p.c}"></path></svg>`)}</div>` : null}
${v.picking ? html`
<div class="slideUp" style="position: absolute; left: 0; right: 0; bottom: 0; z-index: 42; background: rgba(42,23,12,0.94); border-top: 3px solid #F5B90A; border-radius: 20px 20px 0 0; padding: 8px 12px 10px; display: flex; align-items: stretch; gap: 8px">
<div style="width: 118px; flex-shrink: 0; display: flex; flex-direction: column; justify-content: center"><span style="font-size: 13px; font-weight: 700; color: #FDE68A">Choose a look</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; line-height: 1.15">${v.pickArea}</span><span style="font-size: 12px; font-weight: 700; color: #E9C98F">Tap to try it</span></div>
${(v.pickOpts || []).map((po) => html`<button class="press" onClick=${po.go} style="flex: 1; min-width: 0; border: 3px solid ${po.ring}; background: ${po.bg}; border-radius: 14px; padding: 5px 7px 5px 5px; display: flex; align-items: center; gap: 8px; color: #FDECC8; font-family: Mukta, sans-serif; text-align: left; cursor: pointer">${po.thumb ? html`<img src="${po.thumb}" alt="" style="width: 78px; height: 58px; object-fit: cover; border-radius: 9px; flex-shrink: 0" />` : null}${po.noThumb ? html`<span style="width: 30px; height: 30px; border-radius: 999px; background: ${po.c1}; border: 3px solid ${po.c2}; box-sizing: border-box; flex-shrink: 0"></span>` : null}<span style="display: flex; flex-direction: column; min-width: 0; gap: 2px"><span style="font-family: 'Baloo 2', sans-serif; font-size: 15px; font-weight: 700; line-height: 1.05">${po.name}</span><span style="font-size: 12px; font-weight: 600; color: #FDE68A; line-height: 1.15">${po.sub}</span></span></button>`)}
<button class="press" onClick=${v.applyStyle} style="width: 86px; flex-shrink: 0; border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">Keep it</button>
</div>
` : null}

${v.endOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; z-index: 47; background: rgba(18,10,6,0.72)">
<div class="slideUp" style="position: absolute; left: 0; bottom: 0; width: 270px; height: 244px"><img class="breathe" src="/redesign/daadi_knowing.png" alt="Daadi" style="position: absolute; left: 0; bottom: 0; width: 270px" /></div>
<div class="modalIn" style="position: absolute; left: 276px; right: 24px; top: 20px; bottom: 20px; background: #FFF8EA; color: #2f1a0e; border-radius: 22px; padding: 18px 24px; display: flex; flex-direction: column; justify-content: center; gap: 9px">
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 800; font-size: 32px; line-height: 1.05">Chapter 1 complete</span>
<span style="font-size: 18px; font-weight: 600; line-height: 1.4">The café has customers again, and ${v.endCash} in the bank. ${v.endLeft} to go. But who is V. Malhotra?</span>
<div style="background: #FDE68A; border-radius: 14px; padding: 10px 14px"><span style="display: block; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; line-height: 1.15">Chapter 2 is being written</span><span style="font-size: 16px; font-weight: 600; line-height: 1.35">Tell the creator what should happen next. Follow for the update.</span></div>
<div style="display: flex; gap: 10px; margin-top: 4px"><button class="press" onClick=${v.endShare} style="flex: 1.3; min-height: 52px; border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">${v.endLink}</button><button class="press" onClick=${v.endClose} style="flex: 1; min-height: 52px; border: 3px solid #38251E; border-radius: 14px; background: #FFFFFF; color: #38251E; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; cursor: pointer">See my café</button></div>
</div></div>
` : null}
${v.sceneOpen ? html`
<div style="position: absolute; inset: 0; z-index: 48; background: linear-gradient(0deg, rgba(18,10,6,0.86) 0%, rgba(18,10,6,0.35) 55%, rgba(18,10,6,0.15) 100%)" onClick=${v.scSay ? v.scNext : undefined}>
${v.scDaadi ? html`<div style="position: absolute; left: 6px; bottom: 0; width: 290px; height: 262px"><div class="breathe" style="position: absolute; inset: 0">
<img class="fadeT" src="/redesign/daadi_welcome.png" alt="Daadi" style="position: absolute; left: 0; bottom: 0; width: 290px; opacity: ${v.scW}" /><img class="fadeT" src="/redesign/daadi_gesture.png" alt="" style="position: absolute; left: 0; bottom: 0; width: 290px; opacity: ${v.scG}" /><img class="fadeT" src="/redesign/daadi_knowing.png" alt="" style="position: absolute; left: 0; bottom: 0; width: 290px; opacity: ${v.scK}" /></div></div>` : null}
${v.scOther ? html`<img class="modalIn" key="${v.scFace}" src="${v.scFace}" alt="" style="position: absolute; left: 66px; bottom: 34px; width: 188px; height: 188px; border-radius: 999px; border: 6px solid #FDE68A; object-fit: cover; box-shadow: 0 10px 26px rgba(0,0,0,0.55)" />` : null}
${v.scSay ? html`<div class="rise" key="${v.scKey}" style="position: absolute; left: ${v.scYou ? 150 : 292}px; right: ${v.scYou ? 150 : 28}px; bottom: 34px; background: ${v.scYou ? '#2563EB' : '#FFF8EA'}; color: ${v.scYou ? '#FFFFFF' : '#2f1a0e'}; border-radius: ${v.scYou ? '20px 20px 4px 20px' : '20px 20px 20px 4px'}; padding: 22px 20px 12px; box-shadow: 0 6px 0 rgba(0,0,0,0.35)">
<span style="position: absolute; left: 16px; top: -15px; background: ${v.scYou ? '#FFFFFF' : '#C2410C'}; color: ${v.scYou ? '#1d4ed8' : '#FFFFFF'}; border-radius: 10px; padding: 4px 13px 1px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px">${v.scName}</span>
<div style="display: flex; gap: 14px; align-items: center">${v.scPhoto ? html`<img src="${v.scPhoto}" alt="An old photo of Dada ji and Daadi" style="width: 78px; height: 136px; object-fit: cover; border: 5px solid #FFFFFF; box-shadow: 0 3px 10px rgba(0,0,0,0.4); transform: rotate(-3deg); flex-shrink: 0; margin: -46px 0 0 0" />` : null}<span style="font-size: 20px; font-weight: 600; line-height: 1.35; min-height: 54px">${v.scText}</span></div>
<button onClick=${(e) => { e.stopPropagation(); v.scNext(); }} style="display: block; margin: 6px 0 0 auto; border: 0; background: transparent; color: ${v.scYou ? '#FFFFFF' : '#9a3412'}; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; min-height: 36px; padding: 4px 6px; cursor: pointer">Next ›</button>
</div>` : null}
${v.scAsk ? html`<div class="rise" key="${v.scKey}" style="position: absolute; left: ${v.scDaadi ? 292 : 150}px; right: ${v.scDaadi ? 28 : 150}px; bottom: 26px; display: flex; flex-direction: column; gap: 8px"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; line-height: 1.2; color: #FFFFFF; text-shadow: 0 2px 6px rgba(0,0,0,0.8)">${v.scText}</span>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 9px">${(v.scOpts || []).map((o) => html`<button class="press" onClick=${o.go} style="border: 3px solid #1d4ed8; border-radius: 16px; background: #FFFFFF; color: #1e3a8a; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 17px; line-height: 1.15; min-height: 58px; padding: 8px 12px; cursor: pointer; box-shadow: 0 4px 0 #1d4ed8">${o.t}</button>`)}</div></div>` : null}
${v.scNote ? html`<div class="modalIn" key="${v.scKey}" style="position: absolute; left: 50%; top: 24px; width: 400px; margin-left: -200px; background: #FFFDF6; color: #2f1a0e; border-radius: 6px; padding: 20px 26px 18px; box-shadow: 0 18px 44px rgba(0,0,0,0.6); transform: rotate(-1deg)"><span style="display: block; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 25px; line-height: 1.1">Final notice</span><span style="display: block; font-size: 16px; font-weight: 500; margin-top: 2px">To: Sharma Café</span><span style="display: block; font-family: 'Baloo 2', sans-serif; font-weight: 800; font-size: 56px; line-height: 1.1; color: #B91C1C; margin-top: 8px">₹75,000</span><span style="display: block; font-size: 18px; font-weight: 600; line-height: 1.4">Loan payment due. If it isn’t paid in full, the café will be closed and sold.</span><button class="press" onClick=${v.scNext} style="margin-top: 14px; width: 100%; min-height: 50px; border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">Put the letter down</button></div>` : null}
${v.scLedger ? html`<div class="modalIn" key="${v.scKey}" style="position: absolute; left: 50%; top: 14px; width: 400px; margin-left: -200px"><div style="background: repeating-linear-gradient(#FFF3C9 0 35px, #dcc48c 35px 36px); color: #2b2b52; font-family: Kalam, cursive; font-size: 20px; line-height: 36px; padding: 0 22px 34px; clip-path: polygon(0 0, 100% 0, 100% 90%, 92% 96%, 83% 90%, 71% 98%, 58% 91%, 44% 99%, 31% 92%, 18% 98%, 8% 91%, 0 96%)">${[['Milk and sugar', '₹510'], ['Gas', '₹340'], ['Chair, repaired', '₹225'], ['Given to V. Malhotra', '₹20,000'], ['She must not know.', '']].map((q, qi) => html`<div style="display: flex; justify-content: space-between; ${qi > 2 ? 'color: #B91C1C; font-weight: 700' : ''}"><span>${q[0]}</span><span>${q[1]}</span></div>`)}</div><span style="display: block; text-align: center; font-size: 15px; font-weight: 600; color: #FDECC8; margin: 6px 0 8px">Dada ji’s handwriting. The rest of the ledger is missing.</span><button class="press" onClick=${v.scNext} style="width: 100%; min-height: 48px; border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">Show Daadi</button></div>` : null}
</div>
` : null}

${v.sayOpen ? html`
<button onClick=${v.closeSay} aria-label="Continue" style="position: absolute; inset: 0; border: 0; padding: 0; margin: 0; background: linear-gradient(90deg, rgba(18,10,6,0.55), rgba(18,10,6,0) 70%); cursor: pointer; font-family: Mukta, sans-serif; text-align: left; z-index: 40">
<div class="slideUp" style="position: absolute; left: 6px; bottom: 0; width: 230px; height: 207px"><div class="breathe" style="position: absolute; inset: 0">
<img class="fadeT" src="/redesign/daadi_welcome.png" alt="Daadi" style="position: absolute; left: 0; bottom: 0; width: 230px; opacity: ${v.sWelcome}" />
<img class="fadeT" src="/redesign/daadi_gesture.png" alt="" style="position: absolute; left: 0; bottom: 0; width: 230px; opacity: ${v.sGesture}" />
<img class="fadeT" src="/redesign/daadi_knowing.png" alt="" style="position: absolute; left: 0; bottom: 0; width: 230px; opacity: ${v.sKnowing}" />
</div></div>
<div class="rise" style="position: absolute; left: 220px; bottom: 120px; width: 330px; background: #FDF6E3; color: #3a2214; border: 3px solid #b07a45; border-radius: 18px 18px 18px 4px; padding: 14px 14px 12px; box-shadow: 0 5px 0 #6b3d22">
<span style="position: absolute; left: 14px; top: -14px; background: #b07a45; color: #FDF6E3; border-radius: 9px; padding: 2px 10px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px">Daadi</span>
<span style="font-size: 15px; font-weight: 800; line-height: 1.45">${v.sayText}</span>
<span style="display: block; text-align: right; font-size: 12px; font-weight: 800; color: #b07a45; margin-top: 4px">Tap to continue ▸</span>
</div>
</button>
` : null}

${v.booksOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; background: rgba(10,5,2,0.45); z-index: 45">
<div class="slideL" role="dialog" aria-label="Company books" style="position: absolute; left: 8px; top: 8px; bottom: 8px; width: 380px; background: #3a2214; border: 3px solid #8a5a32; border-radius: 20px; padding: 12px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px; overflow-y: auto">
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px">Company Books <span style="font-family: Mukta, sans-serif; font-size: 12px; font-weight: 800; color: #7EE2A8; border: 1px solid #2E9E5B; border-radius: 999px; padding: 1px 6px; vertical-align: 2px">LIVE</span></span><button onClick=${v.closeBooks} aria-label="Close books" style="width: 36px; height: 36px; border: 0; border-radius: 999px; background: #E5484D; color: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>
<div style="display: flex; justify-content: space-between; background: #2a170c; border-radius: 12px; padding: 6px 10px"><span style="font-size: 12px; font-weight: 800; color: #E9C98F">WORKING CAPITAL</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700">${v.wc}</span></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px">
${(v.cards || []).map((c) => html`<div class="${c.cls}" style="position: relative; border-radius: 12px; border: 2px solid ${c.ring}; background: ${c.bg}; padding: 7px 9px"><span style="display: block; font-size: 12px; font-weight: 800; color: #E9C98F">${c.label}</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 18px; color: ${c.ink}">${c.value}</span>${c.hasDelta ? html`<span class="floatUp" style="position: absolute; right: 6px; top: 4px; font-size: 13px; font-weight: 800; color: ${c.deltaInk}; opacity: 0">${c.delta}</span>` : null}</div>`)}
</div>
<span style="font-size: 12px; font-weight: 700; line-height: 1.4; color: #E9C98F">Profit measures value created; cash is money in the bank. A credit sale raises profit today, but cash arrives only when the invoice is paid.</span>
</div>
</div>
` : null}


${v.journalOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; z-index: 45; background: #1c0f08">
<div aria-hidden="true" style="position: absolute; inset: 0; background-image: url(/redesign/cafe_restored.jpg); background-size: cover; filter: blur(6px) brightness(.35)"></div>
<div style="position: absolute; left: 14px; top: 10px; right: 14px; display: flex; align-items: center; gap: 10px">
<button onClick=${v.closeJournal} aria-label="Back to café" style="width: 40px; height: 40px; border: 2px solid #8a5a32; border-radius: 14px; background: #2a170c; color: #FDECC8; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg></button>
<span style="display: flex; flex-direction: column"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; line-height: 1.05">Chapter 1 · Run the café</span><span style="font-size: 13px; font-weight: 800; color: #E9C98F">${v.jSub}</span></span>
<span style="margin-left: auto; display: flex; align-items: center; gap: 4px; background: #431407; border: 2px solid ${v.streakCls}; border-radius: 999px; padding: 3px 12px 3px 6px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; color: #FDBA74"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill="#F97316"></path><path d="M12 13c1 1.5 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1-2.5 2-4z" fill="#FDE68A"></path></svg>${v.streakN}-day streak</span>
</div>
<div style="position: absolute; left: 8px; top: 62px; width: 580px; height: 250px">
<svg aria-hidden="true" viewBox="0 0 580 250" style="position: absolute; inset: 0; width: 580px; height: 250px; overflow: visible"><path style="d: path('${v.jTrail}')" stroke="#5c4030" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-dasharray="2 16"></path><path style="d: path('${v.jDoneTrail}')" stroke="#22A355" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"></path></svg>
${(v.jNodes || []).map((n) => html`<button class="press ${n.cls}" onClick=${n.tap} aria-label="Day ${n.day}" style="position: absolute; left: ${n.x}px; top: ${n.y}px; width: ${n.size}px; height: ${n.size}px; transform: translate(-50%,-50%); border-radius: 999px; border: 4px solid ${n.ring}; background: ${n.bg}; color: ${n.ink}; box-shadow: 0 5px 0 rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 17px; cursor: pointer; padding: 0">${n.isDone ? html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>` : null}${n.notDone ? html`${n.day}` : null}</button>`)}
${v.nodeOpen ? html`<div class="rise" style="position: absolute; left: ${v.nodeX}px; top: ${v.nodeY}px; width: 210px; background: #FDF6E3; color: #3a2214; border: 3px solid #8a5a32; border-radius: 16px; padding: 8px 10px; box-shadow: 0 10px 24px rgba(0,0,0,0.5); z-index: 3; display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 12px; font-weight: 800; color: #b07a45">DAY ${v.nodeDay} · ${v.nodeTag}</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; line-height: 1.1">${v.nodeTitle}</span>
${v.nodeLocked ? html`<span style="font-size: 13px; font-weight: 800; color: #8a5a32">Finish the earlier days to unlock.</span>` : null}
${v.nodeOk ? html`<div style="display: flex; gap: 6px"><button class="press" onClick=${v.nodeGo} style="flex: 1; border: 0; border-radius: 10px; background: #22A355; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; min-height: 38px; box-shadow: 0 3px 0 #15803D; cursor: pointer">${v.nodeBtn}</button>${v.nodeDone ? html`<button class="press" onClick=${v.nodeStyle} style="flex: 1; border: 0; border-radius: 10px; background: #A855F7; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; min-height: 38px; box-shadow: 0 3px 0 #7E22CE; cursor: pointer">Style</button>` : null}</div>` : null}
</div>` : null}
</div>
<div style="position: absolute; right: 12px; top: 62px; width: 222px; display: flex; flex-direction: column; gap: 6px">
${(v.chapters || []).map((ch) => html`<div style="display: flex; gap: 8px; align-items: center; background: rgba(42,23,12,0.92); border: 2px dashed #6b4426; border-radius: 14px; padding: 6px 8px"><span style="width: 30px; height: 30px; border-radius: 10px; background: #3a2214; color: #8a6a4a; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></span><span style="display: flex; flex-direction: column; min-width: 0"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; line-height: 1.1">Ch ${ch.n} · ${ch.t}</span><span style="font-size: 12px; font-weight: 800; color: #C9A27A; line-height: 1.25">${ch.d}</span></span></div>`)}
</div>
<div style="position: absolute; left: 14px; right: 14px; bottom: 10px; display: flex; gap: 6px">
<button onClick=${v.goLanding} style="flex: 1; border: 2px solid #C87955; border-radius: 12px; background: rgba(42,23,12,0.9); color: #F3C9A8; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; padding: 8px; min-height: 40px; cursor: pointer">Home</button>
${v.isDev ? html`<button onClick=${v.demoAll} style="flex: 1; border: 2px solid #A855F7; border-radius: 12px; background: rgba(42,23,12,0.9); color: #D8B4FE; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; padding: 8px; min-height: 40px; cursor: pointer">Demo: restore all</button>` : null}
<button onClick=${v.resetTap} style="flex: 1; border: 2px solid #E5484D; border-radius: 12px; background: rgba(42,23,12,0.9); color: #FCA5A5; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; padding: 8px; min-height: 40px; cursor: pointer">${v.resetText}</button>
</div>
</div>
` : null}

${v.puzzleOpen ? html`
<div class="fadeIn" style="position: absolute; inset: 0; z-index: 50; background: rgba(10,5,2,0.78)">
<div class="modalIn ${v.panelCls}" role="dialog" aria-label="${v.pTitle}" style="position: absolute; left: 10px; right: 10px; top: 10px; bottom: 10px; background: #4a2c18; border: 4px solid #2a170c; border-radius: 22px; display: flex; overflow: hidden">
<div style="position: relative; width: 210px; flex-shrink: 0; background: #3a2214; display: flex; flex-direction: column; padding: 10px; box-sizing: border-box; gap: 8px">
<div class="rise" style="background: #FDF6E3; color: #3a2214; border-radius: 14px 14px 14px 4px; padding: 8px 10px; font-size: 14px; font-weight: 800; line-height: 1.38">${v.pStory}</div>
${v.hasSteps ? html`<div aria-label="${v.fixArea}: ${v.fixPct}% repaired" style="position: absolute; right: 8px; bottom: 8px; z-index: 2; width: 118px; height: 62px; border: 3px solid #FDE68A; border-radius: 12px; overflow: hidden; background: #2a170c; box-shadow: 0 4px 10px rgba(0,0,0,0.5)"><div style="position: absolute; inset: 0; background-image: url(/redesign/cafe_broken.jpg); background-size: 330px 184px; background-position: ${v.fixPos}"></div><div style="position: absolute; left: 0; top: 0; bottom: 0; width: ${v.fixPct}%; background-image: url(/redesign/cafe_restored.jpg); background-size: 330px 184px; background-position: ${v.fixPos}; border-right: 2px solid #FDE68A; transition: width .9s cubic-bezier(.3,.7,.2,1)"></div></div>` : null}
<div class="${v.daadiCls}" style="position: absolute; left: 6px; right: 6px; bottom: 0; height: 170px"><div class="breathe" style="position: absolute; inset: 0">
<img class="fadeT" src="/redesign/daadi_welcome.png" alt="Daadi" style="position: absolute; left: 4px; bottom: 0; width: 190px; opacity: ${v.oWelcome}" />
<img class="fadeT" src="/redesign/daadi_gesture.png" alt="" style="position: absolute; left: 4px; bottom: 0; width: 190px; opacity: ${v.oGesture}" />
<img class="fadeT" src="/redesign/daadi_knowing.png" alt="" style="position: absolute; left: 4px; bottom: 0; width: 190px; opacity: ${v.oKnowing}" />
</div></div>
</div>
<div style="flex: 1; min-width: 0; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; overflow-y: auto">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px"><div style="display: flex; align-items: center; gap: 8px; min-width: 0"><span style="flex-shrink: 0; background: #F59E0B; color: #3a2214; border-radius: 10px; padding: 2px 8px; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px">Day ${v.pDay}</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 19px; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${v.pTitle}</span></div><button onClick=${v.closePuzzle} aria-label="Close" style="width: 36px; height: 36px; flex-shrink: 0; border: 2px solid #8a5a32; border-radius: 999px; background: #2a170c; color: #FDECC8; display: flex; align-items: center; justify-content: center; cursor: pointer"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>
${v.hasSteps ? html`<div style="display: flex; align-items: center; gap: 5px; margin: -3px 0 -2px">${(v.segs || []).map((sg) => html`<span style="flex: 1; height: 9px; border-radius: 9px; background: ${sg.bg}; transition: background .3s"></span>`)}<span style="font-size: 13px; font-weight: 700; color: #E9C98F; margin-left: 5px; white-space: nowrap">${v.stepText}</span></div>` : null}
<div style="display: flex; gap: 6px; flex-wrap: wrap">${(v.lChips || []).map((c) => html`<span style="display: flex; flex-direction: column; background: #2a170c; border: 2px solid #6b4426; border-radius: 12px; padding: 3px 10px"><span style="font-size: 12px; font-weight: 800; color: #C9A27A; letter-spacing: 0">${c.k}</span><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 17px; color: #FDE68A; line-height: 1.1">${c.v}</span></span>`)}</div>
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 17px; color: #FFFFFF">${v.pQuestion}</span>

${v.isPick ? html`<div style="display: flex; gap: 8px">${(v.tiles || []).map((t) => html`<button class="press ${t.cls}" onClick=${t.choose} style="flex: 1; min-width: 0; border: 3px solid ${t.border}; background: ${t.bg}; color: ${t.ink}; border-radius: 16px; padding: 10px 6px; box-shadow: 0 4px 0 #1f1009; display: flex; flex-direction: column; align-items: center; gap: 2px; cursor: pointer; transition: background .2s"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 22px; line-height: 1.1">${t.big}</span><span style="font-family: Mukta, sans-serif; font-size: 13px; font-weight: 800; opacity: .85; text-align: center">${t.small}</span></button>`)}</div>` : null}

${v.isSlider ? html`<div style="display: flex; flex-direction: column; gap: 6px; background: #2a170c; border-radius: 16px; padding: 10px 12px">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 20px; color: #FDE68A">${v.slLabel}</span><span style="font-size: 13px; font-weight: 800; color: #C9A27A">Cash left <b style="font-family: 'Baloo 2', sans-serif; font-size: 18px; color: ${v.slBar}">${v.slLeftText}</b></span></div>
<input type="range" min="${v.slMin}" max="${v.slMax}" step="1" value="${v.slVal}" onInput=${v.onSlide} aria-label="Bags to buy" style="width: 100%; accent-color: #F59E0B; height: 28px" />
<div style="position: relative; height: 14px; border-radius: 999px; background: #4a2c18"><div style="height: 100%; width: ${v.slPct}%; border-radius: 999px; background: ${v.slBar}; transition: width .2s, background .2s"></div><span style="position: absolute; left: ${v.slNeedPct}%; top: -4px; bottom: -4px; width: 3px; background: #FDE68A"></span></div>
<span style="font-size: 12px; font-weight: 800; color: #FDE68A; text-align: right">Yellow line = bills this week</span>
</div>` : null}

${v.isStep ? html`<div style="display: flex; align-items: center; gap: 12px; background: #2a170c; border-radius: 16px; padding: 10px 12px">
<button class="press" onClick=${v.stepMinus} aria-label="One cup fewer" style="width: 48px; height: 48px; border: 0; border-radius: 14px; background: #8a5a32; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 28px; box-shadow: 0 4px 0 #4a2c18; cursor: pointer">−</button>
<div style="flex: 1; display: flex; flex-direction: column; gap: 5px"><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 26px; color: #FDE68A; text-align: center; line-height: 1">${v.stVal} cups</span><div style="height: 14px; border-radius: 999px; background: #4a2c18; overflow: hidden"><div style="height: 100%; width: ${v.stPct}%; background: ${v.stBar}; transition: width .2s"></div></div><span style="font-size: 13px; font-weight: 800; color: #C9A27A; text-align: center">${v.stCovered} of ₹1,600 bills covered</span></div>
<button class="press" onClick=${v.stepPlus} aria-label="One cup more" style="width: 48px; height: 48px; border: 0; border-radius: 14px; background: #8a5a32; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 28px; box-shadow: 0 4px 0 #4a2c18; cursor: pointer">+</button>
</div>` : null}

${v.isSort ? html`<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px">${(v.sortItems || []).map((it) => html`<div style="display: flex; align-items: center; gap: 6px; background: #2a170c; border-radius: 12px; padding: 5px 6px 5px 10px"><span style="flex: 1; font-weight: 800; font-size: 13px">${it.label}</span>${(it.b || []).map((bb) => html`<button class="press" onClick=${bb.go} style="border: 2px solid #8a5a32; border-radius: 10px; background: ${bb.bg}; color: ${bb.ink}; font-family: Mukta, sans-serif; font-weight: 800; font-size: 13px; padding: 5px 8px; min-height: 34px; cursor: pointer">${bb.t}</button>`)}</div>`)}</div>` : null}

${v.hasLife ? html`<div class="rise" style="display: flex; gap: 10px; align-items: center; background: #13283f; border: 3px solid #3B82F6; border-radius: 16px; padding: 8px 10px">
<span style="width: 38px; height: 38px; border-radius: 12px; background: #2563EB; display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #FFFFFF"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path></svg></span>
<span style="display: flex; flex-direction: column; gap: 1px; min-width: 0"><span style="font-size: 12px; font-weight: 800; letter-spacing: 1px; color: #93C5FD">IN YOUR LIFE · ${v.lifeTag}</span><span style="font-size: 13px; font-weight: 800; line-height: 1.35; color: #E5EDF5">${v.lifeText}</span></span>
${v.streakUp ? html`<span class="popA" style="margin-left: auto; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; background: #431407; border: 2px solid #F97316; border-radius: 12px; padding: 3px 8px"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z" fill="#F97316"></path><path d="M12 13c1 1.5 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1-2.5 2-4z" fill="#FDE68A"></path></svg><span style="font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 14px; color: #FDBA74; white-space: nowrap">${v.streakN}-day streak</span>${v.covered ? html`<span style="font-size: 12px; font-weight: 700; color: #FDE68A; max-width: 96px; text-align: center; line-height: 1.1">Daadi covered your shift</span>` : null}</span>` : null}
</div>` : null}

<div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: auto">
${v.showMoves ? html`<div style="flex: 1; display: flex; flex-wrap: wrap; gap: 6px; align-items: center">${(v.moves || []).map((mv) => html`<span class="rise" style="font-size: 13px; font-weight: 800; color: ${mv.c}; background: #2a170c; border-radius: 999px; padding: 3px 9px">${mv.t}</span>`)}</div>` : null}
${v.canCheck ? html`<button class="press" onClick=${v.check} style="border: 0; border-radius: 14px; background: ${v.checkBg}; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 16px; padding: 10px 22px; min-height: 46px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer; display: flex; align-items: center; gap: 6px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>Check</button>` : null}
${v.canNext ? html`<button class="press playPulse" onClick=${v.nextStep} style="border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 17px; padding: 9px 24px; min-height: 46px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">Next step</button>` : null}
${v.canRestore ? html`<button class="press playPulse" onClick=${v.restore} style="border: 0; border-radius: 14px; background: #15803D; color: #FFFFFF; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 15px; padding: 10px 16px; min-height: 46px; box-shadow: 0 4px 0 #0F5A2B; cursor: pointer">${v.restoreText}</button>` : null}
</div>
</div>
</div>
</div>
` : null}
</div>`;
}

export default function LandscapeGame() {
  const [, force] = useReducer((x) => x + 1, 0);
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { ref.current = new Component({}); ref.current._update = force; setReady(true); }, []);
  const logic = ref.current;
  const [fit, setFit] = useState({ s: 1, rot: false });
  const [turned, setTurned] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const onResize = () => { const w = window.innerWidth, hh = window.innerHeight; const rot = hh > w * 1.1; const s = rot ? Math.min(hh / 844, w / 390) : Math.min(w / 844, hh / 390); setFit({ s, rot }); };
    onResize(); window.addEventListener("resize", onResize);
    if (logic.componentDidMount) logic.componentDidMount();
    return () => { window.removeEventListener("resize", onResize); if (logic.componentWillUnmount) logic.componentWillUnmount(); };
  }, [ready]);
  if (!ready || !logic) return React.createElement("div", { style: { position: "fixed", inset: 0, background: "#120a06" } });
  const stage = fit.rot ? { transform: `translate(-50%, -50%) rotate(90deg) scale(${fit.s})` } : { transform: `translate(-50%, -50%) scale(${fit.s})` };
  return React.createElement("div", { style: { position: "fixed", inset: 0, background: "#120a06", overflow: "hidden", touchAction: "manipulation" } },
    React.createElement("style", null, CSS),
    React.createElement("div", { style: { position: "absolute", left: "50%", top: "50%", width: 844, height: 390, ...stage } }, view(logic.renderVals())),
    fit.rot && !turned ? html`<div role="dialog" aria-label="Turn your phone sideways" style="position: absolute; inset: 0; z-index: 200; background: #C2410C; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 18px; padding: 28px; font-family: Mukta, sans-serif">
<img src="/redesign/daadi_face.jpg" alt="Daadi" style="width: 132px; height: 132px; border-radius: 999px; border: 6px solid #FDE68A; object-fit: cover" />
<span style="font-family: 'Baloo 2', sans-serif; font-weight: 800; font-size: 36px; line-height: 1.05">Turn your phone sideways, beta</span>
<svg class="tilt" width="110" height="110" viewBox="0 0 110 110" aria-hidden="true"><rect x="33" y="10" width="44" height="90" rx="9" fill="#38251E" stroke="#FFFFFF" stroke-width="5"></rect><rect x="41" y="22" width="28" height="62" rx="2" fill="#FDE68A"></rect><circle cx="55" cy="92" r="3" fill="#FFFFFF"></circle></svg>
<span style="font-size: 18px; font-weight: 600; line-height: 1.4; max-width: 300px">The café is wide, so it needs the whole screen. Rotation lock on? Just turn the phone and tap below.</span>
<button class="press" onClick=${() => setTurned(true)} style="border: 0; border-radius: 16px; background: #FFFFFF; color: #7c2d12; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 21px; min-height: 58px; padding: 10px 30px; box-shadow: 0 5px 0 #7c2d12; cursor: pointer">I’ve turned it</button></div>` : null);
}
