type GenaricArr<T> = Array<T>

const frands: GenaricArr<string> = ["rahat", "ratul","irfan"]
const theacherID: GenaricArr<number> = [231,4,5,6,343,2];
const isMarraed: GenaricArr<boolean> = [true, false]



const genaric: GenaricArr<{name:string, id: string, location?: string}>  = [{
    name: "asasdul",
    id: "eier-35",
},
{
    name: "asd",
    id: "4t54",
    location: "num"
}]