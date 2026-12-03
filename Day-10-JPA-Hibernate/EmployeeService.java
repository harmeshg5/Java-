package com.example.service;

import com.example.JpaUtil;
import com.example.entity.Employee;
import jakarta.persistence.EntityManager;
import java.math.BigDecimal;
import java.util.List;

public class EmployeeService {

    public void addEmployee(Employee employee) {
        EntityManager em =
                JpaUtil.getFactory().createEntityManager();

        try {
            em.getTransaction().begin();
            em.persist(employee);
            em.getTransaction().commit();
        } catch (Exception e) {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            throw e;
        } finally {
            em.close();
        }
    }

    public List<Employee> getAllEmployees() {
        EntityManager em =
                JpaUtil.getFactory().createEntityManager();

        try {
            return em.createQuery(
                    "SELECT e FROM Employee e ORDER BY e.id",
                    Employee.class
            ).getResultList();
        } finally {
            em.close();
        }
    }

    public Employee getEmployeeById(Long id) {
        EntityManager em =
                JpaUtil.getFactory().createEntityManager();

        try {
            return em.find(Employee.class, id);
        } finally {
            em.close();
        }
    }

    public void updateSalary(Long id, BigDecimal salary) {
        EntityManager em =
                JpaUtil.getFactory().createEntityManager();

        try {
            em.getTransaction().begin();

            Employee employee = em.find(Employee.class, id);

            if (employee != null) {
                employee.setSalary(salary);
            }

            em.getTransaction().commit();
        } catch (Exception e) {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            throw e;
        } finally {
            em.close();
        }
    }

    public void deleteEmployee(Long id) {
        EntityManager em =
                JpaUtil.getFactory().createEntityManager();

        try {
            em.getTransaction().begin();

            Employee employee = em.find(Employee.class, id);

            if (employee != null) {
                em.remove(employee);
            }

            em.getTransaction().commit();
        } catch (Exception e) {
            if (em.getTransaction().isActive()) {
                em.getTransaction().rollback();
            }
            throw e;
        } finally {
            em.close();
        }
    }
}