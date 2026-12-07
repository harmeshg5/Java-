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

    public static boolean CheckDatabaseConnection() {
        try (Connection connection = DBConnection.getConnection()) {

            if (connection != null && !connection.isClosed()) {

                System.out.println("PostgreSQL Connection Successful!");
                System.out.println("Database: java_jdbc_db");
                return true;
            }

        } catch (SQLException e) {

            System.out.println("PostgreSQL Connection Failed!");
            e.printStackTrace();

        } catch (IllegalStateException e) {

            System.out.println(e.getMessage());

        }
        return false;
    }
}
