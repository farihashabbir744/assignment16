// Question 1

var multidimensionalArray = [];

// Question 2

let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1],
];
for (let i = 0; i < matrix.length; i++) {
    console.log(matrix[i]);
}
// Question 3
let numeric =[1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for(let i = 0; i< numeric.length; i++ ){
  console.log(numeric[i]);
}

// Question 4
let number = prompt("Enter a number to show its multiplication table");
let length = prompt("Enter length multipication table");
document.write(`Multiplication Table of ${number} (up to ${length})`);
for (let i = 1; i <= length; i++) {
    document.write(`${number} x ${i} = ${number * i} {</br>}`);
}


// Question 5
let fruits =['apple', 'banana', 'mango', 'orange', 'strawberry'];
console.log(fruits);
console.log('Element at index 0 is apple');
console.log('Element at index 1 is banana');
console.log('Element at index 2 is mango');
console.log('Element at index 3 is orange');
console.log('Element at index 4 is strawberry');

// Question 6

let counting = [1, 2,3,4,5,6,7,8,9,10,11,12,13,14,15];
let reversecounting = [10,9,8,7,6,5,4,3,2,1];
let even = [0,2,4,6,8,10,12,14,16,18,20];
let odd =[1,3,5,7,9,11,13,15,17,19];
let series =['2k' ,'4k','6k','8k','10k','12k','14k','16k','18k','20k' ];
document.write('counting:' + '<br>')
document.write(counting +"<br>");
document.write('reversecounting:' + '<br>')
document.write(reversecounting +'<br>');
document.write('even:' + '<br>')
document.write(even +'<br>');
document.write('odd:' + '<br>')
document.write(odd + '<br>');
document.write('series:' + '<br>')
document.write(series +'<br>');


// Question 7
let A =['cake','apple pie','cookie','chips','patties'];
let b = prompt("Welcome to ABC Bakery.What do you want to order sir/ma'am?");
for(let i = 0; b.length; i++){
    if(A[i]==cookie){
        console.log("cookie is available at index 2 in our bakery")
    }else(A[i] + " We are sorry. pastery is not available in our bakery")
}


// Question 8
let Arrayitems =[24,53,78,91,12];
console.log(Arrayitems)
for(let i = 0; Arrayitems.length; i++){
}if(Arrayitems[i] >=91){
        console.log(" The largest number is "+ Arrayitems[i] )
}


// Question 9
let Array = [24, 53,78,91,12];
console.log(Array)
for(let i = 0; Array.length; i++){
}if(Array[i] >=12){
        console.log(" The smallest number is "+ Array[i] )
}

// Question 10
document.write(`Multiplication Table of ${5} (up to ${100})`);
for (let i = 1; i <= 100; i++) {
    document.write(`${5} x ${i} = ${5* 100} {</br>}`);
}


