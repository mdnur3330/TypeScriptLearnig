// const isManeEnaf = "jawa ucet";


// const goToHazz = isManeEnaf ? "go to hazz must": " Tk hole jabo";
// const goToHazz1 = isManeEnaf ?? "Tk hole jabo"

// console.log({
//     goToHazz,
//     goToHazz1
// });


const sofi: {
    name: string,
    id: number;
    location?: string;
} = {
 name: "nahid",
 id:45,
 location:"jr"
}

const ls = sofi?.location
console.log(ls);