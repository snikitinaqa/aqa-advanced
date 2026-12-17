
// function without delay executed immediately after being called by sayHello()
function sayHello() {
    console.log('Hello!');
}

sayHello();

// function with delay executed after 2 seconds by setTimeout()
function sayGoodbye() {
    console.log('Goodbye after 2 seconds!');
}
setTimeout(sayGoodbye, 2000);


// function with delay executed after 2 seconds by setTimeout() using an anonymous function
    function sayThanks() {
    console.log('Thanks after 3 seconds since the start!');
}

console.log('Start');

setTimeout(sayThanks, 3000);

console.log('Finish');

// function with canceled delay
function sayCongratulations() {
    console.log('Congratulations!');
}

const timerId = setTimeout(sayCongratulations, 3000);

clearTimeout(timerId);

// calling function after canceling the delay
sayCongratulations();