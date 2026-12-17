
// // // Call Stack
// function first() {
//     second();
// }

// function second() {
//     console.log('Hello');
// }

// first();



// // Callback Queue
// console.log('Start');

// setTimeout(() => {
//     console.log('Timer');
// }, 2000);

// console.log('Finish');



// // Call Stack + Callback Queue
// setTimeout(() => {
//     console.log('A');
// }, 1000);

// setTimeout(() => {
//     console.log('B');
// }, 1000);

// setTimeout(() => {
//     console.log('C');
// }, 1000);



// // Call Queue
// console.log('Start');

// setTimeout(() => {
//     console.log('A');
// }, 1000);

// console.log('Middle');

// setTimeout(() => {
//     console.log('B');
// }, 1000);

// console.log('Finish');



// 
// console.log('Start');

// setTimeout(() => {
//     console.log('Timer');
// }, 0);

// console.log('Finish');



// //
// console.log('A');

// setTimeout(() => {
//     console.log('B');
// }, 0);

// setTimeout(() => {
//     console.log('C');
// }, 0);

// console.log('D');



// 
const queue = [];

queue.push('B');
queue.push('A');
queue.push('C');

console.log(queue.shift());
console.log(queue.shift());
console.log(queue);