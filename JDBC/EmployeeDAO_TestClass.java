import java.math.BigDecimal;
import java.sql.SQLException;

public class EmployeeDAO_TestClass {

    public static void main(String[] args) {

        EmployeeDAO_Interface dao = new EmployeeDAO_Implementation();

        try {

            EmployeeEntity employee = new EmployeeEntity(
                    "Vikram",
                    "vikram@example.com",
                    "IT",
                    new BigDecimal("90000.00")
            );

            dao.addEmployee(employee);

            System.out.println("Employee added!");

            for (EmployeeEntity e : dao.getAllEmployees()) {

                System.out.println(
                        e.getId() + " | " +
                                e.getName() + " | " +
                                e.getDepartment() + " | " +
                                e.getSalary()
                );
            }

        } catch (SQLException e) {

            e.printStackTrace();
        }
    }
}