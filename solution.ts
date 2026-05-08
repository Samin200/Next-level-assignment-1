// Problem 1

function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter((n) => n % 2 === 0);
}

const evenNumbers = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evenNumbers);

// Problem 2

function reverseString(str: string): string {
    return str.split('').reverse().join('');
}
    
const reversed = reverseString('typescript');
console.log(reversed);

// Problem 3        

// Union is basically either/or . It allows us to define a type that can be one of several types.

type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") return "String";
  return "Number";
}


console.log(checkType('Hello'));
console.log(checkType(42)); 

// Problem 4

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

type User = {
    id: number;
    name: string;
    age: number;
}

const user1: User = {
    id: 1,
    name: 'Alice',
    age: 30
};

const userName = getProperty(user1, 'name');
console.log(userName);

// Problem 5

type Book = {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return { ...book, isRead: true };
}


const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
console.log(toggleReadStatus(myBook));


// Problem 6

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student = new Student("Alice", 20, "A");
console.log(student.getDetails());


//problem 7

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter(num => arr2.includes(num));
}
 
const array1 = [1, 2, 3, 4, 5];
const array2 = [4, 5, 6, 7, 8];
console.log(getIntersection(array1, array2));