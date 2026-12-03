const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split("\n");

let result=0;

for (const yC in data) {
  const y=parseInt(yC);
  const line = data[y];
  //let localLine="";
  for (const xC in line){
    const x = parseInt(xC);
    const char = line[x];
    //localLine+=char;
    if(char=="#"){
      let squareX=x;
      while(line[squareX++]){
        if(line[squareX]=="#"
          && data[y+(squareX-x)]
          && data[y+(squareX-x)][squareX]=="#" 
          && data[y+(squareX-x)][x]=="#"){
          result++;
          //console.log("x",x,"y",y,"squareX",squareX,"y+(squareX-x)",y+(squareX-x));
        }
      }
    }
  }
  //console.log(localLine);
}
console.log(result);
