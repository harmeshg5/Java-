import java.sql.SQLException;
import java.util.List;

public interface EmployeeDAO_Interface {

    void addEmployee(EmployeeEntity employee)
            throws SQLException;

    EmployeeEntity getEmployeeById(long id)
            throws SQLException;

    List<EmployeeEntity> getAllEmployees()
            throws SQLException;

    void updateEmployee(EmployeeEntity employee)
            throws SQLException;

    void deleteEmployee(long id)
            throws SQLException;
}