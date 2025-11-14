"use strict";
// enum Nur {
//     name = "nur alom",
//     id = 34545,
//     location = "loca"
// }
const Nur = {
    Admin: "Admin",
    Edater: "Edater",
    Vewar: "Vewar"
};
const TestEnum = (v1) => {
    if (v1 === Nur.Admin || v1 === Nur.Vewar) {
        return ["Hello banglades"];
    }
};
const result6 = TestEnum(Nur.Admin);
console.log(result6);
