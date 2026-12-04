const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split("\n");

let result=0;

for (const line of data){
  console.log(line);
}
console.log(result);
