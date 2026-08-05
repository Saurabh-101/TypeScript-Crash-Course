// console.log('Hello World');
let age: number = 20;

// console.log(age);


const enum Test {Test01 = 2, Test02, Test03}; //pascal case

let test: Test = Test.Test02;

// console.log(test);

function calculateTax(income: number, taxYear?:number): number{

    let x = 10;
    if(income> 10_000)
        return income * 1.5;

    return income*2;

}

// console.log(calculateTax(11_000));

let objTest: {
    readonly id: number,
    name: string,
    fax?: string, //optional
    retire: (date: Date)=> void
} = {
    id: 1,
    name: 'Saurabh',
    retire: (date: Date)=>{
        return date
    }

};


// console.log(objTest);
// console.log(objTest.retire(new Date("2026/02/12")));

// using type alias

type GenericObj = {
    id: number,
    name: string,
    taxesApplied?: boolean,
    func: (petName: string)=> void 
}

let testObj01: GenericObj={
    id: 10,
    name: "Saurabh",
    taxesApplied: true,
    func:(petName:string)=>{
        return petName;
    }
}

// console.log(testObj01);


function kgToGrams(weight : number | string) : number{

    if(typeof weight === 'number' ){
        return weight*1000;
    }

    return parseFloat(weight)*1000;

}

// console.log(kgToGrams(2.2));

// console.log(kgToGrams("3.2"));

type Draggable = {
    drag: () => void
}

type Resizeable = {
    resize: () => void
}

type UIWidget = Draggable & Resizeable; // Intersection type

let textBox : UIWidget = {
    drag: () => {},
    resize: () => {}
}


// Literal (exact, specific);

type Metric = 'cm' | 'm' | 'km';

let distUnit : Metric = 'km' //valur other than specified in the Metric type will throw error;

function printText(text : string | null){

    if(text)
        console.log(text);
    else
        console.log('Hello World!!');

}

// printText(null);

type Employee = {
    date_of_birth: Date
}

function getEmp(id:number) : Employee | null | undefined {

    return id===0 ? null : {date_of_birth: new Date()};

}

let emp = getEmp(1);

// if(emp !== null && emp !== undefined)
//     console.log(emp.date_of_birth);

console.log(emp?.date_of_birth?.getFullYear()); //Optional Chaining

