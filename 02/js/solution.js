const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim();

const path = "roygbv";

const calcDistance = function (inputData) {
  let result=0;
  let poz="r";
  for (const i in inputData){
    //console.log(i,inputData[i],path.indexOf(inputData[i]));
    if(poz==inputData[i]){
      result+=6;
    } else {
      const currentIndex=path.indexOf(poz);
      let nextIndex=path.indexOf(inputData[i]);
      if(currentIndex>nextIndex){
        nextIndex+=6;
      }
      result+=(nextIndex-currentIndex);
      poz=inputData[i];
    }
  }
  return result;
}
console.log("part 1",calcDistance(data));
let strArray=data.split("");
const sortBy = "rvbgyo";
strArray.sort((a,b)=>sortBy.indexOf(a)-sortBy.indexOf(b));
console.log("part 2",calcDistance(strArray.join("")));
