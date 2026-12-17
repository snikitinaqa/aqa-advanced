
// function repeatedly executed every 2 seconds infinitely
// function sayHello() {
//     console.log('Hello!');
// }

// setInterval(sayHello, 2000);



// function canceled by clearInterval() immediately after being called by setInterval()
// function sayGoogbye() {
//     console.log('Googbye!');
// }

// const intervalId = setInterval(sayGoogbye, 2000);
// clearInterval(intervalId);



// function repeatedly executed every 2 seconds until canceled by clearInterval() after 10 seconds
function sayThanks() {
    console.log('Thanks!');
}

const intervalId = setInterval(sayThanks, 2000);
setTimeout(() => {
    clearInterval(intervalId);
}, 10000);