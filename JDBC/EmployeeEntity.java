import java.math.BigDecimal;

public class EmployeeEntity {

    private long id;
    private String name;
    private String email;
    private String department;
    private BigDecimal salary;

    public EmployeeEntity(){

    }

    public EmployeeEntity(String name, String email, String department, BigDecimal salary) {
        this.name = name;
        this.email = email;
        this.department = department;
        this.salary = salary;
    }

    public EmployeeEntity(long id, String name, String email, String department, BigDecimal salary) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.department = department;
        this.salary = salary;
    }

    public long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getDepartment() {
        return department;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    @Override
    public String toString() {
        return "EmployeeModal{id=" + id
                + ", name='" + name + "'"
                + ", email='" + email + "'"
                + ", department='" + department + "'"
                + ", salary=" + salary + "}";
    }
}
