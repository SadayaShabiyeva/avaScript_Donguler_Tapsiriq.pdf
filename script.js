 1.for (let i = 1; i < 50; i++) {
    if (i % 2 === 0 && i % 5 === 0) {
        console.log(i);
    }
}


let i = 1;
while (i < 50) {
    if (i % 2 === 0) {
        console.log(i);
    }
    i++;
}


2.let N = 30;
for (let i = 1; i <= N; i++) {
    if (i % 2 === 0) {
        console.log(i );
    }
}

let N = 30;
let i = 1;
while (i <= N) {
    if (i % 2 === 0) {
        console.log(i);
    }
    i++;
}

3.for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

    let i = 1;
    while (i <= 100) {
        if (i % 2 === 0) {
            console.log(i);
        }
        i++;
    }

    4.let say = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            say++;
        }
    }
    console.log("tek ədədlərin sayı:", say);


let i = 1;
let say = 0;

while (i <= 100) {
    if (i % 2 === 0) {
        say++;
    }
    i++;
}
console.log("tek ədədlərin sayı:", say);


5.let cem = 0;
for (let i = 1; i <= 100; i++) {
    cem += i;
}
console.log("1-dən 100-ə qədər ədədlərin cəmi:", cem);


let cem = 0;
let i = 1;
while (i <= 100) {
    cem += i;
    i++;
}
console.log("1-dən 100-ə qədər ədədlərin cəmi:", cem);


6.let cem = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        cem += i;
    }
}
console.log("1-dən 100-ə qədər cüt ədədlərin cəmi:", cem);


let cem = 0;
let i = 1;
while (i <= 100) {
    if (i % 2 === 0) {
        cem += i;
    }
    i++;
}
console.log("1-dən 100-ə qədər cüt ədədlərin cəmi:", cem);


let cem = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        cem += i;
    }
}
console.log("1-dən 100-ə qədər tək ədədlərin cəmi:", cem);


let cem = 0;
let i = 1;
while (i <= 100) {
    if (i % 2 !== 0) {
        cem += i;
    }
    i++;
}
console.log("1-dən 100-ə qədər tək ədədlərin cəmi:", cem);


let butun=0;
let cut=0;
let tek=0;
for(let i=1; i<=100; i++){
    butun++;

    if(i%2===0){
        cut++;
    } else {
        tek++;
    }
}
console.log("Bütün ədədlərin sayı:", butun);
console.log("Cüt ədədlərin sayı:", cut);
console.log("Tək ədədlərin sayı:", tek);


let butun=0;
let cut=0;
let tek=0;
let i=1;
while(i<=100){
    butun++;
    if(i%2===0){
        cut++;
    } else {
        tek++;
    }
    i++;
}
console.log("Bütün ədədlərin sayı:", butun);
console.log("Cüt ədədlərin sayı:", cut);
console.log("Tək ədədlərin sayı:", tek);

