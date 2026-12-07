import java.math.BigDecimal;
import java.sql.*;

public class EmployeeOperations {

    public static void getEmployees() {

        String sql = "SELECT * FROM employees";

        try (
                Connection con = DBConnection.getConnection();
                Statement stmt = con.createStatement();
                ResultSet rs = stmt.executeQuery(sql)
        ) {
            while (rs.next()) {

                long id = rs.getLong("id");
                String name = rs.getString("name");
                String email = rs.getString("email");
                String department = rs.getString("department");
                double salary = rs.getDouble("salary");

                System.out.println(
                        id + " | " + name + " | " +
                                email + " | " + department + " | " + salary
                );
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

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

            int rows = ps.executeUpdate();

            System.out.println(rows + " employee inserted.");
        }
    }

    public int updateSalary(long id, BigDecimal salary)
            throws SQLException {

        String sql =
                "UPDATE employees SET salary = ? WHERE id = ?";

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setBigDecimal(1, salary);
            ps.setLong(2, id);

            int rows = ps.executeUpdate();

            System.out.println(rows + " employee updated.");
            return  rows;
        }
    }

    public int deleteEmployee(long id)
            throws SQLException {

        String sql =
                "DELETE FROM employees WHERE id = ?";

        try (
                Connection con = DBConnection.getConnection();
                PreparedStatement ps = con.prepareStatement(sql)
        ) {

            ps.setLong(1, id);

            int rows = ps.executeUpdate();

            System.out.println(rows + " employee deleted.");
            return  rows;
        }
    }

    public ResultSet getEmployeeById(long id)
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
                    return rs;
                }
            }
        }

        return null;
    }
}