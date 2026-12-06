const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split("\n");

let mapObj={}

let exit = 0;

for (const e of data){
    const splitArr=e.split("-");
    const k=splitArr[0];
    const list=splitArr[1].split(",");

    list.forEach(f=>{
        mapObj[k]=mapObj[k]??new Set();
        mapObj[f]=mapObj[f]??new Set();
        mapObj[k].add(f);
        mapObj[f].add(k);
    });
};

const first = Object.entries(mapObj).sort((a,b)=>a[1].size-b[1].size).splice(0,1)[0][0];

console.log("corners",Object.entries(mapObj).sort((a,b)=>a[1].size-b[1].size).splice(0,4));

for (k of Object.keys(mapObj)){
    mapObj[k]=[...mapObj[k]];
}

let mapObjCopy = JSON.parse(JSON.stringify(mapObj));

let arr=[];

console.log(mapObjCopy[first])

let iCurrent=first;

for (let i=0; i<41; i++){
    let iArr=[];
    let jCurrent=iCurrent;
    iArr.push(jCurrent);
    const next=mapObjCopy[jCurrent].find(e=>mapObjCopy[e].length==3)
    mapObjCopy[jCurrent]=mapObjCopy[jCurrent].filter(e=>e!=next);
    jCurrent=next;
    for (let j=0; j<40; j++){
        iArr.push(jCurrent);
        console.log(jCurrent);
        console.log(mapObjCopy[jCurrent])
        console.log("i",i,"j",j);
        console.log(mapObjCopy[jCurrent].length)
        const next=mapObjCopy[jCurrent].find(e=>mapObjCopy[e].length==(j==38?2:3))
        for (const rmFrom of mapObjCopy[jCurrent]){
            mapObjCopy[rmFrom]=mapObjCopy[rmFrom].filter(e=>e!=jCurrent);
        }
            jCurrent=next;
    }
    //mapObjCopy[jCurrent].forEach(e=>console.log(jCurrent,e,mapObjCopy[e].length));

    arr.push(iArr);
    iCurrent=mapObjCopy[iCurrent][0];
    console.log(arr);
}
