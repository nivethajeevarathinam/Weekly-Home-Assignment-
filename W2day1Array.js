
// Array Methods

let numbers = [10, 20, 30, 40, 50];

// 1. push()
numbers.push(60);
console.log(numbers);

// 2. pop()
numbers.pop();
console.log(numbers);

// 3. shift()
numbers.shift();
console.log(numbers);

// 4. unshift()
numbers.unshift(5);
console.log(numbers);

// 5. includes()
console.log(numbers.includes(30));

// 6. indexOf()
console.log(numbers.indexOf(40));

// 7. join()
console.log(numbers.join(","));

// 8. reverse()
numbers.reverse();
console.log(numbers);

// 9. sort()
numbers.sort((a, b) => a - b);
console.log(numbers);
