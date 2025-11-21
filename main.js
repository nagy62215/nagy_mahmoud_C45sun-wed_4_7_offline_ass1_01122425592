const x1=Number("123") +7; //Q1
console.log(x1);

function x2(val) { //Q2
    if (!val) return"Invalid"; 
    return val;
    
}
console.log(x2(0));

const x3=[]; //Q3
for (let i = 0; i < 10; i++) {
    if(i % 2==0)continue;
    x3.push(i);

}
console.log(x3);

function x4(array) { //Q4
    return array.filter(n=> n%2 ===0) ;  
}

console.log(x4([1,2,3,4,5,6]));


function x5(arr1,arr2) { //Q5
    return[...arr1,...arr2];
    
}
console.log(x5([1,2,3],[4,5,6]));

function x6(n) { //Q6
    switch (n) {
        case 1: return"sunday";
        case 2: return"monday";
        case 3: return"tuesday";
        case 4: return"wednesday";
        case 5: return"thursday";
        case 6: return"friday";
        case 7: return"saturday";
        default: return"Invalid day number";
    }
    
}
console.log(x6(2));


function x7(array) { //Q7
    return array.map(l=> l.length)
    
}
console.log(x7(["a","ab","abc"]));


function x8(num) { //Q8
    if(num%3==0 && num%5==0) return"Divisable by both"
    if(num%3==0) return"Divisable by 3"
    if(num%5==0) return"Divisable by 5"

}
console.log(x8(15));


const x9 = n=>n*n; //Q9
console.log(x9(5));

const person =(name ,age)=>{ //Q10
    return '${name} is ${age} years old'
}
console.log(person("nagy",22));



function sum(...nums) { //Q11

    return nums.reduce((n1,n2)=>n1+n2)
}
console.log(sum(1,2,3,4,5));


function x12() { //Q12
    return new Promise((resolve ,reject) => {
         setTimeout(() => {
            resolve("success")
         }, 3000);
    });
    
}
x12().then(
    console.log
);


function x13(arr) { //Q13
    if (!arr||arr.length==0) {return undefined;
        
    } else { 
        return Math.max(...arr);
        
    }
    
}
console.log(x13([1,5,18,9,7]));




function x14(obj) { //Q14
    return Object.keys(obj);
}
const obj={
    name:"nagy",
    age:22
}
console.log(x14(obj));


function x15(str) { //Q15
    return str.trim().split(/\s+/);
    
}
console.log(x15("The quick brown fox"));

//part2
//question1
//forEash 
//هو ميثود بيشتغل مع arr بس مينفعش اعملو break لانو بيشتغل Async 
//for of
//بتشتغل على arr ,map ,set  وينفع استخدم معاها break 
// بمعنى ان لو انا عايز ارفع كذا ملف فى وقت واحد هستخدم forEash
//ولو انا عايز ارفع ملف بس بعد لما اتاكد ان الملف الى قبلو اترفع هستخدم for  of

//question2
//hoisting
//برفع ال decleration ل اول الاسكوب عن طريق ال  var فا النتيجة انو بيدينى undefined 
//ex:
//console.log(typeof a);
//var a= 6;
//TDZ
//معناها ان هو شايف انها declared بس ملهاش value زى let ,const فا بالتالى بيدينى error
//ex:
//console.log(b);
//let b= 6;

//question3
//  == يعنى الاتنين متساويين فى ال value
//=== يعنى الاتنين متساويين فى ال value و ال data type

//question4
//try catch
// باستخدمها لما يكون الكود معتمد على الى قبلو فلازم فا لازم الكود ي run سطر سطر لو وجد ان فى كود من الاكواد فى error بيوقف ال try و يدخل على طول فى catch 

//question5
//conversion
// هو انك تقوم بتحويل من number الى string او الى boolean او انك تحول من string الى boolean او العكس فى كل ما سبق
//coercion
//هى تحويلات يقوم به المحرك تلقائيا فى عمليات زى + او == 









