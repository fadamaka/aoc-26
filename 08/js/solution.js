const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split("\n").map(l=>l.split(": ")[1]);

const inputPw=data[0];
const startPw=parseInt(data[1]);
const lenPw=parseInt(data[2]);

console.log(inputPw,startPw,lenPw);

let modPw=inputPw;
const desiredLen=startPw+lenPw+1;
let n=1;
while(modPw.length<desiredLen){
  modPw+=modPw.substring(n-1,(n-1)+n).split("").reverse().join("");
  n++;
}

console.log(modPw.substring(startPw-1,startPw-1+lenPw));

