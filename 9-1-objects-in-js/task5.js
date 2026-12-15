

const users = [
    { name: "Alice", age: 25, email: "alice@example.com" },
    { name: "Bob", age: 30, email: "bob@example.com" },
    { name: "Charlie", age: 35, email: "charlie@example.com" }
];

for (const { name, age, email } of users) {
    console.log(`Name: ${name}, Age: ${age}, Email: ${email}`);
}