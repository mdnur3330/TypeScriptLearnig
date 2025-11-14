type Product = {
    name: string;
    id: number;
    price: number;
    sku: string;
    des: string;
    color: string;
    quentity?: number;
}

type ProductPek = Pick<Product,"id"| "price" | "sku">
type productOmit = Omit<Product,"name"|"color"|"id">
type producRedOnly = Readonly<Product>
type productRequird = Required<Product>
type productPartile = Partial<Product>


const obj: Object = {}

const objj: Record<string,unknown> = {}