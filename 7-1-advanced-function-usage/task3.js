//приклад з домашнього завдання

function divide(numerator, denominator) {
  if (denominator === 0) {
    throw new Error("Division by zero is not allowed");
  }
  if (typeof numerator !== "number" || typeof denominator !== "number") {
    throw new Error("Invalid input");
  }
  return numerator / denominator;
}

function runSafely(action) {
  try {
    console.log(action());
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Робота завершена");
  }
}

runSafely(function () { return divide(10, 3); });
runSafely(function () { return divide(1, 0); });
runSafely(function () { return divide("string", 2); });
runSafely(function () { return divide(2, "string"); });





// //адаптація функції для перевірки пароля

// // мінімум 8 символів;
// // максимум 20 символів;
// // хоча б одна цифра;
// // хоча б одна літера;
// // хоча б одна велика літера (uppercase);
// // хоча б одна маленька літера (lowercase);
// // хоча б один спецсимвол (!@#$% тощо).


// function validatePassword(password) {

//     if (password.length < 8) {
//         throw new Error("Password must be at least 8 characters long");
//     }
//     if (password.length > 20) {
//         throw new Error("Password must be at most 20 characters long");
//     }
//     if (!/[0-9]/.test(password)) {
//         throw new Error("Password must contain at least one digit");
//     }
//     if (!/[a-zA-Z]/.test(password)) {
//         throw new Error("Password must contain at least one letter");
//     }
//     if (!/[A-Z]/.test(password)) {
//         throw new Error("Password must contain at least one uppercase letter");
//     }
//     if (!/[a-z]/.test(password)) {
//         throw new Error("Password must contain at least one lowercase letter");
//     }
//     if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
//         throw new Error("Password must contain at least one special character");
//     }
//     return true;
// }

// function runTest(testName, testFn) {
//     try {
//         testFn();
//         console.log(`✅ PASS: ${testName}`);
//     }
//     catch (error) {
//         console.log(`❌ FAIL: ${testName} error: ${error.message}`);
//     }
//     finally {
//         console.log("test finished");
//     }

// }

// runTest("Valid password", function () { validatePassword("Qwertyuiop1234@"); });
// runTest("Short password", function () { validatePassword("Qw1@"); });
// runTest("Too long password", function () { validatePassword("Qwertyuiop1234567890@"); });
// runTest("No digit", function () { validatePassword("Qwertyuiop@"); });
// runTest("No letter", function () { validatePassword("12345678@"); });
// runTest("No uppercase letter", function () { validatePassword("qwertyuiop1234@"); });
// runTest("No lowercase letter", function () { validatePassword("QWERTYUIOP1234@"); });
// runTest("No special character", function () { validatePassword("Qwertyuiop1234"); });