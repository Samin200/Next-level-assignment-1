# The Four Pillars of OOP in TypeScript

## Introduction
Object-Oriented Programming (OOP) provides a way of organizing the codebase within complex software systems. TypeScript supports OOP through classes, inheritance, and access modifiers. Now let us discuss four pillars of OOP, including inheritance, polymorphism, abstraction, and encapsulation.

## Body
### Inheritance
Code reuse through inheritance of one class into another:
```ts
class Person {
  constructor(public name: string) {}
}

class Student extends Person {
  grade: string;
}
Polymorphism
Same method name, but different implementations:

ts
class Animal {
  speak() {
    console.log("Some sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Woof!");
  }
}
Abstraction
Method is defined in the parent class, but not implemented there:

ts
abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
  area() {
    return Math.PI * 2;
  }
}
Encapsulation
Keep implementation details hidden from public API:

ts
class BankAccount {
  private balance = 0;

  deposit(amount: number) {
    this.balance += amount;
  }
}
Conclusion
Four principles of OOP are helpful for managing TypeScript projects effectively.