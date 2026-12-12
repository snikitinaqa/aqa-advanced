

const numbersList = [1,10,14,2,4,5,43,34]
const numbersListCopy = [...numbersList];

const sortedNumbers = numbersListCopy.sort((a, b) => a - b);

console.log('original', numbersList);
console.log('sorted', sortedNumbers);