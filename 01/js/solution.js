const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8");
let lines = data.split("\n").filter(e=>!!e);

const nums2 = new Map();
lines.forEach(e=>nums2.set(e,(nums2.get(e)??0)+1));
const resArray = [...nums2.entries()].sort((a,b)=>a[1]-b[1]).map(e=>parseInt(e[0]));

console.log("part 1", resArray.splice(-3).reduce((a,b)=>a*b,1));
console.log("part 2", resArray.splice(0,3).reduce((a,b)=>a*b,1));
