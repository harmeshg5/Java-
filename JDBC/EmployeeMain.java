
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Scanner;

public class EmployeeMain {

    public static void main(String[] args) {

        DBConnection.CheckDatabaseConnection();

        EmployeeOperations employeeOperations = new EmployeeOperations();

        EmployeeEntity employeeEntity = GetEmployeeEnityInputs();
        try {
            employeeOperations.addEmployee(employeeEntity);
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        EmployeeOperations.getEmployees();
        // Later, pass employeeEntity to your insert method
        // employeeOperations.addEmployee(employeeEntity);


    }

    public static EmployeeEntity GetEmployeeEnityInputs() {

        Scanner scanner = new Scanner(System.in);

        System.out.println("===== Enter Employee Details =====");

        System.out.print("Enter Employee Name: ");
        String name = scanner.nextLine();

        System.out.print("Enter Employee Email: ");
        String email = scanner.nextLine();

        System.out.print("Enter Department: ");
        String department = scanner.nextLine();

        System.out.print("Enter Salary: ");
        BigDecimal salary = scanner.nextBigDecimal();

        // Create Employee Entity
        EmployeeEntity employeeEntity = new EmployeeEntity(
                name,
                email,
                department,
                salary
        );

        System.out.println("\n===== Employee Details =====");
        System.out.println(employeeEntity);
        scanner.close();
        return employeeEntity;
    }


    public static void updateSalary() throws SQLException {

        Scanner scanner = new Scanner(System.in);

        System.out.println("===== Update Employee Salary =====");

        System.out.print("Enter Employee ID: ");
        long id = scanner.nextLong();

        System.out.print("Enter New Salary: ");
        BigDecimal salary = scanner.nextBigDecimal();

        EmployeeOperations employeeOperations = new EmployeeOperations();
        int rows = employeeOperations.updateSalary(id, salary);

        if (rows > 0) {
            System.out.println("Employee salary updated successfully!");
        } else {
            System.out.println("No employee found with ID: " + id);
        }
    }

    public static void deleteEmployee() throws SQLException {

        Scanner scanner = new Scanner(System.in);

        System.out.println("===== Delete Employee =====");

        System.out.print("Enter Employee ID: ");
        int id = scanner.nextInt();

        EmployeeOperations employeeOperations = new EmployeeOperations();
        int rows = employeeOperations.deleteEmployee(id);

        if (rows > 0) {
            System.out.println("Employee record deleted successfully!");
        } else {
            System.out.println("No employee found with ID: " + id);
        }
    }
}
