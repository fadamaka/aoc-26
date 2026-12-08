const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split(" ");

data.forEach(e=>console.log(e));
