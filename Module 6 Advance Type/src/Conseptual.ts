const hamim: [string,string,number]= ["jamat","bnp",53]
const cupol:[string,string,number] = ["aysah","Mosiur",45]

// enum CAR {
//     Bas,
//     Tempu,
//     Cng
// } 

const CAR = {
    Cng: "Cng",
    Bas: "Bas",
    Tempu: "Tempu"
}as const

const addCar = (vahecal: keyof typeof CAR)=>{
    if(vahecal === CAR.Bas || vahecal === CAR.Cng){
        return true
    }
}
const result32 = addCar(CAR.Bas)
