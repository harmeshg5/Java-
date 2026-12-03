package com.learning.employee.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

        private static final String URL = "jdbc:postgresql://localhost:5432/java_jdbc_db";

        private static final String USER = "postgres";

        private static final String PASSWORD = System.getenv("DB_PASSWORD");

        public static Connection getConnection()
                        throws SQLException {

                if (PASSWORD == null || PASSWORD.isBlank()) {
                        throw new IllegalStateException(
                                        "DB_PASSWORD environment variable is not configured");
                }

                return DriverManager.getConnection(
                                URL,
                                USER,
                                PASSWORD);
        }
}
