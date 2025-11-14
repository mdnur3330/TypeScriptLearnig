
const createBoolean = <X,Y>(v1: X, v2: Y) => [v1,v2]



const res = ["rahat", "naem"];
const ong= [
    {name: "add"}
]

const result = createBoolean(res, ong)
// console.log(result);

interface mustHave  {location: string; class: string; nid: number}
const allStudentWithID = <T extends mustHave >(studentInfo: T)=>{
    return {
        BatchName: "Next Lavel 6",
        ...studentInfo
    }
}

const student1 = {
    name: "Arman",
    destic:"Gopalganj",
    id: "34-dss",
    location: "jatrabari",
    class: "nahbefmir",
    nid: 453335
}

const nur = {
    name: "Nur alom",
    id: "443-le",
    location: "babuganj",
    class: "eter",
    nid: 4435
}


const result3 = allStudentWithID(student1)
console.log(result3);