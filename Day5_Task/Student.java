package Day5_Task;

public class Student {

    private final String id;
    private final String name;
    private final double marks;

    public Student(String id, String name, double marks) {
        if (id == null || id.trim().isEmpty()) {
            throw new IllegalArgumentException("Student ID must not be blank.");
        }
        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Student name must not be blank.");
        }
        if (!Double.isFinite(marks) || marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100.");
        }

        this.id = id.trim();
        this.name = name.trim();
        this.marks = marks;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getMarks() {
        return marks;
    }

    public String getGrade() {
        if (marks >= 90) return "A";
        if (marks >= 80) return "B";
        if (marks >= 70) return "C";
        if (marks >= 60) return "D";
        return "F";
    }
}
