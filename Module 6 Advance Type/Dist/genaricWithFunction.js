"use strict";
const createBoolean = (v1, v2) => [v1, v2];
const res = ["rahat", "naem"];
const ong = [
    { name: "add" }
];
const result = createBoolean(res, ong);
const allStudentWithID = (studentInfo) => {
    return Object.assign({ BatchName: "Next Lavel 6" }, studentInfo);
};
const student1 = {
    name: "Arman",
    destic: "Gopalganj",
    id: "34-dss",
    location: "jatrabari",
    class: "nahbefmir",
    nid: 453335
};
const nur = {
    name: "Nur alom",
    id: "443-le",
    location: "babuganj",
    class: "eter",
    nid: 4435
};
const result3 = allStudentWithID(student1);
console.log(result3);
