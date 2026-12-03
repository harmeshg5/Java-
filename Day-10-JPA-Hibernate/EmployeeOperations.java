
import java.math.BigDecimal;

class EmployeeOperations {

    public static void CreateEmployee()
    {
        EntityManager em = JpaUtil.getFactory().createEntityManager();

        try {
            em.getTransaction().begin();

            Employee employee = new Employee(
                    "Amit Sharma",
                    "amit@example.com",
                    "IT",
                    new BigDecimal("65000.00")
            );

            em.persist(employee);

            em.getTransaction().commit();

            System.out.println("Created: " + employee);
        } catch (
                Exception e) {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            e.printStackTrace();
        } finally {
            em.close();
        }
    }

    public  static  void ReadEmployee(){
        Employee employee = em.find(Employee.class, 1L);

        if (employee != null) {
            System.out.println(employee);
        }
    }

    public  static  void  UpdateEmployee(){
        em.getTransaction().begin();

        Employee employee = em.find(Employee.class, 1L);

        if (employee != null) {
            employee.setDepartment("Engineering");
            employee.setSalary(new BigDecimal("75000.00"));
        }

        em.getTransaction().commit();
    }

    public  static  void  DeleteEmployee(){
        em.getTransaction().begin();

        Employee employee = em.find(Employee.class, 1L);

        if (employee != null) {
            em.remove(employee);
        }

        em.getTransaction().commit();
    }
}