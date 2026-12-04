const fs = require('fs');

const dataLines = fs.readFileSync("input.txt", "utf8").trim().split("\n");
const dataNoLines = [fs.readFileSync("input.txt", "utf8").trim().replace(/[\n]+/gm, "")];
const calc = function (data) {
    let result=0;
    for (const line of data){
        let lineArr=[];
        for(const i in line){
            const trimmed=line.trim();
            lineArr.push({id:parseInt(i),ch:trimmed[i]});
        }
        lineArr=lineArr.filter(e=>e.ch).filter(e=>e.ch!="?");
        let notFound=true;
        let mul=1;
            while(notFound){
                let copy=JSON.parse(JSON.stringify(lineArr));
                copy.forEach(e=>e.id=e.id%mul)
                const a = Object.groupBy(JSON.parse(JSON.stringify(copy)), ({id})=>id);
                Object.keys(a).forEach(e=>a[e]=a[e].filter((o, index, arr) =>arr.findIndex(item => JSON.stringify(item) === JSON.stringify(o)) === index));
                if(Object.values(a).map(e=>e.length).some(e=>e>1)){
                    mul++;
                } else {
                    notFound=false;
                    result+=mul;
                }
            }
    }
    return result;
}

console.log(calc(dataLines));
console.log(calc(dataNoLines));
