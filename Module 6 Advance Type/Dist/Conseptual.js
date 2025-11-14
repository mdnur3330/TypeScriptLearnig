"use strict";
const hamim = ["jamat", "bnp", 53];
const cupol = ["aysah", "Mosiur", 45];
var CAR;
(function (CAR) {
    CAR[CAR["Bas"] = 0] = "Bas";
    CAR[CAR["Tempu"] = 1] = "Tempu";
    CAR[CAR["Cng"] = 2] = "Cng";
})(CAR || (CAR = {}));
const addCar = (vahecal) => {
    if (vahecal === CAR.Bas || vahecal === CAR.Cng) {
        return true;
    }
};
const result32 = addCar(CAR.Bas);
