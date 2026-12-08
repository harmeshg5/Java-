# Employee Management API

A Spring Boot REST API for managing employee records in PostgreSQL. This is a
standalone Maven project nested inside the Java_Basic repository.

## Project setup

### Prerequisites

- JDK 21
- PostgreSQL running locally or reachable from this machine
- The included Maven Wrapper (Apache Maven 3.10.2); a separate Maven install is
  not required

Spring Boot version: **4.2.0**.

### Configure PostgreSQL

Create the database before starting the application:

```sql
CREATE DATABASE employee_management_db;
```

The default connection URL is
`jdbc:postgresql://localhost:5432/employee_management_db`. Set the connection
properties in `src/main/resources/application.properties`, or override them
with Spring Boot environment variables. For example, in PowerShell:

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:postgresql://localhost:5432/employee_management_db"
$env:SPRING_DATASOURCE_USERNAME = "postgres"
$env:SPRING_DATASOURCE_PASSWORD = "<your PostgreSQL password>"
```

The current `application.properties` has locally configured datasource
credentials. Replace them with environment-variable placeholders or an
untracked local configuration before committing; keep real credentials out of
source control. The application uses `spring.jpa.hibernate.ddl-auto=update`, so
Hibernate updates the schema when the application starts.

### Build, test, and run

From this directory (`Day-14-employee-management-SpringBoot`):

```powershell
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, use `./mvnw test` and `./mvnw spring-boot:run`. The API listens
on port `8080` by default.

## Architecture

Requests flow through four application layers:

1. **Controller** — `EmployeeController` maps HTTP requests under
   `/api/employees` and returns JSON responses.
2. **Service** — `EmployeeService` coordinates employee lookup, saving, and
   deletion.
3. **Repository** — `EmployeeRepository` extends Spring Data JPA's
   `JpaRepository<Employee, Long>` for persistence operations.
4. **Entity** — `Employee` maps to the PostgreSQL `employees` table using JPA.

The main class, `EmployeeManagementApplication`, enables Spring Boot component
scanning from the `com.example.employee` package. The controller also permits
cross-origin requests from `http://localhost:5173` for the development
frontend.

## REST API

Base URL: `http://localhost:8080/api/employees`

| Method | Path | Description | Success response |
| --- | --- | --- | --- |
| `GET` | `/api/employees` | List all employees | `200 OK`, JSON array |
| `GET` | `/api/employees/{id}` | Get an employee by ID | `200 OK`, JSON object; `404 Not Found` if absent |
| `POST` | `/api/employees` | Create an employee | `200 OK`, saved JSON object |
| `PUT` | `/api/employees/{id}` | Update an existing employee | `200 OK`, updated JSON object; `404 Not Found` if absent |
| `DELETE` | `/api/employees/{id}` | Delete an employee | `204 No Content`; `404 Not Found` if absent |

Example request body for `POST` and `PUT`:

```json
{
  "name": "Avery Patel",
  "email": "avery.patel@example.com",
  "department": "Engineering",
  "salary": 85000.00
}
```

The generated `id` is a `Long`; `salary` is a decimal value. The database
requires `name`, `email`, and `salary`, and `email` must be unique.

## Postman screenshots

Screenshot files were not present when this README was prepared. Capture the
requests and responses in Postman and replace each pending marker with the
corresponding image (recommended location: `docs/screenshots/`).

- **GET all employees** — pending: `docs/screenshots/postman-get-employees.png`
- **GET employee by ID** — pending: `docs/screenshots/postman-get-employee-by-id.png`
- **POST create employee** — pending: `docs/screenshots/postman-post-employee.png`
- **PUT update employee** — pending: `docs/screenshots/postman-put-employee.png`
- **DELETE employee** — pending: `docs/screenshots/postman-delete-employee.png`

## SQL verification screenshot

After creating or updating records through the API, verify them in PostgreSQL:

```sql
SELECT id, name, email, department, salary
FROM employees
ORDER BY id;
```

Screenshot pending: capture the query and its result in your SQL client and add
it as `docs/screenshots/sql-employees-verification.png`.

## Problems encountered and solutions

| Problem | Solution |
| --- | --- |
| `EmployeeRepository.java` was outside Maven's default Java source root, so the IDE reported syntax errors but could not resolve project types. | Moved the application classes into `src/main/java/com/example/employee/...` and declared the entity's `com.example.employee.entity` package. Import this folder's `pom.xml` as a Maven project in the IDE. |
| The application cannot connect to PostgreSQL when the database is stopped, missing, or the configured credentials do not match. | Start PostgreSQL, create `employee_management_db`, and set the datasource URL, username, and password to match the local server. |
| Datasource credentials are configured directly in `application.properties`. | Replace them with environment-variable placeholders or an untracked local configuration before committing. |
