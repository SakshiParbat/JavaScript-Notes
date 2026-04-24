//1. For Loop
for(let i=1; i<101; i++){
    console.log(i);
}

//2. While Loop
let i = 1;
while(i < 32){
    console.log(i);
    i++;
}

//3. Do..While Loop
let j = 1;
do{
    console.log(j);
    j++;
}
while(j < 20)

//4. Break Statement
for(let k=1; k<201; k++){
    console.log(k);
    if(k===32){
        break;
    }
}

//5. Continue Statement
for(let m=1; m<201; m++){
    if(m===32){
        continue;
    }
    console.log(m);
}