// type Usa = "Thacher"| "Student" | "Staf"

// const Greet = (role:Usa)=>{
//     if(role === "Thacher"){
//         return `Welcome Dear ${role}`
//     }else if( role === "Student"){
//         return `Hello My Dear ${role}`
//     }else{
//         return `Ato Dere Kano vi ${role}`
//     }
// }
// const result12 = Greet("Student")
// console.log(result12);


type Student = {
    id: string;
    location: string;
    price: number;
}
type Thacher = {
    id: string;
    location: string;
    subject: string[];
    hour: number;
}


const RatulMollik : Student = {
    id: "43",
    location: "bagmara",
    price: 46456,
}

const abulKalam : Thacher = {
    id: '45',
    location: "Baherchor",
    subject: ["bangla", "math", "englis"],
    hour: 32
}

const NurAlom : Thacher & Student = {
    id: '43',
    location: "Rahutkati",
    subject: ["arabic"],
    hour: 433,
    price: 456,
}

console.log(NurAlom, RatulMollik, abulKalam);