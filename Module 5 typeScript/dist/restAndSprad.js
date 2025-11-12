"use strict";
// const hefz = ["mejan","walid","abdur rahim","maruf","mahmud"]
// const qawmi = ["golam","ismael","talha"];
// const univarsityt = ["akram","khalid","asraf"];
// hefz.push(...univarsityt)
// console.log(hefz);
const user2 = {
    name: "ratul",
    age: 678,
    location: "natullah",
};
const user1 = {
    name: "Md Rahul",
    age: 345,
    location: "brisal",
};
const Hamim = {
    user2,
    user1,
};
console.log(Hamim);
const greate = (...geast) => {
    for (let i = 0; i < geast.length; i++) {
        console.log(`Hello welcome ${geast[i]}`);
    }
};
greate("ratul", "mujib", "ataur");
