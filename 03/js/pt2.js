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
        let squareY=y;
        while(data[squareY]){
          if(data[squareY][squareX]=="#"
            && data[y+(squareX-x)]
            && data[y+(squareX-x)][x-(squareY-y)]=="#"
            && data[squareY+(squareX-x)]
            && data[squareY+(squareX-x)][squareX-(squareY-y)]=="#"){
            result++;
            //console.log("y",y,"x",x,"y2",squareY,"x2",squareX,"y3",y+(squareX-x),"x3",x-(squareY-y),"result",result);
            //console.log("x",x,"y",y,"squareX",squareX,"y+(squareX-x)",y+(squareX-x));
          }
          squareY++;
        }

      }
    }
  }
  //console.log(localLine);
}
console.log(result);
