package com.JDBC;

import com.learning.employee.util.DBConnection;
import java.sql.*;

public class EmployeeReader {

    public static void GetEmployees() {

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
}