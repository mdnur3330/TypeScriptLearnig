"use strict";
const buyIt = (input) => {
    if (typeof input === "number") {
        const descount = input * 0.5;
        console.log(input, "descount " + descount);
    }
    else if (typeof input === "string") {
        const descount = input.split(" ")[0];
        const result = Number(descount) * 0.5;
        console.log(descount, "descount " + result);
    }
    else {
        console.log("wring input");
    }
};
buyIt(234);
buyIt("4654 tk");
buyIt(null);
