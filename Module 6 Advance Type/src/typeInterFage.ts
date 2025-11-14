type User = {
    name: string;
    id: number;
    location: string;
} 

interface IUser {
    name: string;
    id: number;
    location: string;
}


type Role= {
    role: "Admin"|"Modaretor"
}

interface IuserWithRole extends IUser {
    role: "admin" | "aditor"
}

type UserWithRole = IUser & Role

const user : IuserWithRole= {
    name:"name is nur alom",
    id: 446,
    location: "babuganj barsal",
    role: "aditor"
}


type arr = string[]
interface Iarr {
    [index: number]: string
}

const arr:Iarr = ["Nur alom", "abdur rahman","hasib"]

type sum = (num1:number, num2: number)=> number;
interface Isum {
    (num1:number, num2: number) : number; 
}


const add: sum = (num1, num2)=>{
    return num1 + num2
}
