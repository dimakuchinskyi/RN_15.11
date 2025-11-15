function sum(a: string, b:number){ return a + b;}
console.log(sum("5", 10));

// T[] Array<T> [number, string] - масиви і кортежі
// | - об'єднання & - перетин
// as const
//typeof in instanceof null


// примітиви
let age: number = 25;
let nameU: string = "Dmitro";
let ok: boolean = true;

// масиви і кортежі
let nums1: number[] = [1,2,3,4,5];
let nums2: Array<number> = [1,2,3,4,5];
const ro:readonly number[] = [1,2]

const entry:[number,string] = [200, "ok"];

// Union
type Size = "sm" | "md" | "lg";
let s:Size = "md";

interface BaseUser{
    id: number;
    name: string;
    readonly createdAt: Date;
    isAdmin?: boolean; // optional
}

// type Entity={id: number}
// interface Users extends Entity{
//     name:string
// }

interface Entity {
    id: string;
}

type Timesstamped = {
    createdAt: Date;
    updatedAt: Date;
}

type Model = Entity & Timesstamped;
interface User extends Model{
    name: string;
}