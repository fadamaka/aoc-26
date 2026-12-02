const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim();

const path = "roygbv";

let poz="r";

let result=0;


for (const i in data){
  //console.log(i,data[i],path.indexOf(data[i]));
  if(poz==data[i]){
    result+=6;
  } else {
    const currentIndex=path.indexOf(poz);
    let nextIndex=path.indexOf(data[i]);
    if(currentIndex>nextIndex){
      nextIndex+=6;
    }
    result+=(nextIndex-currentIndex);
    poz=data[i];
  }
}
console.log("part 1",result);
