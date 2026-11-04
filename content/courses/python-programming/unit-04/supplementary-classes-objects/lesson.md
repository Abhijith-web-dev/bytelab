# Python Classes and Objects: Complete Student Notes

> **Beginner to University Examination Preparation Guide**  
> *Foundational Object-Oriented Programming (OOP) in Python: blueprints, instances, constructors (`__init__`), object reference (`self`), attributes, methods, dunder methods, class vs. instance data, common error debugging, exam Q&A, and practice programs.*

---

## 📑 Table of Contents

- [1. Introduction to Object-Oriented Programming (OOP)](#1-introduction-to-object-oriented-programming-oop)
- [2. What is a Class?](#2-what-is-a-class)
- [3. What is an Object?](#3-what-is-an-object)
- [4. Attributes and Methods](#4-attributes-and-methods)
- [5. What is `__init__()`?](#5-what-is-__init__)
- [6. What is `self`?](#6-what-is-self)
- [7. Complete Dog Class Example](#7-complete-dog-class-example)
- [8. Real-World Example: Cat](#8-real-world-example-cat)
- [9. Real-World Example: Student](#9-real-world-example-student)
- [10. Real-World Example: Car](#10-real-world-example-car)
- [11. What if We Do Not Define `__init__()`?](#11-what-if-we-do-not-define-__init__)
- [12. Default Values in `__init__()`](#12-default-values-in-__init__)
- [13. Instance Attributes and Class Attributes](#13-instance-attributes-and-class-attributes)
- [14. Special Methods (Dunder Methods)](#14-special-methods-dunder-methods)
- [15. Keywords, Functions and Symbols Used in Class Programs](#15-keywords-functions-and-symbols-used-in-class-programs)
- [16. Three Common Method Types](#16-three-common-method-types)
- [17. Accessing and Modifying Object Attributes](#17-accessing-and-modifying-object-attributes)
- [18. Multiple Objects from One Class](#18-multiple-objects-from-one-class)
- [19. Common Errors and Mistakes](#19-common-errors-and-mistakes)
- [20. Function vs Method](#20-function-vs-method)
- [21. Short Exam Answers](#21-short-exam-answers)
- [22. Important Differences for Exams](#22-important-differences-for-exams)
- [23. Practice Programs with Solutions](#23-practice-programs-with-solutions)
- [24. Final Revision Program](#24-final-revision-program)
- [25. Important Points to Remember](#25-important-points-to-remember)

---

# 1. Introduction to Object-Oriented Programming (OOP)

Python supports **Object-Oriented Programming (OOP)**. OOP organizes a program using **classes** and **objects**. It represents real-world entities by combining two core ingredients:

- **Attributes**: Data, properties, or state information about an object.
- **Methods**: Actions, functions, or behaviours that an object can perform.

```mermaid
graph TD
    A["Real-World Entity (Object)"] --> B["Attributes (Data / State)"]
    A --> C["Methods (Actions / Behaviour)"]
    B --> D["name, age, brand, balance"]
    C --> E["bark(), display(), accelerate()"]
```

### Real-World Examples

| Entity | Attributes (State / Characteristics) | Methods (Actions / Behaviours) |
| :--- | :--- | :--- |
| **Dog** | `name`, `age`, `breed`, `color` | `bark()`, `eat()`, `sleep()` |
| **Cat** | `name`, `color`, `age` | `meow()`, `sleep()`, `play()` |
| **Car** | `brand`, `color`, `speed` | `start()`, `accelerate()`, `stop()` |
| **Student** | `name`, `roll_no`, `marks` | `study()`, `display_details()`, `check_result()` |

> [!NOTE]
> Main OOP pillars include **Classes**, **Objects**, **Encapsulation**, **Inheritance**, **Polymorphism**, and **Abstraction**. This foundational lesson focuses specifically on **Classes, Objects, Attributes, Methods, `__init__()`, and `self`**.

---

# 2. What is a Class?

A **class** is a blueprint, template, or design used to create objects.

Think of an architect's house plan:
- The house blueprint describes room dimensions, door placements, and wiring.
- The blueprint itself is **not** a physical house you can live in.
- Builders can use that single blueprint to construct dozens of distinct houses.

Similarly, a `Dog` class defines what data and actions every dog will have, but the class itself is not an actual dog.

### Syntax

```python
class ClassName:
    # Attributes and methods
    pass
```

### Example

```python
class Dog:
    pass
```

- `class` is the Python keyword used to define a class.
- `Dog` is the identifier name of the class (by PEP 8 convention, use PascalCase).
- The colon `:` starts the indented class body.
- `pass` is a placeholder null statement. It performs no operation, allowing an empty class body without raising a `SyntaxError`.

---

# 3. What is an Object?

An **object** is an instance created from a class. We instantiate an object by calling the class name followed by parentheses:

```python
class Dog:
    pass

dog1 = Dog()
dog2 = Dog()

print(dog1)
print(dog2)
```

**Sample Output:**
```text
<__main__.Dog object at 0x7f8b9a10>
<__main__.Dog object at 0x7f8b9a48>
```

- `Dog` is the class blueprint.
- `dog1` and `dog2` are two distinct, independent objects residing at different heap memory addresses.
- Both objects follow the structure defined by the `Dog` class.

### Class vs. Object Summary

| Aspect | Class | Object |
| :--- | :--- | :--- |
| **Nature** | Blueprint or template | Concrete instance created from a class |
| **Role** | Defines attributes and methods | Stores its own instance data and executes methods |
| **Creation** | Defined using `class ClassName:` | Created by calling `ClassName()` |
| **Example** | `class Dog:` | `dog1 = Dog()`, `dog2 = Dog()` |

> [!IMPORTANT]
> **Exam Definition:**  
> A **class** is a user-defined blueprint that groups data and functions together.  
> An **object** is an individual instance of a class that occupies memory and maintains its own state.

---

# 4. Attributes and Methods

- **Attributes** are variables associated with a class or object. They store state information. For a dog, attributes may include `name`, `age`, `breed`, and `color`.
- **Methods** are functions defined inside a class body. They define behavior. For a dog, methods may include `bark()`, `eat()`, and `sleep()`.

```python
class Dog:
    def bark(self):
        print("The dog is barking")

dog1 = Dog()
dog1.bark()
```

**Output:**
```text
The dog is barking
```

**Explanation:**
- `bark()` is an instance method defined inside `Dog`.
- `dog1.bark()` invokes that method through the object using dot notation.
- Python automatically passes `dog1` into the `self` parameter behind the scenes.

---

# 5. What is `__init__()`?

`__init__()` is a special initialization method that Python calls **automatically** whenever a new object is created from a class. It is used to assign initial values to an object's attributes.

> [!NOTE]
> In beginner explanations, `__init__()` is commonly referred to as the **constructor**. More precisely in Python's data model:
> - `__new__()` creates the object instance in memory.
> - `__init__()` initializes the object's attributes with data.

### Why Do We Need `__init__()`?

Suppose we want three dogs:
- Tommy, age 3
- Bruno, age 5
- Rocky, age 2

Without `__init__()`, we would have to assign attributes manually after creating each object:

```python
class Dog:
    pass

dog1 = Dog()
dog1.name = "Tommy"
dog1.age = 3

dog2 = Dog()
dog2.name = "Bruno"
dog2.age = 5

print(dog1.name, dog1.age)
print(dog2.name, dog2.age)
```

While this works, it is tedious, repetitive, and error-prone. If someone forgets to set `dog3.age`, the program crashes later with an `AttributeError`. `__init__()` makes initialization structured, guaranteed, and consistent.

### Syntax

```python
class ClassName:
    def __init__(self, parameter1, parameter2):
        self.attribute1 = parameter1
        self.attribute2 = parameter2
```

### Example: Dog Initializer

```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

dog1 = Dog("Tommy", 3)
dog2 = Dog("Bruno", 5)

print(dog1.name)
print(dog1.age)
print(dog2.name)
print(dog2.age)
```

**Output:**
```text
Tommy
3
Bruno
5
```

### Step-by-Step Execution:
1. `class Dog:` defines the class blueprint.
2. `def __init__(self, name, age):` defines the initializer method.
3. `self` refers to the new object currently being created.
4. `name` and `age` are parameters that receive arguments passed inside parentheses.
5. `self.name = name` creates the attribute `name` on the object and stores the value.
6. `self.age = age` creates the attribute `age` on the object and stores the value.
7. `Dog("Tommy", 3)` creates and initializes object 1.
8. `Dog("Bruno", 5)` creates and initializes object 2 with separate values.

> [!TIP]
> You **never** call `__init__()` directly like `dog1.__init__()`. Python automatically triggers it when you write `Dog("Tommy", 3)`.

---

# 6. What is `self`?

`self` is the conventional first parameter of any instance method. It represents the **current object** on which the method is called. It allows the method to access or modify that specific object's attributes and call other instance methods.

> [!IMPORTANT]
> **Is `self` a Python keyword?**  
> **NO!** `self` is not a reserved Python keyword (unlike `this` in Java or C++). It is a universal naming convention. You could technically name it `this` or `ptr`, but using anything other than `self` violates PEP 8 and standard Python practice.

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(self.name, "is barking")

dog1 = Dog("Tommy")
dog2 = Dog("Bruno")

dog1.bark()
dog2.bark()
```

**Output:**
```text
Tommy is barking
Bruno is barking
```

### How Python Translates Method Calls:
When you write:
```python
dog1.bark()
```
Python converts it under the hood into:
```python
Dog.bark(dog1)
```
- In `dog1.bark()`, `self` points to `dog1`.
- In `dog2.bark()`, `self` points to `dog2`.

### Why `self.name = name`?
The two names have fundamentally different roles:
- `self.name` is the **attribute** attached to the object instance (persists in heap memory).
- `name` is the **parameter variable** received by the function (exists only while `__init__` runs).

```mermaid
flowchart LR
    A["Argument: 'Tommy'"] --> B["Parameter: name"]
    B --> C["self.name = name"]
    C --> D["dog1.name in Object Heap"]
```

### Remember:
- `self` refers to the current object.
- `self.name` accesses its `name` attribute.
- `self.age` accesses its `age` attribute.
- `self.bark()` calls another instance method on the same object.
- Write `self` in the method header definition; Python supplies the instance automatically when calling the method through an object.

---

# 7. Complete Dog Class Example

```python
class Dog:
    def __init__(self, name, age, breed):
        self.name = name
        self.age = age
        self.breed = breed

    def display_details(self):
        print("Dog Name:", self.name)
        print("Dog Age:", self.age)
        print("Dog Breed:", self.breed)

    def bark(self):
        print(self.name, "says Woof! Woof!")

    def eat(self):
        print(self.name, "is eating")

# Creating objects
dog1 = Dog("Tommy", 3, "Labrador")
dog2 = Dog("Bruno", 5, "German Shepherd")

# Calling methods for dog1
dog1.display_details()
dog1.bark()
dog1.eat()

print("----------")

# Calling methods for dog2
dog2.display_details()
dog2.bark()
dog2.eat()
```

**Output:**
```text
Dog Name: Tommy
Dog Age: 3
Dog Breed: Labrador
Tommy says Woof! Woof!
Tommy is eating
----------
Dog Name: Bruno
Dog Age: 5
Dog Breed: German Shepherd
Bruno says Woof! Woof!
Bruno is eating
```

### Program Elements Breakdown

| Program Element | Purpose |
| :--- | :--- |
| `class Dog:` | Defines the class blueprint |
| `__init__()` | Initializes attributes for each new object |
| `self.name, self.age, self.breed` | Stores instance data in the current object |
| `display_details()` | Displays the dog's information |
| `bark()` and `eat()` | Define dog behaviours |
| `dog1 = Dog(...)` | Creates the first dog object |
| `dog2 = Dog(...)` | Creates the second dog object |
| `dog1.bark()` | Calls `bark()` specifically for `dog1` |

---

# 8. Real-World Example: Cat

A cat has a name, colour, and age. It can meow and sleep.

```python
class Cat:
    def __init__(self, name, color, age):
        self.name = name
        self.color = color
        self.age = age

    def meow(self):
        print(self.name, "says Meow!")

    def sleep(self):
        print(self.name, "is sleeping")

    def display(self):
        print("Name:", self.name)
        print("Color:", self.color)
        print("Age:", self.age)

cat1 = Cat("Kitty", "White", 2)
cat2 = Cat("Milo", "Brown", 4)

cat1.display()
cat1.meow()
cat1.sleep()

print("----------")

cat2.display()
cat2.meow()
cat2.sleep()
```

**Output:**
```text
Name: Kitty
Color: White
Age: 2
Kitty says Meow!
Kitty is sleeping
----------
Name: Milo
Color: Brown
Age: 4
Milo says Meow!
Milo is sleeping
```

> [!TIP]
> **Key Learning Point:** One class can instantiate many objects. Each object maintains its own independent attribute values while sharing identical method logic.

---

# 9. Real-World Example: Student

```python
class Student:
    def __init__(self, name, roll_no, marks):
        self.name = name
        self.roll_no = roll_no
        self.marks = marks

    def display_details(self):
        print("Student Name:", self.name)
        print("Roll Number:", self.roll_no)
        print("Marks:", self.marks)

    def check_result(self):
        if self.marks >= 50:
            print("Result: Pass")
        else:
            print("Result: Fail")

student1 = Student("Arun", 101, 85)
student2 = Student("Priya", 102, 42)

student1.display_details()
student1.check_result()

print("----------")

student2.display_details()
student2.check_result()
```

**Output:**
```text
Student Name: Arun
Roll Number: 101
Marks: 85
Result: Pass
----------
Student Name: Priya
Roll Number: 102
Marks: 42
Result: Fail
```

**Explanation:**
Methods can contain conditional statements (`if`-`else`), loops, and mathematical logic. Because each student object stores its own `marks`, `check_result()` produces the appropriate outcome for each individual.

---

# 10. Real-World Example: Car

Methods do not just print values—they can **modify** an object's internal state.

```python
class Car:
    def __init__(self, brand, color):
        self.brand = brand
        self.color = color
        self.speed = 0

    def start(self):
        print(self.brand, "car has started")

    def accelerate(self):
        self.speed = self.speed + 10
        print("Current Speed:", self.speed)

    def stop(self):
        self.speed = 0
        print(self.brand, "car has stopped")

car1 = Car("Toyota", "White")

car1.start()
car1.accelerate()
car1.accelerate()
car1.stop()
```

**Output:**
```text
Toyota car has started
Current Speed: 10
Current Speed: 20
Toyota car has stopped
```

**Explanation:**
- In `accelerate()`, `self.speed = self.speed + 10` modifies the `speed` attribute of that specific car.
- In `stop()`, `self.speed = 0` resets the state.

---

# 11. What if We Do Not Define `__init__()`?

A class does **not** have to define an `__init__()` method. If omitted, Python uses an inherited default initializer (from base `object`):

```python
class Animal:
    def sound(self):
        print("Animal makes a sound")

animal1 = Animal()
animal1.sound()
```

**Output:**
```text
Animal makes a sound
```

This works without arguments. However, when an object needs custom data (like names, balances, or coordinates) upon creation, defining `__init__()` is essential.

---

# 12. Default Values in `__init__()`

Parameters in `__init__()` can have default values, allowing objects to be instantiated with optional arguments:

```python
class Dog:
    def __init__(self, name, age=1):
        self.name = name
        self.age = age

    def display(self):
        print("Name:", self.name)
        print("Age:", self.age)

dog1 = Dog("Tommy", 3)
dog2 = Dog("Bruno")

dog1.display()
dog2.display()
```

**Output:**
```text
Name: Tommy
Age: 3
Name: Bruno
Age: 1
```

- `name` is required.
- `age=1` is optional: if omitted when creating `dog2`, `age` defaults to `1`.

---

# 13. Instance Attributes and Class Attributes

### Instance Attributes
- Belong to an **individual object**.
- Assigned via `self.attribute_name` inside methods (usually `__init__()`).
- Each object possesses its own independent copy.

```python
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

student1 = Student("Arun", 80)
student2 = Student("Priya", 90)

print(student1.name, student1.marks)
print(student2.name, student2.marks)
```

**Output:**
```text
Arun 80
Priya 90
```

### Class Attributes
- Defined directly inside the `class` body, outside any methods.
- Shared by all instances of the class.
- Accessed via `ClassName.attribute` or `instance.attribute`.

```python
class Student:
    school = "ABC School"  # Class attribute

    def __init__(self, name):
        self.name = name   # Instance attribute

student1 = Student("Arun")
student2 = Student("Priya")

print(student1.name, student1.school)
print(student2.name, student2.school)
print(Student.school)
```

**Output:**
```text
Arun ABC School
Priya ABC School
ABC School
```

### Comparison Table

| Feature | Instance Attribute | Class Attribute |
| :--- | :--- | :--- |
| **Ownership** | Belongs to a specific object instance | Belongs to the class itself |
| **Definition** | Assigned using `self.var = value` in methods | Defined directly inside the class body |
| **Value Scope** | Each object can have different values | Shared by all instances unless shadowed |
| **Access** | Via object: `obj.var` | Via class or object: `Class.var` or `obj.var` |
| **Example** | `self.name = name` | `school = "ABC School"` |

---

# 14. Special Methods (Dunder Methods)

Python provides special methods whose names begin and end with double underscores (`__`). They are called **dunder methods** or **magic methods**. They enable custom classes to integrate seamlessly with Python's built-in operators and functions.

```mermaid
graph TD
    A["Dunder Methods"] --> B["__init__() : Initialization"]
    A --> C["__str__() : User-friendly print()"]
    A --> D["__repr__() : Developer debugging"]
    A --> E["__len__() : len() support"]
    A --> F["__del__() : Cleanup hook"]
```

### 1. `__init__()` — Object Initialization
Called automatically when an instance is created.
```python
class Dog:
    def __init__(self, name):
        self.name = name
```

### 2. `__str__()` — Human-Readable String
Invoked by `str(obj)` and `print(obj)` to present a clean representation for end users.
```python
class Dog:
    def __init__(self, name):
        self.name = name

    def __str__(self):
        return f"Dog Name: {self.name}"

dog1 = Dog("Tommy")
print(dog1)
```
**Output:**
```text
Dog Name: Tommy
```
> [!CAUTION]
> `__str__()` must **return** a string. It must never use `print()`.

### 3. `__repr__()` — Developer-Oriented Representation
Invoked by `repr(obj)` for debugging, inspection, and REPL environments.
```python
class Dog:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"Dog(name={self.name!r})"

dog1 = Dog("Tommy")
print(repr(dog1))
```
**Output:**
```text
Dog(name='Tommy')
```

### 4. `__len__()` — Support for `len()`
Defines what `len(obj)` evaluates to.
```python
class Team:
    def __init__(self, members):
        self.members = members

    def __len__(self):
        return len(self.members)

team1 = Team(["Arun", "Priya", "Kumar"])
print(len(team1))
```
**Output:**
```text
3
```

### 5. `__del__()` — Finalizer Hook
Called when an object's reference count drops to zero and it is garbage collected.
```python
class Demo:
    def __del__(self):
        print("Object is being finalized")

obj = Demo()
del obj
```
**Output:**
```text
Object is being finalized
```
> [!WARNING]
> Do not depend on `__del__()` for critical operations like closing database connections or files. Python does not guarantee exact finalization timing. Always use context managers (`with` blocks) for resource cleanup.

### Dunder Methods Quick Reference

| Special Method | Purpose | Invoked By |
| :--- | :--- | :--- |
| `__init__()` | Initializes an object's attributes | `ClassName()` |
| `__str__()` | Returns a user-readable string | `print(obj)`, `str(obj)` |
| `__repr__()` | Returns a developer debugging representation | `repr(obj)`, interactive shell |
| `__len__()` | Returns integer length | `len(obj)` |
| `__del__()` | Finalizer called upon object destruction | Garbage collection, `del obj` |

---

# 15. Keywords, Functions and Symbols Used in Class Programs

### Comprehensive Syntax Glossary

| Element | Type | Purpose & Explanation |
| :--- | :--- | :--- |
| `class` | Keyword | Defines a new class blueprint |
| `def` | Keyword | Defines a method or function |
| `self` | Parameter Convention | Refers to the current instance object |
| `__init__` | Special Method | Initializes newly created object state |
| `__str__` | Special Method | Returns readable string for `print()` |
| `__repr__` | Special Method | Returns developer representation |
| `pass` | Keyword | Null statement placeholder for empty blocks |
| `return` | Keyword | Sends a value back from a method to its caller |
| `print()` | Built-in Function | Outputs text to the standard console |
| `len()` | Built-in Function | Returns the count of items in an object |
| `str()` | Built-in Function | Converts an object to its string representation |
| `repr()` | Built-in Function | Returns an object's unambiguous string format |
| `del` | Keyword | Unbinds a variable name or deletes an attribute |
| `if` | Keyword | Executes code block when condition is true |
| `else` | Keyword | Executes fallback block when condition is false |
| `=` | Operator | Assignment operator (stores value in variable) |
| `==` | Operator | Comparison operator (checks equality) |
| `.` | Operator | Dot operator to access attributes and methods (`dog1.name`) |
| `()` | Symbol | Parentheses for calling functions/methods and arguments |
| `:` | Symbol | Colon to start an indented code block |
| `#` | Symbol | Comment marker for single-line remarks |

### `pass` in Detail
`pass` is a null statement that produces no action. It satisfies Python's indentation requirement when code is planned for later:
```python
class Dog:
    pass

def future_feature():
    pass
```

### `return` in Detail
- `print()` displays a value on the screen and returns `None`.
- `return` passes a computed value back into the expression that called the method.
```python
class Calculator:
    def add(self, a, b):
        return a + b

calc = Calculator()
total = calc.add(10, 20)
print(total)  # Output: 30
```

### `self.attribute = parameter` Mechanics
In `self.name = name`:
- Left side (`self.name`): Creates an attribute inside the instance object.
- Right side (`name`): The local argument passed into the function.

---

# 16. Three Common Method Types

Python classes support three method types depending on what data they interact with:

```mermaid
graph TD
    A["Class Methods in Python"] --> B["Instance Method<br/><code>def method(self):</code>"]
    A --> C["Class Method<br/><code>@classmethod<br/>def method(cls):</code>"]
    A --> D["Static Method<br/><code>@staticmethod<br/>def method():</code>"]
    B --> E["Operates on instance data"]
    C --> F["Operates on class-level data"]
    D --> G["Independent utility function"]
```

### 1. Instance Method
Takes `self` as its first parameter and interacts with instance-level data.
```python
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(self.name, "is barking")

dog1 = Dog("Tommy")
dog1.bark()
```

### 2. Class Method
Uses `@classmethod` decorator and takes `cls` as its first parameter. Operates on class attributes across all instances.
```python
class Student:
    school = "ABC School"

    @classmethod
    def change_school(cls, new_school):
        cls.school = new_school

Student.change_school("XYZ School")
print(Student.school)  # Output: XYZ School
```

### 3. Static Method
Uses `@staticmethod` decorator. Does not receive `self` or `cls`. Functions as a plain utility function logically grouped inside the class namespace.
```python
class Calculator:
    @staticmethod
    def add(a, b):
        return a + b

print(Calculator.add(10, 20))  # Output: 30
```

### Comparison of Method Types

| Feature | Instance Method | Class Method | Static Method |
| :--- | :--- | :--- | :--- |
| **First Parameter** | `self` (current instance) | `cls` (current class) | None (no automatic parameter) |
| **Decorator** | None required | `@classmethod` | `@staticmethod` |
| **Data Access** | Instance + Class attributes | Class attributes only | Neither (isolated parameters) |
| **Call Mechanism** | `instance.method()` | `Class.method()` or `instance.method()` | `Class.method()` |

---

# 17. Accessing and Modifying Object Attributes

Attributes can be inspected and updated dynamically using the dot operator:

```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

dog1 = Dog("Tommy", 3)

# 1. Access attributes
print(dog1.name)  # Tommy
print(dog1.age)   # 3

# 2. Modify existing attributes
dog1.name = "Rocky"
dog1.age = 4
print(dog1.name)  # Rocky
print(dog1.age)   # 4

# 3. Dynamically add a new attribute to a single instance
dog1.color = "Brown"
print(dog1.color)  # Brown
```

> [!NOTE]
> Dynamically adding `dog1.color = "Brown"` attaches `color` **only** to `dog1`. Other objects of `Dog` (like `dog2`) will not possess `color`.

---

# 18. Multiple Objects from One Class

A single class provides a universal structure; each object maintains its own independent memory values.

```python
class Mobile:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price

    def display(self):
        print("Brand:", self.brand, "| Price: ₹", self.price)

mobile1 = Mobile("Samsung", 25000)
mobile2 = Mobile("Apple", 60000)
mobile3 = Mobile("OnePlus", 35000)

mobile1.display()
mobile2.display()
mobile3.display()
```

**Output:**
```text
Brand: Samsung | Price: ₹ 25000
Brand: Apple | Price: ₹ 60000
Brand: OnePlus | Price: ₹ 35000
```

---

# 19. Common Errors and Mistakes

### Mistake 1: Forgetting `self` in Method Definition
```python
# ❌ INCORRECT:
class Dog:
    def bark():
        print("Woof")

dog1 = Dog()
dog1.bark()
# Raises: TypeError: Dog.bark() takes 0 positional arguments but 1 was given
```
```python
# ✅ CORRECT:
class Dog:
    def bark(self):
        print("Woof")
```
*Why:* When calling `dog1.bark()`, Python automatically passes `dog1` as the first argument. If `bark` has no parameter to receive it, a `TypeError` occurs.

---

### Mistake 2: Writing `_init_` Instead of `__init__`
```python
# ❌ INCORRECT:
class Dog:
    def _init_(self, name):  # Single underscore!
        self.name = name
```
```python
# ✅ CORRECT:
class Dog:
    def __init__(self, name):  # Two underscores before and after!
        self.name = name
```
*Why:* `_init_` is treated as a regular custom method, so Python's automatic constructor never triggers.

---

### Mistake 3: Forgetting `self.` When Storing an Attribute
```python
# ❌ INCORRECT:
class Dog:
    def __init__(self, name):
        name = name  # Only assigns the local parameter to itself!
```
```python
# ✅ CORRECT:
class Dog:
    def __init__(self, name):
        self.name = name  # Creates an attribute on the object
```
*Why:* Without `self.`, the variable disappears as soon as `__init__()` finishes execution.

---

### Mistake 4: Missing Required Arguments During Instantiation
```python
# ❌ INCORRECT:
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

dog1 = Dog("Tommy")
# Raises: TypeError: __init__() missing 1 required positional argument: 'age'
```
```python
# ✅ CORRECT:
dog1 = Dog("Tommy", 3)
```

---

### Mistake 5: Using `print()` Instead of `return` in `__str__()`
```python
# ❌ INCORRECT:
class Dog:
    def __str__(self):
        print("Tommy")  # Returns None!
```
```python
# ✅ CORRECT:
class Dog:
    def __str__(self):
        return "Tommy"  # Must return a valid string
```
*Why:* Python requires `__str__()` to return a `str` object. Returning `None` triggers `TypeError: __str__ returned non-string (type NoneType)`.

---

# 20. Function vs Method

| Aspect | Function | Method |
| :--- | :--- | :--- |
| **Definition** | Defined independently using `def` outside any class | Defined inside a `class` body |
| **Invocation** | Called by its name: `greet()` | Called through an object or class: `dog1.bark()` |
| **First Parameter** | Does not automatically receive an instance | Instance method automatically receives the calling instance as `self` |
| **Data Scope** | Operates only on arguments passed to it | Operates on internal object attributes via `self` |

### Code Comparison

```python
# Function
def greet():
    print("Hello from a standalone function")

# Class with Method
class Dog:
    def bark(self):
        print("Woof from an instance method")

greet()       # Function call
dog1 = Dog()
dog1.bark()   # Method call
```

---

# 21. Short Exam Answers

> [!NOTE]
> **Model 2-Mark Answers for University Examinations:**

**Q1. Define a class.**  
A **class** is a user-defined blueprint or prototype from which objects are created. It encapsulates data attributes and functions (methods) into a single reusable unit.

**Q2. Define an object.**  
An **object** is an individual instance of a class that possesses its own identity, state (stored in attributes), and behaviour (defined by methods).

**Q3. What is `__init__()`?**  
`__init__()` is Python's reserved initialization method (constructor) automatically called when an object is instantiated. It sets up initial values for instance attributes.

**Q4. What is `self`?**  
`self` is the conventional first parameter of instance methods. It holds a reference to the current object invoking the method, allowing access to its attributes and methods.

**Q5. Is `self` a keyword?**  
**No.** `self` is not a reserved Python keyword. It is a standard naming convention mandated by PEP 8. Any valid identifier could syntactically be used, but `self` is standard.

**Q6. What is `pass`?**  
`pass` is a null statement in Python that does nothing. It acts as a syntactic placeholder in loops, functions, or empty class bodies where code is required.

**Q7. What is a method?**  
A **method** is a function defined inside a class that defines the behaviour of objects belonging to that class.

**Q8. What is an attribute?**  
An **attribute** is a variable associated with a class or an object that stores data or properties representing the object's state.

**Q9. Can a class create multiple objects?**  
**Yes.** A single class blueprint can create an unlimited number of unique objects, each with independent attribute values in heap memory.

**Q10. What is a dunder method?**  
A **dunder method** (double underscore method) is a special predefined method (e.g., `__init__`, `__str__`, `__len__`) that integrates objects with built-in language operations.

---

# 22. Important Differences for Exams

### 1. Class vs. Object

| Feature | Class | Object |
| :--- | :--- | :--- |
| **Concept** | Blueprint or template | Concrete instance of a class |
| **Memory** | Defined once in code namespace | Allocated in heap memory for each instance |
| **Creation** | Using keyword `class ClassName:` | Calling class name: `obj = ClassName()` |
| **Example** | `class Dog:` | `dog1 = Dog()` |

### 2. `self` vs. `__init__()`

| Feature | `self` | `__init__()` |
| :--- | :--- | :--- |
| **Nature** | Parameter variable referencing current instance | Special initialization method |
| **Role** | Allows access to instance attributes and methods | Assigns initial values when an object is created |
| **Usage** | First parameter in instance methods | Defined with `def __init__(self, ...):` |
| **Keyword Status** | Not a keyword (convention) | Reserved special dunder method name |

### 3. `__init__()` vs. `__str__()`

| Feature | `__init__()` | `__str__()` |
| :--- | :--- | :--- |
| **Purpose** | Initializes object state | Provides a human-readable string representation |
| **Triggered By** | `obj = ClassName()` | `print(obj)` or `str(obj)` |
| **Return Value** | Must return `None` | **Must** return a string (`str`) |

---

# 23. Practice Programs with Solutions

### Beginner Level Programs

#### Program 1: Dog Class with 2 Objects
```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def display(self):
        print(f"Dog: {self.name}, Age: {self.age} years")

d1 = Dog("Rocky", 4)
d2 = Dog("Milo", 2)
d1.display()
d2.display()
```

#### Program 2: Cat Class with `meow()`
```python
class Cat:
    def __init__(self, name, color):
        self.name = name
        self.color = color

    def meow(self):
        print(f"{self.name} the {self.color} cat says Meow!")

c = Cat("Luna", "black")
c.meow()
```

#### Program 3: Student Details
```python
class Student:
    def __init__(self, name, roll_no, marks):
        self.name = name
        self.roll_no = roll_no
        self.marks = marks

    def display(self):
        print(f"Roll: {self.roll_no} | Name: {self.name} | Marks: {self.marks}")

s = Student("Vikram", 105, 92)
s.display()
```

#### Program 4: Mobile Class with 3 Objects
```python
class Mobile:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price

    def show(self):
        print(f"{self.brand} -> ₹{self.price}")

m1 = Mobile("Pixel", 55000)
m2 = Mobile("Samsung", 48000)
m3 = Mobile("Apple", 79000)
for m in [m1, m2, m3]:
    m.show()
```

#### Program 5: Book Class
```python
class Book:
    def __init__(self, title, author, price):
        self.title = title
        self.author = author
        self.price = price

    def display(self):
        print(f"'{self.title}' by {self.author} - ₹{self.price}")

b = Book("Wings of Fire", "Dr. A.P.J. Abdul Kalam", 350)
b.display()
```

---

### Intermediate Level Programs

#### Program 6: BankAccount with Deposit & Balance
```python
class BankAccount:
    def __init__(self, account_holder, balance=0):
        self.account_holder = account_holder
        self.balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            print(f"Deposited: ₹{amount}. New Balance: ₹{self.balance}")

    def display_balance(self):
        print(f"Holder: {self.account_holder} | Balance: ₹{self.balance}")

acc = BankAccount("Kavya", 1000)
acc.deposit(500)
acc.display_balance()
```

#### Program 7: Employee Annual Salary Calculation
```python
class Employee:
    def __init__(self, name, emp_id, salary):
        self.name = name
        self.emp_id = emp_id
        self.salary = salary  # Monthly salary

    def annual_salary(self):
        return self.salary * 12

emp = Employee("Suresh", "EMP-401", 45000)
print(f"{emp.name} Annual Package: ₹{emp.annual_salary()}")
```

#### Program 8: Rectangle Area & Perimeter
```python
class Rectangle:
    def __init__(self, length, width):
        self.length = length
        self.width = width

    def area(self):
        return self.length * self.width

    def perimeter(self):
        return 2 * (self.length + self.width)

rect = Rectangle(10, 5)
print("Area:", rect.area())
print("Perimeter:", rect.perimeter())
```

#### Program 9: Car Acceleration & Stop
```python
class Car:
    def __init__(self, brand):
        self.brand = brand
        self.speed = 0

    def accelerate(self):
        self.speed += 15
        print(f"{self.brand} accelerating -> {self.speed} km/h")

    def stop(self):
        self.speed = 0
        print(f"{self.brand} stopped -> 0 km/h")

c = Car("Honda")
c.accelerate()
c.accelerate()
c.stop()
```

#### Program 10: Product Inventory Total Value
```python
class Product:
    def __init__(self, name, price, quantity):
        self.name = name
        self.price = price
        self.quantity = quantity

    def total_value(self):
        return self.price * self.quantity

p = Product("Wireless Mouse", 650, 40)
print(f"Total Inventory Value for {p.name}: ₹{p.total_value()}")
```

---

### Conceptual Questions & Answers

**Q11. What happens if we do not define `__init__()`?**  
Python provides an implicit default constructor from base `object`. Objects can still be instantiated (`obj = ClassName()`), but instance attributes cannot be passed as arguments during initialization.

**Q12. Why is `self` used in an instance method?**  
Because instance methods must operate on the specific data of the object that called them. `self` binds the method call to that specific object's heap memory.

**Q13. Is `self` a keyword? Explain.**  
No. `self` is an ordinary identifier name. Python syntax allows any valid identifier (like `this`), but the community enforces `self` as a universal PEP 8 convention.

**Q14. What is the difference between `self.name` and `name`?**  
`self.name` is an instance attribute permanently stored on the object in heap memory. `name` is a temporary local parameter variable inside `__init__()` that disappears when the method ends.

**Q15. What is the purpose of `pass`?**  
`pass` serves as a null placeholder statement to prevent `IndentationError` when defining a class or function body whose implementation is planned for later.

**Q16. What is the difference between `print()` and `return`?**  
`print()` outputs text to the standard console display and returns `None`. `return` sends a computed result back to the caller for assignment or further processing.

**Q17. What is the difference between instance and class attributes?**  
Instance attributes are unique to each object and assigned via `self`. Class attributes are defined directly in the class body and shared across all instances.

**Q18. What is a dunder method? Give two examples.**  
A dunder method is a special method beginning and ending with double underscores. Examples: `__init__()` (initialization) and `__str__()` (string representation).

**Q19. What happens if a required argument is not supplied when creating an object?**  
Python raises a `TypeError: __init__() missing required positional argument`.

**Q20. Can two objects of the same class have different attribute values? Explain with an example.**  
Yes. Each object allocates its own memory block. In `dog1 = Dog("Tommy", 3)` and `dog2 = Dog("Bruno", 5)`, `dog1.name` is `"Tommy"` while `dog2.name` is `"Bruno"`.

---

# 24. Final Revision Program

The single all-inclusive program to practice before an examination. It unites **class definition, class attributes, instance attributes, `__init__()`, `self`, instance methods, conditional logic, and `return` values**:

```python
class Student:
    school = "ABC College"  # Class attribute shared by all students

    def __init__(self, name, roll_no, marks):
        self.name = name        # Instance attribute
        self.roll_no = roll_no  # Instance attribute
        self.marks = marks      # Instance attribute

    def display(self):
        print("Name:", self.name)
        print("Roll Number:", self.roll_no)
        print("Marks:", self.marks)
        print("School:", self.school)

    def result(self):
        if self.marks >= 50:
            return "Pass"
        else:
            return "Fail"

# Creating independent objects
student1 = Student("Arun", 101, 85)
student2 = Student("Priya", 102, 40)

# Displaying details and evaluation for student1
student1.display()
print("Result:", student1.result())

print("----------------")

# Displaying details and evaluation for student2
student2.display()
print("Result:", student2.result())
```

**Output:**
```text
Name: Arun
Roll Number: 101
Marks: 85
School: ABC College
Result: Pass
----------------
Name: Priya
Roll Number: 102
Marks: 40
School: ABC College
Result: Fail
```

### Concepts Demonstrated:
1. `class Student:` defines the blueprint.
2. `school = "ABC College"` represents a shared class attribute.
3. `__init__()` initializes each instance upon creation.
4. `self` references the active object instance.
5. `self.name`, `self.roll_no`, `self.marks` store independent instance attributes.
6. `display()` and `result()` are instance methods.
7. `if` and `else` evaluate conditions on instance state.
8. `return` sends calculation results back to the caller.
9. `student1` and `student2` are separate object instances.
10. `student1.display()` invokes the method via dot notation.

---

# 25. Important Points to Remember

1. A **class** is a blueprint; an **object** is an instance created from that class.
2. A class is defined using the `class` keyword.
3. An object is created by calling the class name with parentheses: `obj = ClassName()`.
4. **Attributes** store data; **methods** define actions and behaviours.
5. `__init__()` is called automatically during object instantiation.
6. `__init__()` is commonly used to assign initial values to instance attributes.
7. `self` refers to the current instance invoking the method.
8. `self` is **not** a reserved Python keyword, but it is a universal convention.
9. The first parameter of every instance method is conventionally named `self`.
10. `self.name = name` copies the parameter value into the object's instance attribute.
11. One class blueprint can create an unlimited number of independent objects.
12. Different objects of the same class maintain independent attribute values.
13. `pass` is a null statement placeholder that performs no operation.
14. `return` sends a value back to the caller; `print()` only displays output on screen.
15. Special methods (`__init__`, `__str__`, `__repr__`) begin and end with double underscores.
16. A **class attribute** is shared across all instances; an **instance attribute** is unique to each object.
17. `__str__()` must always return a string suitable for end users.
18. `__repr__()` returns a developer-oriented unambiguous representation for debugging.

> [!TIP]
> **One-Line Revision Formula:**  
> *A **class** defines structure and behaviour, an **object** is instantiated from the class, `__init__()` initializes the object's state, and `self` references the current object.*
