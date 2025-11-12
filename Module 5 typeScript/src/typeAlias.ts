// type User5 ={
//     name: string;
//     id: number;
//     location: string;
//     dokan: string;
// }

// const buyer : User5= {
//     name: "hamim",
//     id: 23,
//     location: "hathazari",
//     dokan: "kasipur"
// }

// const buyer1: User5 = {
//     name:  "akram",
//     id: 45,
//     location: "kasempur",
//     dokan: "jahangir"
// }

type Finds = (v1:number,v2:number)=> number;

const faind:Finds = (v1, v2)=>{
    return v1 + v2
}
const result = faind(12,34)


const sum:Finds = function(v1,v2){
 return v1 - v2
}
const result2 = sum(13,45)