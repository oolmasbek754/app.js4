// Array methods 2 
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1];

// find - shartni bajaruvchi birinchi elementni qaytaradi (boshida)
console.log(arr.find(el => el > 5));

// findLast - shartni bajaruvchi birinchi elementni qaytaradi (oxirida)
console.log(arr.findLast(el => el > 5));

// findIndex - elementlarning indexlari qaytaradi (boshida)
console.log(arr.findIndex(el => el == 6));

//findLastIndex
console.log(arr.findLastIndex(el => el > 5));

//indexOff
console.log(arr.indexof(12));

//LastIndexoff
console.log(arr.indexOf(1));
//isArray
let myVar={} //object
const num =1 // number
//filter - shart asosida elementlarni saralaydi 
console.log(arr.filter(el => el > 5));

//map 
const newArr = arr.map(el => el * 2)
console.log(newArr);

// every - array elementlarining hammasi shartni bajara olishi kerak (boolean)
console.log(arr.every(el => el>0));

//some-array  elementlarining kmaida  bittasi shartni bajara olishi kerak (boolean)
console.log(arr.some(el =>el >10));

//forEach-array elementlarining  har biri uchun  ma'lum shart bajaradi

let even =[]
let odd=[]

arr.forEach((el, index, arr) =>{
 console.log(el **2);
})

if (el % 2 == 1){
    odd.push(el)
}else {
    even.push (el)
}

console.log(even);
console.log(odd);
