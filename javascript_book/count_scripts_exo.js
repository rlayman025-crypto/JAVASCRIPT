const SCRIPTS = require("./scripts.js")

const ltrCount = SCRIPTS.filter( s => s.direction === "ltr").map(s => s.name);
const rtlCount = SCRIPTS.filter( s => s.direction === "rtl").map(s => s.name);
const ttbCount = SCRIPTS.filter( s => s.direction === "ttb").map(s => s.name);

const ltrCountL = SCRIPTS.filter( s => s.direction === "ltr").length;
const rtlCountL = SCRIPTS.filter( s => s.direction === "rtl").length;
const ttbCountL = SCRIPTS.filter( s => s.direction === "ttb").length;

console.log(ltrCount)
console.log(rtlCount)
console.log(ttbCount)

console.log(`LTR: ${ltrCountL}`)
console.log(`RTL: ${rtlCountL}`)
console.log(`TTB: ${ttbCountL}`)
