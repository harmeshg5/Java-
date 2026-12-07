import java.math.BigDecimal;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class EmployeeDAO_Implementation implements EmployeeDAO_Interface {

    @Override
    public void addEmployee(EmployeeEntity employee)
            throws SQLException {

        String sql = """
            INSERT INTO employees
            (name, email, department, salary)
            VALUES (?, ?, ?, ?)
            """;

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setString(1, employee.getName());
            ps.setString(2, employee.getEmail());
            ps.setString(3, employee.getDepartment());
            ps.setBigDecimal(4, employee.getSalary());

            ps.executeUpdate();
        }
    }

    @Override
    public EmployeeEntity getEmployeeById(long id)
            throws SQLException {

        String sql =
                "SELECT * FROM employees WHERE id = ?";

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setLong(1, id);

            try (ResultSet rs = ps.executeQuery()) {

                if (rs.next()) {
                    return mapEmployee(rs);
                }
            }
        }

        return null;
    }

    @Override
    public List<EmployeeEntity> getAllEmployees()
            throws SQLException {

        List<EmployeeEntity> employees = new ArrayList<>();

        String sql = "SELECT * FROM employees ORDER BY id";

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql);
                ResultSet rs = ps.executeQuery()
        ) {

            while (rs.next()) {
                employees.add(mapEmployee(rs));
            }
        }

        return employees;
    }

    @Override
    public void updateEmployee(EmployeeEntity employee)
            throws SQLException {

        String sql = """
            UPDATE employees
            SET name = ?,
                email = ?,
                department = ?,
                salary = ?
            WHERE id = ?
            """;

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setString(1, employee.getName());
            ps.setString(2, employee.getEmail());
            ps.setString(3, employee.getDepartment());
            ps.setBigDecimal(4, employee.getSalary());
            ps.setLong(5, employee.getId());

            ps.executeUpdate();
        }
    }

    @Override
    public void deleteEmployee(long id)
            throws SQLException {

        String sql =
                "DELETE FROM employees WHERE id = ?";

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setLong(1, id);
            ps.executeUpdate();
        }
    }

    private EmployeeEntity mapEmployee(ResultSet rs)
            throws SQLException {

        return new EmployeeEntity(
                rs.getLong("id"),
                rs.getString("name"),
                rs.getString("email"),
                rs.getString("department"),
                rs.getBigDecimal("salary")
        );
    }
}