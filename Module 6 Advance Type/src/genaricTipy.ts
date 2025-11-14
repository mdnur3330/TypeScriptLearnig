interface Muajjin<T,V,B=null> {
    name: string;
    id: string;
    location: string;
    responsibility: T;
    vahecal: V;
    getCute?: B;
}

interface vahecal {
    baike: string;
    price: string
}
interface vahecal1 {
    car: string;
    parses: string;
    shoplocatio: string;
}
interface responsibility {
    [index: number]: string
}

const muajjin: Muajjin<responsibility,vahecal> = {
    name: "mijan",
    id: "ig-214",
    location: "jatrabari",
    responsibility: ["swepe","cline",'lead salah'],
    vahecal: {
        baike: "honda",
        price: "345674"
    },
    getCute: null,
}

const muajjin3: Muajjin<responsibility,vahecal1,{Cute: boolean} > = {
    name: "mijan",
    id: "ig-214",
    location: "jatrabari",
    responsibility: ["swepe","cline",'lead salah'],
    vahecal: {
       car: "hondai",
       parses: "434-543",
       shoplocatio: "Dhaka"
    },
    getCute: {
        Cute: true,
    },
}