# Python Classes and Objects: Masterclass Notes

> **Complete Student Notes for Learning, PPT Preparation, and University Examinations**  
> *Foundational Object-Oriented Programming (OOP) in Python: blueprints, instances, constructors (`__init__`), object reference (`self`), attributes, methods, real-world case studies, common debugging traps, and exam solutions.*

> [!NOTE]
> **Core Intuition:** Before Object-Oriented Programming, programs relied solely on functions and scattered variables. OOP changes this paradigm by binding **data (attributes)** and the **actions that manipulate that data (methods)** into a single cohesive, reusable bundle called an **Object**.

---

## 📑 Table of Contents

- [1. Introduction to Object-Oriented Programming (OOP)](#1-introduction-to-object-oriented-programming-oop)
- [2. What Is a Class?](#2-what-is-a-class)
- [3. What Is an Object?](#3-what-is-an-object)
- [4. Understanding Attributes and Methods](#4-understanding-attributes-and-methods)
  - [4.1 Attributes](#41-attributes)
  - [4.2 Methods](#42-methods)
- [5. Understanding the `__init__()` Method](#5-understanding-the-__init__-method)
  - [Why do we need `__init__()`?](#why-do-we-need-__init__)
  - [Syntax and Step-by-Step Execution](#syntax-and-step-by-step-execution)
  - [7 Key Rules about `__init__()`](#7-key-rules-about-__init__)
- [6. Understanding the `self` Argument](#6-understanding-the-self-argument)
  - [Why is `self` required?](#why-is-self-required)
  - [Visualizing `self` in Memory](#visualizing-self-in-memory)
  - [Is `self` a Python keyword?](#is-self-a-python-keyword)
  - [Does the programmer pass `self` manually?](#does-the-programmer-pass-self-manually)
- [7. Difference Between `self.name` and `name`](#7-difference-between-selfname-and-name)
- [8. Complete Real-Time Example 1: Student Management](#8-complete-real-time-example-1-student-management)
- [9. Complete Real-Time Example 2: Bank Account](#9-complete-real-time-example-2-bank-account)
- [10. Complete Real-Time Example 3: Car Simulation](#10-complete-real-time-example-3-car-simulation)
- [11. Creating Multiple Objects from One Class](#11-creating-multiple-objects-from-one-class)
- [12. Default Values in `__init__()`](#12-default-values-in-__init__)
- [13. Instance Attributes vs. Class Attributes](#13-instance-attributes-vs-class-attributes)
- [14. Calling Methods and Accessing Attributes with Dot Notation](#14-calling-methods-and-accessing-attributes-with-dot-notation)
- [15. 5 Common Errors and Debugging Traps](#15-5-common-errors-and-debugging-traps)
- [16. Difference Between a Function and a Method](#16-difference-between-a-function-and-a-method)
- [17. How Python Connects an Object to `self`](#17-how-python-connects-an-object-to-self)
- [18. Quick Revision: 10 Important Definitions for Exams](#18-quick-revision-10-important-definitions-for-exams)
- [19. Frequently Asked Examination Questions](#19-frequently-asked-examination-questions)
- [20. Practice Programs with Step-by-Step Solutions](#20-practice-programs-with-step-by-step-solutions)
- [21. The One Complete Program to Remember for the Exam](#21-the-one-complete-program-to-remember-for-the-exam)
- [22. Final Summary & Examination Checklist](#22-final-summary--examination-checklist)

---

# 1. Introduction to Object-Oriented Programming (OOP)

**Object-Oriented Programming (OOP)** is a software design paradigm in which programs are organized around **objects** rather than isolated actions and global variables. An object represents a real-world entity that encapsulates both **data** (characteristics) and **behavior** (actions).

In Python, OOP allows developers to combine related variables and functions into a single logical structure. This delivers four immense advantages in software engineering:
1. **Modularity:** Code is divided into self-contained units.
2. **Reusability:** One class blueprint can generate thousands of distinct instances.
3. **Maintainability:** Bugs are easily isolated within the class responsible for that data.
4. **Extensibility:** New features can be integrated via inheritance without breaking existing logic.

### 📱 Real-Time Example: A Mobile Phone
Consider a physical smartphone:
- **Data (Attributes):** `brand`, `model`, `colour`, `battery_level`.
- **Actions (Methods):** `make_call()`, `send_message()`, `take_photo()`, `increase_volume()`.

In OOP, we define a single `MobilePhone` blueprint. Every physical phone purchased by a customer is an **object (instance)** created from that blueprint, possessing its own unique battery percentage and color.

```text
┌──────────────────────────────────────────┐
│              MobilePhone                 │  <-- Class (Blueprint)
├──────────────────────────────────────────┤
│ - brand: str                             │
│ - model: str                             │  <-- Attributes (Data)
│ - colour: str                            │
│ - battery_level: int                     │
├──────────────────────────────────────────┤
│ + make_call(phone_number)                │
│ + send_message(recipient, text)          │  <-- Methods (Actions)
│ + take_photo()                           │
│ + increase_volume()                      │
└──────────────────────────────────────────┘
```

### Essential OOP Vocabulary for Exams

| Term | Technical Meaning | Layman / Exam Explanation |
| :--- | :--- | :--- |
| **Class** | User-defined prototype/type definition | The architectural **blueprint** used to manufacture objects. |
| **Object** | Concrete runtime instance in memory | An **actual entity** created from the class blueprint. |
| **Attribute** | Variable associated with a class or instance | The **properties or data** stored inside the object. |
| **Method** | Function defined inside a class body | The **actions or behaviors** the object can execute. |
| **Instance** | Synonymous with Object | An individual realization of a class. |
| **Constructor** | Special method `__init__()` | Automatically invoked to **initialize attributes** when an object is created. |
| **`self`** | Explicit instance reference | A reference pointing to the **specific object currently being manipulated**. |

---

# 2. What Is a Class?

A **class** is a blueprint, template, or design specification from which individual objects are constructed. It specifies what attributes every object of this type will have and what functions it can invoke.

A class by itself does **not** allocate memory for specific data values; it merely outlines the structure.

### 🎓 Real-Time Example: Student
A college administration handles thousands of students. While every student is a unique person, they all share identical structural fields:
- `name`
- `register_number`
- `department`
- `age`

Every student also executes common academic routines, such as `display_details()` or `attend_class()`. Instead of managing 1,000 separate dictionaries or variable lists, we create one `Student` class and instantiate 1,000 student objects from it.

### Syntax for Creating a Class
```python
class ClassName:
    """Optional class docstring."""
    # Attributes and methods
    pass
```

### Syntax Breakdown:
- `class`: The reserved Python keyword that declares a new class.
- `ClassName`: The identifier for the class, written in **PascalCase** by convention (e.g., `Student`, `BankAccount`).
- The colon (`:`): Initiates the indented block representing the class body.
- `pass`: A null-operation statement used as a placeholder when no code is implemented yet.

```python
class Student:
    pass

# Verify that the class exists in Python
print(Student)  # <class '__main__.Student'>
```

---

# 3. What Is an Object?

An **object** is a concrete instance of a class that occupies memory and maintains its own private state.

### 🏗️ Real-Time Analogy: The Architectural Blueprint
Think of a civil engineer's building blueprint:
- **Class:** The paper blueprint designed by the architect. It is not made of bricks and no one can live inside it.
- **Object 1:** The physical house constructed at Location A using that blueprint.
- **Object 2:** Another physical house constructed at Location B using the exact same blueprint.

Both houses adhere to the identical floor plan, but House A can have green walls while House B has white walls. Similarly, objects share the class structure but store independent data.

### Creating Objects in Python (Instantiation)
To instantiate an object, write the class name followed by parentheses `()`:

```python
class Student:
    pass

# Creating two distinct objects
student1 = Student()
student2 = Student()

print(student1)  # <__main__.Student object at 0x7fa21b...>
print(student2)  # <__main__.Student object at 0x7fa21c...>
print(student1 is student2)  # False (different memory addresses!)
```

### Class vs. Object Comparison Table

| Feature | Class | Object |
| :--- | :--- | :--- |
| **Nature** | Abstract blueprint or template | Concrete real-world instance in memory |
| **Creation** | Defined once using the `class` keyword | Created multiple times by calling `ClassName()` |
| **Memory Allocation** | Only metadata loaded once in memory | Allocates new memory space for each instance |
| **Data Storage** | Defines what data *can* be stored | Actually stores **its own instance data** |
| **Example** | `class Student:` | `student1 = Student()`, `student2 = Student()` |

---

# 4. Understanding Attributes and Methods

A class primarily encapsulates two components: **state (attributes)** and **behavior (methods)**.

### 4.1 Attributes
Attributes are variables bound to an object or class that store its data values.
- For a **Student**: `name`, `roll_no`, `department`, `marks`.
- For a **Car**: `brand`, `colour`, `speed`, `fuel_level`.
- For a **BankAccount**: `account_number`, `holder_name`, `balance`.

### 4.2 Methods
A **method** is a function defined inside a class that represents an action or behavior the object can perform. Because it operates on instance data, its first parameter is always `self`.

```python
class Student:
    def display(self):
        print("Displaying student details...")

# Create object and invoke method
student1 = Student()
student1.display()
```
**Output:**
```text
Displaying student details...
```

---

# 5. Understanding the `__init__()` Method

The `__init__()` method is the most fundamental special method in Python OOP.

`__init__()` is an **initialization method** that Python calls **automatically** whenever a new instance of a class is created. Its primary responsibility is to assign initial values to an object's instance attributes.

> [!NOTE]
> **Constructor vs Initializer:**  
> In colloquial Python teaching, `__init__()` is commonly referred to as the **constructor**. Technically, Python's `__new__()` creates the empty object in memory, and then `__init__()` initializes its attributes. For exams and interviews, calling `__init__()` the initialization method or constructor is widely accepted.

### Why Do We Need `__init__()`?
Without `__init__()`, you would have to manually attach variables to every single object after creation:

```python
# The Tedious, Error-Prone Approach (Without __init__)
class Student:
    pass

student1 = Student()
student1.name = "Arun"
student1.age = 20

student2 = Student()
student2.name = "Priya"
student2.age = 19
# What if someone forgets to set student3.age? Runtime bugs!
```

With `__init__()`, every object is guaranteed to be constructed with all required data from the moment it is created:

```python
# The Clean, Robust OOP Approach (With __init__)
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

student1 = Student("Arun", 20)
student2 = Student("Priya", 19)

print(student1.name, student1.age)  # Arun 20
print(student2.name, student2.age)  # Priya 19
```

### Syntax and Step-by-Step Execution
```python
class ClassName:
    def __init__(self, parameter1, parameter2):
        self.attribute1 = parameter1
        self.attribute2 = parameter2
```

### Step-by-Step Execution Trace:
1. `class Student:` instructs the Python compiler to build a new type named `Student`.
2. `def __init__(self, name, age):` declares the initialization hook accepting parameters `name` and `age`.
3. When `Student("Arun", 20)` is executed, Python creates a fresh instance in memory.
4. Python automatically passes that fresh instance as `self`, `"Arun"` as `name`, and `20` as `age`.
5. `self.name = name` creates an attribute named `name` directly on the new object.
6. `self.age = age` creates an attribute named `age` directly on the new object.
7. The initialized object is returned and assigned to `student1`.

### 7 Key Rules About `__init__()`
1. **Dunder Naming:** The name begins with two underscores and ends with two underscores: `__init__` ("Double UNDERscore init").
2. **Automatic Invocation:** You never call `student1.__init__()` manually; Python triggers it upon `Student(...)`.
3. **Primary Duty:** Used to attach and configure instance attributes.
4. **Mandatory First Argument:** The first parameter must be `self`.
5. **No Return Value:** `__init__()` must **always return `None`**. Returning a string, int, or boolean raises a `TypeError: __init__() should return None`.
6. **Configurable Parameters:** Can accept positional arguments, keyword arguments, and default values.
7. **Per-Object Execution:** Executes separately for every new instance created.

---

# 6. Understanding the `self` Argument

The `self` argument is the mechanism that binds methods to specific objects in memory.

**`self` represents the current instance of the class.** It gives a method direct access to the attributes and other methods belonging to the specific object that invoked it.

In simple terms: **`self` tells Python *whose* data to work with.**

### Why Is `self` Required?
Consider two students created from the same class:

```python
class Student:
    def __init__(self, name):
        self.name = name

student1 = Student("Arun")
student2 = Student("Priya")
```

When Python executes `student1 = Student("Arun")`, `self` points to `student1`.  
When Python executes `student2 = Student("Priya")`, `self` points to `student2`.

Without `self`, Python would have no idea which student's `name` variable is being accessed!

### Visualizing `self` in Memory

| Code Executed | What `self` Points To | Memory Effect |
| :--- | :--- | :--- |
| `student1 = Student("Arun")` | `student1` (at address `0x01A`) | `0x01A.name = "Arun"` |
| `student2 = Student("Priya")` | `student2` (at address `0x02B`) | `0x02B.name = "Priya"` |

### Is `self` a Python Keyword?
> [!IMPORTANT]
> **NO! `self` is NOT a reserved keyword in Python.**  
> You could technically name it `this`, `me`, or `obj`, and Python would still compile:
> ```python
> class Example:
>     def __init__(this, val):
>         this.val = val  # Valid syntax, but violates PEP 8!
> ```
> However, using anything other than `self` is considered an egregious violation of Python convention (PEP 8) and will confuse other programmers and automated graders. **Always use `self`.**

### Does the Programmer Pass `self` Manually?
**No.** When you call a method using dot notation on an object:
```python
student1.display()
```
Python automatically translates this behind the scenes into:
```python
Student.display(student1)
```
Python passes the instance `student1` as the first argument automatically. Therefore, you write `self` in the `def` statement, but leave it out when calling the method.

---

# 7. Difference Between `self.name` and `name`

This is one of the most frequent examination questions in Python OOP:

```python
class Student:
    def __init__(self, name):
        self.name = name
```

In this assignment statement, the identifier `name` appears on both sides, but they mean completely different things:

```text
       self.name           =             name
           ▲                              ▲
           │                              │
Instance Attribute stored on       Local Parameter variable received
the object (persists in heap)      by __init__ (vanishes after function exits)
```

1. **`name` (Right-Hand Side):** A temporary local function parameter. It receives the argument passed during instantiation (`"Arun"`). As soon as `__init__()` finishes executing, this local variable goes out of scope and is discarded.
2. **`self.name` (Left-Hand Side):** An **instance attribute**. The dot notation binds the variable permanently to the object in heap memory, making it accessible throughout the object's entire lifespan.

### What Happens If You Forget `self.`?
```python
class BrokenStudent:
    def __init__(self, name):
        name = name  # BUG: Assigns local variable to itself!

s = BrokenStudent("Arun")
print(s.name)  # Raises AttributeError: 'BrokenStudent' object has no attribute 'name'
```

---

# 8. Complete Real-Time Example 1: Student Management

### Problem Statement
Create a `Student` class that stores a student's name, roll number, and marks. Define a method `display_details()` to print their profile cleanly.

### Complete Program
```python
class Student:
    def __init__(self, name, roll_no, marks):
        self.name = name
        self.roll_no = roll_no
        self.marks = marks

    def display_details(self):
        print(f"Student Name: {self.name}")
        print(f"Roll Number:  {self.roll_no}")
        print(f"Marks:        {self.marks}")


# Instantiate two student objects
student1 = Student("Arun", 101, 85)
student2 = Student("Priya", 102, 92)

# Invoke methods
student1.display_details()
print("------------------")
student2.display_details()
```

### Expected Output
```text
Student Name: Arun
Roll Number:  101
Marks:        85
------------------
Student Name: Priya
Roll Number:  102
Marks:        92
```

### Technical Explanation:
- `Student` is the class blueprint.
- `student1` and `student2` are two distinct instances with independent attribute sets.
- `self.name`, `self.roll_no`, and `self.marks` store instance-level data.
- In larger LMS applications (like ByteLab), this class is extended with methods like `calculate_grade()`, `record_attendance()`, and `generate_transcript()`.

---

# 9. Complete Real-Time Example 2: Bank Account

### Problem Statement
Create a `BankAccount` class that tracks an account holder's name and balance. Provide methods to deposit funds, withdraw funds (preventing overdrafts if balance is insufficient), and display the balance.

### Complete Program
```python
class BankAccount:
    def __init__(self, account_holder, balance=0):
        self.account_holder = account_holder
        self.balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.balance += amount
            print(f"Amount deposited: ₹{amount}")
        else:
            print("Deposit amount must be positive.")

    def withdraw(self, amount):
        if amount <= 0:
            print("Withdrawal amount must be positive.")
        elif amount <= self.balance:
            self.balance -= amount
            print(f"Amount withdrawn: ₹{amount}")
        else:
            print("Insufficient balance! Transaction declined.")

    def display_balance(self):
        print(f"Account Holder:  {self.account_holder}")
        print(f"Current Balance: ₹{self.balance}")


# Real-time transaction simulation
account1 = BankAccount("Arun", 5000)

account1.display_balance()
print("---")
account1.deposit(2000)
account1.withdraw(1500)
account1.withdraw(8000)  # Exceeds balance!
print("---")
account1.display_balance()
```

### Expected Output
```text
Account Holder:  Arun
Current Balance: ₹5000
---
Amount deposited: ₹2000
Amount withdrawn: ₹1500
Insufficient balance! Transaction declined.
---
Account Holder:  Arun
Current Balance: ₹5500
```

### Key OOP Principles Demonstrated:
- **State Mutation:** Methods like `deposit()` and `withdraw()` safely modify the object's internal state (`self.balance`).
- **Encapsulation:** The business logic (balance checks) lives inside the class, preventing external code from corrupting the account state.

---

# 10. Complete Real-Time Example 3: Car Simulation

### Problem Statement
Create a `Car` class with `brand`, `colour`, and `speed`. Implement methods to start the engine, accelerate by a given speed increment, and display vehicle status.

### Complete Program
```python
class Car:
    def __init__(self, brand, colour):
        self.brand = brand
        self.colour = colour
        self.speed = 0  # Initial speed starts at rest

    def start(self):
        print(f"{self.brand} car engine started. Ready to drive!")

    def accelerate(self, increase):
        self.speed += increase
        print(f"Accelerating by {increase} km/h. Current Speed: {self.speed} km/h")

    def display(self):
        print(f"Brand:  {self.brand}")
        print(f"Colour: {self.colour}")
        print(f"Speed:  {self.speed} km/h")


# Create and test car
car1 = Car("Toyota", "White")

car1.start()
car1.accelerate(20)
car1.accelerate(30)
print("--- Vehicle Summary ---")
car1.display()
```

### Expected Output
```text
Toyota car engine started. Ready to drive!
Accelerating by 20 km/h. Current Speed: 20 km/h
Accelerating by 30 km/h. Current Speed: 50 km/h
--- Vehicle Summary ---
Brand:  Toyota
Colour: White
Speed:  50 km/h
```

---

# 11. Creating Multiple Objects from One Class

One of OOP's greatest superpowers is that **a single class definition can generate an arbitrary number of independent objects**.

Each object maintains its own private namespace and values. Mutating an attribute on one object has **zero side-effects** on any other object.

```python
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def display(self):
        print(f"Employee: {self.name} | Salary: ₹{self.salary}")


emp1 = Employee("Ravi", 25000)
emp2 = Employee("Meena", 30000)
emp3 = Employee("Kumar", 28000)

emp1.display()
emp2.display()
emp3.display()
```

### Memory State Representation:

```text
                     ┌──────────────────────┐
                     │    class Employee    │
                     └──────────┬───────────┘
         ┌──────────────────────┼──────────────────────┐
         ▼                      ▼                      ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│  Object: emp1    │   │  Object: emp2    │   │  Object: emp3    │
│  name: "Ravi"    │   │  name: "Meena"   │   │  name: "Kumar"   │
│  salary: 25000   │   │  salary: 30000   │   │  salary: 28000   │
└──────────────────┘   └──────────────────┘   └──────────────────┘
```

If we give `emp1` a raise (`emp1.salary += 5000`), `emp2.salary` and `emp3.salary` remain strictly unaffected.

---

# 12. Default Values in `__init__()`

Parameters in `__init__()` can declare default values using standard Python parameter syntax. When an argument is omitted during object creation, the default value is adopted automatically:

```python
class Student:
    def __init__(self, name, department="Computer Science"):
        self.name = name
        self.department = department

    def display(self):
        print(f"Name: {self.name} | Department: {self.department}")


# Uses default department "Computer Science"
student1 = Student("Arun")

# Overrides default department with "Mathematics"
student2 = Student("Priya", "Mathematics")

student1.display()
student2.display()
```

**Output:**
```text
Name: Arun | Department: Computer Science
Name: Priya | Department: Mathematics
```

---

# 13. Instance Attributes vs. Class Attributes

Python classes support two distinct scopes of attributes:

### 1. Instance Attributes
- Belong exclusively to **one specific instance**.
- Created and initialized inside methods using `self.attribute_name = value`.
- Stored in each object's private `__dict__`.

### 2. Class Attributes
- Belong to the **class itself**.
- Defined directly inside the class body, outside all methods.
- Shared across **all instances** created from that class.

```python
class Student:
    college = "Saveetha Engineering College"  # Class Attribute (Shared by all)

    def __init__(self, name):
        self.name = name                      # Instance Attribute (Unique to each)


student1 = Student("Arun")
student2 = Student("Priya")

# Accessing instance attributes
print(student1.name)     # Arun
print(student2.name)     # Priya

# Accessing class attribute via class name (Recommended)
print(Student.college)   # Saveetha Engineering College

# Accessing class attribute via instances
print(student1.college)  # Saveetha Engineering College
print(student2.college)  # Saveetha Engineering College
```

### Comparison Matrix

| Property | Instance Attribute | Class Attribute |
| :--- | :--- | :--- |
| **Owner** | The individual object | The class definition itself |
| **Declaration** | Inside methods using `self.variable` | Directly in class body, outside methods |
| **Memory Allocation** | Re-allocated in every instance | Stored once in the class object |
| **Sharing** | Not shared; unique per object | Shared by all instances |
| **Access Syntax** | `self.attr` or `object.attr` | `ClassName.attr` or `object.attr` |

> [!WARNING]
> **Attribute Shadowing Trap:**  
> If you assign to a class attribute using an instance (`student1.college = "New College"`), Python does **not** modify the class attribute for everyone. Instead, it creates a new *instance attribute* on `student1` that **shadows** the class attribute! To change a shared class attribute globally, always assign via the class name: `Student.college = "New College"`.

---

# 14. Calling Methods and Accessing Attributes with Dot Notation

In Python, the **dot operator (`.`)** is the universal syntax used to inspect an object's properties or invoke its behaviors.

### Syntax
```python
# Accessing an attribute value
value = object_name.attribute_name

# Modifying an attribute value
object_name.attribute_name = new_value

# Calling an instance method
object_name.method_name(arguments...)
```

### Complete Example
```python
class Mobile:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price

    def show_details(self):
        print(f"Mobile Brand: {self.brand}, Price: ₹{self.price}")


mobile1 = Mobile("Samsung", 25000)

# Accessing attributes via dot notation
print(mobile1.brand)  # Samsung
print(mobile1.price)  # 25000

# Invoking method via dot notation
mobile1.show_details()  # Mobile Brand: Samsung, Price: ₹25000

# Mutating attribute via dot notation
mobile1.price = 22000
mobile1.show_details()  # Mobile Brand: Samsung, Price: ₹22000
```

---

# 15. 5 Common Errors and Debugging Traps

When students write class-based programs in university exams and lab sessions, these 5 errors occur most frequently:

### Trap 1: Forgetting `self` in an Instance Method Definition
```python
# INCORRECT:
class Student:
    def display():  # Missing self!
        print("Hello")

s = Student()
s.display()
```
**Error:** `TypeError: Student.display() takes 0 positional arguments but 1 was given`  
**Why:** Python passed `s` automatically as the first argument, but `display()` had no parameter to receive it!  
**Correction:** Always define instance methods with `def display(self):`.

---

### Trap 2: Forgetting `self.` While Assigning Instance Attributes
```python
# INCORRECT:
class Student:
    def __init__(self, name):
        name = name  # Missing self!

s = Student("Arun")
print(s.name)
```
**Error:** `AttributeError: 'Student' object has no attribute 'name'`  
**Correction:** Write `self.name = name`.

---

### Trap 3: Misspelling the `__init__()` Method
```python
# INCORRECT:
class Student:
    def _init_(self, name):  # Single underscore instead of double!
        self.name = name

s = Student("Arun")
```
**Error:** `TypeError: Student() takes no arguments`  
**Why:** Python didn't find `__init__`, so it called the default empty constructor which accepts 0 arguments.  
**Correction:** Write `def __init__(self, name):` with two leading and two trailing underscores.

---

### Trap 4: Mismatched Parameter Counts
```python
# INCORRECT:
class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

s = Student("Arun")  # Missing age argument!
```
**Error:** `TypeError: Student.__init__() missing 1 required positional argument: 'age'`  
**Correction:** Pass all required arguments: `s = Student("Arun", 20)` or supply a default parameter.

---

### Trap 5: Accessing an Uninitialized Attribute
```python
# INCORRECT:
class Student:
    def __init__(self, name):
        self.name = name

s = Student("Arun")
print(s.roll_no)  # Never defined!
```
**Error:** `AttributeError: 'Student' object has no attribute 'roll_no'`  
**Correction:** Ensure every attribute accessed is initialized in `__init__()` or verified using `hasattr(s, 'roll_no')`.

---

# 16. Difference Between a Function and a Method

A very popular viva and exam comparison question:

```python
# A Standalone Function
def calculate_area(length, breadth):
    return length * breadth


# A Class Method
class Rectangle:
    def __init__(self, length, breadth):
        self.length = length
        self.breadth = breadth

    def calculate_area(self):  # Method bound to Rectangle
        return self.length * self.breadth
```

| Criteria | Function | Method |
| :--- | :--- | :--- |
| **Definition** | Defined independently in module/script scope using `def`. | Defined inside a `class` block. |
| **Association** | Free-floating; belongs to no specific object. | Bound to a class and its instances. |
| **Invocation** | Called directly by name: `function_name(args)`. | Called through an object using dot notation: `obj.method_name(args)`. |
| **First Argument** | Only receives parameters explicitly passed. | Implicitly receives the instance (`self`) as its first argument. |
| **Example** | `print()`, `len()`, `calculate_total()` | `student1.display()`, `account.deposit()` |

---

# 17. How Python Connects an Object to `self`

Let's demystify how Python's runtime engine evaluates method calls behind the curtain:

```python
class Student:
    def __init__(self, name):
        self.name = name

    def display(self):
        print("Student:", self.name)


student1 = Student("Arun")
student2 = Student("Priya")

student1.display()
student2.display()
```

When Python encounters:
```python
student1.display()
```
The interpreter performs an internal transformation called **method binding**:
1. It looks up the class of `student1`, which is `Student`.
2. It retrieves the function `Student.display`.
3. It passes `student1` as the first argument:
   $$\text{student1.display()} \iff \text{Student.display(student1)}$$
4. Inside `display(self)`, `self` receives `student1`.
5. Therefore, `self.name` resolves to `student1.name` (`"Arun"`).

Similarly, when evaluating `student2.display()`:
$$\text{student2.display()} \iff \text{Student.display(student2)}$$
Inside `display(self)`, `self` receives `student2`, printing `"Priya"`.

This elegant mechanism allows one single function definition to serve millions of distinct objects with zero state collision!

---

# 18. Quick Revision: 10 Important Definitions for Exams

1. **What is a Class?**  
   A class is a user-defined blueprint or prototype used to construct objects. It defines the attributes (data) and methods (behavior) that its instances possess.
2. **What is an Object?**  
   An object is an individual, concrete runtime instance of a class that occupies memory and maintains its own private attribute values.
3. **What is the `__init__()` method?**  
   `__init__()` is Python's special initialization method (constructor) that executes automatically whenever a new object is created to initialize its attributes.
4. **What is the purpose of `self`?**  
   `self` is a reference variable that points to the current object executing a method, enabling access to that specific object's attributes and methods.
5. **Is `self` a Python keyword?**  
   No. `self` is not a reserved Python keyword; it is a universally followed naming convention according to PEP 8.
6. **What is an Attribute?**  
   An attribute is a variable associated with an object or class that stores descriptive state or data.
7. **What is a Method?**  
   A method is a function defined inside a class body that defines the operations or actions an object can perform.
8. **Can a single class create multiple objects?**  
   Yes. One class definition can create unlimited independent objects, each with its own separate attribute values.
9. **What is the difference between `name` and `self.name`?**  
   `name` is a temporary local parameter that exists only during method execution, whereas `self.name` is an instance attribute permanently bound to the object in memory.
10. **What is the `pass` statement used for in a class?**  
    `pass` is a null statement placeholder that satisfies Python's indentation syntax when creating an empty class without attributes or methods yet.

---

# 19. Frequently Asked Examination Questions

### Short-Answer Questions (2 Marks)
1. Define a class in Python with syntax.
2. What is an object? Give an example of instantiating an object.
3. What is the role of `__init__()` in Python classes?
4. Explain the necessity of the `self` parameter in instance methods.
5. Is `self` a reserved keyword in Python? Justify.
6. Differentiate between an attribute and a method with examples.
7. What is an instance of a class?
8. Differentiate between a class and an object using a real-world analogy.
9. Why does `def display():` fail when called on an instance?
10. What is the role of the `pass` statement inside a class?

### Descriptive Questions (5 Marks / 10 Marks)
1. Explain the concepts of Classes and Objects in Python with a comprehensive real-time example (e.g., Student or Mobile).
2. Explain the purpose, syntax, and working mechanism of the `__init__()` method with a complete Python program.
3. Discuss the `self` argument in detail. Explain how Python maps `object.method()` to `Class.method(object)`.
4. Differentiate between Instance Attributes and Class Attributes with code examples and a memory layout diagram.
5. Write a Python program to model a `BankAccount` with `deposit()`, `withdraw()`, and `display_balance()` methods.

---

# 20. Practice Programs with Step-by-Step Solutions

### Practice 1: Rectangle (Area and Perimeter)
**Problem:** Create a `Rectangle` class with `length` and `breadth`. Implement methods to calculate and return its area ($l \times b$) and perimeter ($2(l + b)$).

```python
class Rectangle:
    def __init__(self, length, breadth):
        self.length = length
        self.breadth = breadth

    def area(self):
        return self.length * self.breadth

    def perimeter(self):
        return 2 * (self.length + self.breadth)


rect = Rectangle(10, 5)
print("Area:     ", rect.area())       # Area:      50
print("Perimeter:", rect.perimeter())  # Perimeter: 30
```

---

### Practice 2: Employee Payroll
**Problem:** Create an `Employee` class with `emp_id`, `name`, and `salary`. Add a method `give_raise(percentage)` to increase the salary.

```python
class Employee:
    def __init__(self, emp_id, name, salary):
        self.emp_id = emp_id
        self.name = name
        self.salary = salary

    def give_raise(self, percentage):
        self.salary += self.salary * (percentage / 100)
        print(f"{self.name} received a {percentage}% raise! New Salary: ₹{self.salary:.2f}")

    def display(self):
        print(f"ID: {self.emp_id} | Name: {self.name} | Salary: ₹{self.salary:.2f}")


emp = Employee(101, "Ravi", 50000)
emp.display()
emp.give_raise(10)
emp.display()
```

---

### Practice 3: Mobile Phone
**Problem:** Create a `Mobile` class with `brand`, `model`, and `price`. Create two objects and display their specifications.

```python
class Mobile:
    def __init__(self, brand, model, price):
        self.brand = brand
        self.model = model
        self.price = price

    def display(self):
        print(f"{self.brand} {self.model} - ₹{self.price}")


m1 = Mobile("Apple", "iPhone 15", 79999)
m2 = Mobile("Samsung", "Galaxy S24", 74999)

m1.display()
m2.display()
```

---

### Practice 4: Temperature Converter
**Problem:** Create a `Temperature` class storing a temperature in Celsius. Provide a method to convert it to Fahrenheit using $F = (C \times 9/5) + 32$.

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    def to_fahrenheit(self):
        return (self.celsius * 9 / 5) + 32


temp1 = Temperature(0)
temp2 = Temperature(100)
temp3 = Temperature(37)  # Human body temperature

print(f"0°C   = {temp1.to_fahrenheit()}°F")    # 32.0°F
print(f"100°C = {temp2.to_fahrenheit()}°F")  # 212.0°F
print(f"37°C  = {temp3.to_fahrenheit()}°F")   # 98.6°F
```

---

# 21. The One Complete Program to Remember for the Exam

If you can write, explain, and trace this single compact program from memory, you will pass any examination question on Python Classes and Objects:

```python
class Student:
    # Class attribute shared by all instances
    college = "ABC Engineering College"

    # Constructor / Initializer
    def __init__(self, name, age):
        self.name = name  # Instance attribute
        self.age = age    # Instance attribute

    # Instance method
    def display(self):
        print(f"Student: {self.name}, Age: {self.age}, College: {self.college}")


# Object Instantiation
student1 = Student("Arun", 20)
student2 = Student("Priya", 19)

# Method Invocations
student1.display()
student2.display()
```

### Expected Output
```text
Student: Arun, Age: 20, College: ABC Engineering College
Student: Priya, Age: 19, College: ABC Engineering College
```

### The 6 Core Takeaways:
1. `class Student:` defines the blueprint.
2. `student1` and `student2` are independent instances in memory.
3. `self.name` and `self.age` store instance data.
4. `def display(self):` defines instance behavior.
5. `__init__()` initializes the object automatically at birth.
6. `self` binds the method to the specific calling object.

---

# 22. Final Summary & Examination Checklist

- Classes and objects are the building blocks of Object-Oriented Programming in Python.
- A **class** provides the architectural template; **objects** are the tangible instances built from it.
- **Attributes** represent state; **methods** represent actions.
- The **`__init__()`** method sets initial attribute values when an object is instantiated.
- The **`self`** argument points to the current object and is passed automatically by Python during method calls.
- Mastering these concepts prepares you for advanced software engineering patterns in Unit IV and Unit V, including file-based object persistence, error handling, and data processing.

> [!TIP]
> **Pre-Exam Checklist Before Handing In Your Answer Sheet:**  
> 1. Did you spell `def __init__(self, ...):` with two underscores before and after `init`?  
> 2. Did you include `self` as the first parameter in every instance method?  
> 3. Did you prefix instance attributes with `self.` inside methods (`self.name = name`)?  
> 4. Did you call the constructor with parentheses `Student("Arun", 20)`?  
> 5. Did you use dot notation for method calls (`student1.display()`)?
