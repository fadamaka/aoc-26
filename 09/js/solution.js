const fs = require('fs');

const data = fs.readFileSync("input.txt", "utf8").trim().split("\n").map(s=>s.split(""));

const print = (input)=>{
    input.forEach(e=>console.log(e.join("")));
}
const init = (y, x)=>{
    const up = data[y-1]?data[y-1][x]:false;
    const down = data[y+1]?data[y+1][x]:false;
    const left = data[y][x-1];
    const right = data[y][x+1];
    return {up, down, left, right};
}

const F = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
        (right=="7"||right=="J"||right=="-")
        && (down=="L"||down=="J"||down=="|")
        && (!up||up=="#"||up=="L"||up=="J"||up=="-"||up==".")
        && (!left||left=="#"||left=="J"||left=="7"||left=="|"||left==".")
    )
        || (
            (!up||up=="#"||up=="L"||up=="J"||up=="-")
            && (!left||left=="#"||left=="J"||left=="7"||left=="|")
            && (right=="7"||right=="J"||right=="-"||right==".")
            && (down=="L"||down=="J"||down=="|"||down==".")
        );
}

const L = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
        (up=="|"||up=="7"||up=="F")
        && (right=="7"||right=="J"||right=="-")
        && (!left||left=="#"||left=="J"||left=="7"||left=="|"||left==".")
        && (!down||down=="#"||down=="F"||down=="7"||down=="-"||down==".")
    )
        || (
            (up=="|"||up=="7"||up=="F"||up==".")
            && (!left||left=="#"||left=="J"||left=="7"||left=="|")
            && (right=="7"||right=="J"||right=="-"||right==".")
            && (!down||down=="#"||down=="F"||down=="7"||down=="-")
        );
}


const J = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
        (up=="|"||up=="7"||up=="F")
        && (left=="L"||left=="F"||left=="-")
        && (!right||right=="#"||right=="L"||right=="F"||right=="|"||right==".")
        && (!down||down=="#"||down=="F"||down=="7"||down=="-"||down==".")
    )
        || (
            (up=="|"||up=="7"||up=="F"||up==".")
            && (left=="."||left=="L"||left=="F"||left=="-")
            && (!right||right=="#"||right=="L"||right=="F"||right=="|")
            && (!down||down=="#"||down=="F"||down=="7"||down=="-")
        );
}

//7
const seven = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
            (left=="L"||left=="-"||left=="F")
            && (down=="L"||down=="J"||down=="|")
            && (!up||up=="#"||up=="L"||up=="J"||up=="-"||up==".")
            && (!right||right=="L"||right=="F"||right=="#"||right=="|"||right==".")
    )
        || (
            (!up||up=="#"||up=="L"||up=="J"||up=="-")
            && (left=="L"||left=="-"||left=="F"||left==".")
            && (!right||right=="L"||right=="F"||right=="#"||right=="|")
            && (down=="L"||down=="J"||down=="|"||down==".")
        );
}
//-
const dash = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
            (left=="L"||left=="-"||left=="F")
            && (right=="7"||right=="J"||right=="-")
            && (!up||up=="#"||up=="L"||up=="J"||up=="-"||up==".")
            && (!down||down=="#"||down=="F"||down=="7"||down=="-"||down==".")
    )
        || (
            (!up||up=="#"||up=="L"||up=="J"||up=="-")
            && (left=="L"||left=="-"||left=="F"||left==".")
            && (right=="7"||right=="J"||right=="-"||right==".")
            && (!down||down=="#"||down=="F"||down=="7"||down=="-")
        );
}
//|
const pipe = (y, x) =>{
    const {up, down, left, right}=init(y, x);
    return (
            (up=="|"||up=="7"||up=="F")
            && (down=="L"||down=="J"||down=="|")
            && (!left||left=="#"||left=="J"||left=="7"||left=="|"||left==".")
            && (!right||right=="L"||right=="F"||right=="#"||right=="|"||right==".")
    )
        || (
            (up=="|"||up=="7"||up=="F"||up==".")
            && (!left||left=="#"||left=="J"||left=="7"||left=="|")
            && (!right||right=="L"||right=="F"||right=="#"||right=="|")
            && (down=="L"||down=="J"||down=="|"||down==".")
        );
}


const fill = () =>{
    let changed=0;

    for (let i=0; i<data.length; i++){
        for (let j=0; j<data[i].length; j++){
            if(data[i][j]=="."){
                if(F(i,j)){
                    data[i][j]="F";
                    changed++;
                    continue;
                }
                if(seven(i,j)){
                    data[i][j]="7";
                    changed++;
                    continue;
                }
                if(J(i,j)){
                    data[i][j]="J";
                    changed++;
                    continue;
                }
                if(L(i,j)){
                    data[i][j]="L";
                    changed++;
                    continue;
                }
                if(dash(i,j)){
                    data[i][j]="-";
                    changed++;
                    continue;
                }
                if(pipe(i,j)){
                    data[i][j]="|";
                    changed++;
                    continue;
                }
            }
        }
    }
    return changed;
}   

    while(fill()>0);

const dict= (input)=>{
    switch(input){
        case "|": return 2;
        case "-": return 3;
        case "F": return 5;
        case "7": return 7;
        case "L": return 11;
        case "J": return 13;
        default: return 0;
    }
}


let result=0;

    for (let i=0; i<data.length; i++){
        for (let j=0; j<data[i].length; j++){
            const num=dict(data[i][j]);
            const mul=(1 + i + j*1000)
            result+=num*mul;
        }
    }

console.log(result);
