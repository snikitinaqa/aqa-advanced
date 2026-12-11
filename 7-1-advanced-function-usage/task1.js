// Задачі з доманього завдання

function handleEven() {
  console.log("number is even");
}

function handleOdd() {
  console.log("number is odd");
}

function handleNum(num, ifEven, ifOdd) {
  if (num % 2 === 0) {
    ifEven();
  } else {
    ifOdd();
  }
}

handleNum(4, handleEven, handleOdd);
handleNum(7, handleEven, handleOdd);





// готовність до деплою

// function allowDeploy() {
//   console.log("✅ All tests passed. Deploy allowed;");
// }

// function blockDeploy(count) {
//   console.log(`❌ ${count} tests failed. Deploy blocked.`);
// }

// function handleTestRun(failedTests, onPass, onFail) {

//     if (failedTests < 0 || typeof failedTests !== "number") {
//         throw new Error("Invalid input");
//     } 
//   if (failedTests === 0) {
//     onPass();
//   } else {
//     onFail(failedTests);
//   }
// }

// handleTestRun(0, allowDeploy, blockDeploy);
// handleTestRun(3, allowDeploy, blockDeploy); 

// try {
//   handleTestRun(-1, allowDeploy, blockDeploy);
// } catch (error) {
//   console.error(error.message);
// }
