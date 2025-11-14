type a = null;
type b = null;

type c = a extends null ? boolean : string;
type d = b extends undefined? number : string;

type chack = c | d 
let i:chack = "rahat";




type Vaheval = {
    bike : string;
    car : string;
    ship : string;
}

type Vaheval2<T> = T extends keyof Vaheval ? true : false

type Vaheval5 = Vaheval2<"bike">