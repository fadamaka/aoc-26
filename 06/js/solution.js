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
for(let i=0; i<41; i++){
    arr.push(Array(41).fill(0));
}

console.log(mapObjCopy[first]);
let current=first;
for(let i=0; i<40; i++){
    arr[0][i]=current;
    let next=mapObjCopy[current].find(e=>mapObjCopy[e].length==3);
    if(!next){
        next=mapObjCopy[current].find(e=>mapObj[e].length==2);
    }
    mapObjCopy[current]=mapObjCopy[current].filter(e=>e!=next);
    current=next;
}
for(let i=0; i<40; i++){
    arr[i][40]=current;
    let next=mapObjCopy[current].find(e=>mapObjCopy[e].length==3);
    if(!next){
        console.log(i);
        next=mapObjCopy[current].find(e=>mapObj[e].length==2);
    }
    mapObjCopy[current]=mapObjCopy[current].filter(e=>e!=next);
    current=next;
}
for(let i=40; i>0; i--){
    arr[40][i]=current;
    let next=mapObjCopy[current].find(e=>mapObjCopy[e].length==3);
    if(!next){
        console.log(i);
        next=mapObjCopy[current].find(e=>mapObj[e].length==2);
    }
    mapObjCopy[current]=mapObjCopy[current].filter(e=>e!=next);
    current=next;
}
for(let i=40; i>0; i--){
    arr[i][0]=current;
    let next=mapObjCopy[current].find(e=>mapObjCopy[e].length==3);
    if(!next){
        console.log(i);
        next=mapObjCopy[current].find(e=>mapObj[e].length==2);
    }
    mapObjCopy[current]=mapObjCopy[current].filter(e=>e!=next);
    current=next;
}

for(let i=1; i<40; i++){
    for(let j=1; j<40; j++){
        const aSet=new Set(mapObj[arr[i-1][j]]);
        const bSet=new Set(mapObj[arr[i][j-1]]);
        arr[i][j]=[...aSet.intersection(bSet)].filter(e=>e!=arr[i-1][j-1])[0];
    }
}



console.log(arr[20][20]);

arr.forEach(e=>{
console.log(e.join(","));
});
