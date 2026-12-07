# Java Basic

A Java practice project covering core Java concepts, collections, streams, lambda expressions, method references, Optional, exception handling, and basic DSA problems.

## Project Structure

```text
Java_Basic
├── src/
│   ├── Employee.java
│   ├── EmployeeService.java
│   ├── EmployeeAnalytics.java
│   ├── EmployeeRepository.java
│   ├── InvalidSalaryException.java
│   ├── EmployeeNotFoundException.java
│   ├── LambdaExercises.java
│   ├── MethodReferenceExercises.java
│   ├── StreamExercises.java
│   ├── OptionalExercises.java
│   └── ExceptionExercises.java
├── Day5_Task/
│   ├── Student.java
│   ├── StudentReportApp.java
│   └── students.csv
├── dsa/
│   ├── MoveZeroes.java
│   └── BestTimeToBuySellStock.java
└── README.md
```

## Modules

### Core Classes
- `Employee.java` - Employee model with validation and display support.
- `EmployeeRepository.java` - In-memory employee data source.
- `EmployeeService.java` - Employee lookup and update operations.
- `EmployeeAnalytics.java` - Salary and department analytics.

### Exception Handling
- `InvalidSalaryException.java` - Custom runtime exception for invalid salary values.
- `EmployeeNotFoundException.java` - Custom runtime exception for missing employees.
- `ExceptionExercises.java` - Demonstrates handling custom and runtime exceptions.

### Java 8+ Exercises
- `LambdaExercises.java` - Lambda expressions with predicates, functions, comparators, and consumers.
- `MethodReferenceExercises.java` - Static, instance, and constructor method references.
- `StreamExercises.java` - Filtering, mapping, sorting, distinct, reduce, aggregation, and reporting.
- `OptionalExercises.java` - Optional search, `orElse`, `orElseThrow`, `filter`, and Optional pipelines.

### DSA
- `MoveZeroes.java` - Moves zeroes to the end while preserving non-zero order.
- `BestTimeToBuySellStock.java` - Finds maximum profit from a single buy/sell transaction.

## Compile

```bash
javac -d out src/*.java dsa/*.java Day5_Task/*.java
```

## Run Examples

```bash
java -cp out LambdaExercises
java -cp out MethodReferenceExercises
java -cp out StreamExercises
java -cp out OptionalExercises
java -cp out ExceptionExercises
java -cp out MoveZeroes
java -cp out BestTimeToBuySellStock
```

## Day 5 Student Grade Report

Run the CSV-based student report from the project root:

```bash
javac -d out Day5_Task/*.java
java -cp out Day5_Task.StudentReportApp
```

By default, the application reads `Day5_Task/students.csv` and writes
`report.txt` in the project root. Provide optional input and report paths as
arguments to use different files:

```bash
java -cp out Day5_Task.StudentReportApp input.csv report.txt
```

The CSV requires the header `studentId,name,marks`. Marks must be numeric and
between 0 and 100. Grades are A (90-100), B (80-89.99), C (70-79.99),
D (60-69.99), and F (below 60). The report and console output include every
student, average marks, topper, lowest-scoring student, students scoring above
75, marks-descending order, pass/fail counts (pass is 60 or above), and grade
counts. Invalid data rows are logged and skipped; the report includes how many
rows were skipped. Processing errors are reported in the console and logged
to `student-processing.log` in the project root.
