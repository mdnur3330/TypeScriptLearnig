type Vahecal = {
    car: string;
    bus: string;
    bike: string;
}

type myVahecal = "car" | "bus" |"bike" ;
type yourVahecal = keyof Vahecal;

const ourVahecal: yourVahecal = "car"


const newVahecal = {
    name: "nurlaom",
    id: 4324,
    location: "barisal"
}
const newVahecal6 = {
    name: "nurlaom",
    id: 4324,
    location: "barisal",
    nid: "436t54"
}

interface iyvahek {
    name: string;
    id: number;
    location: string
}

const myName = newVahecal["name"];
const myID = newVahecal["id"];
const myLocation = newVahecal["location"]

const vahecalwithKey = <T>(obg: T, key: keyof T)=>{
    return obg[key]
}

const result2 = vahecalwithKey(newVahecal6, "nid")
console.log(result2);