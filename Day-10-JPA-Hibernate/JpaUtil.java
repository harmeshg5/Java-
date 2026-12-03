
package com.example;

import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Persistence;
import java.util.HashMap;
import java.util.Map;

public class JpaUtil {

    private static final EntityManagerFactory emf;

    static {
        Map<String, Object> properties = new HashMap<>();

        properties.put(
                "jakarta.persistence.jdbc.driver",
                "org.postgresql.Driver"
        );

        properties.put(
                "jakarta.persistence.jdbc.url",
                "jdbc:postgresql://localhost:5432/java_jdbc_db"
        );

        properties.put(
                "jakarta.persistence.jdbc.user",
                "postgres"
        );

        properties.put(
                "jakarta.persistence.jdbc.password",
                System.getenv("DB_PASSWORD")
        );

        properties.put(
                "hibernate.dialect",
                "org.hibernate.dialect.PostgreSQLDialect"
        );

        // For today's local learning project only.
        properties.put("hibernate.hbm2ddl.auto", "update");
        properties.put("hibernate.show_sql", "true");
        properties.put("hibernate.format_sql", "true");

        emf = Persistence.createEntityManagerFactory(
                "employee-unit",
                properties
        );
    }

    public static EntityManagerFactory getFactory() {
        return emf;
    }

    public static void close() {
        if (emf != null && emf.isOpen()) {
            emf.close();
        }
    }
}
