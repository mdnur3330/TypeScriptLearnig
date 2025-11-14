"use strict";
const ourVahecal = "car";
const newVahecal = {
    name: "nurlaom",
    id: 4324,
    location: "barisal"
};
const newVahecal6 = {
    name: "nurlaom",
    id: 4324,
    location: "barisal",
    nid: "436t54"
};
const myName = newVahecal["name"];
const myID = newVahecal["id"];
const myLocation = newVahecal["location"];
const vahecalwithKey = (obg, key) => {
    return obg[key];
};
const result2 = vahecalwithKey(newVahecal6, "nid");
console.log(result2);
