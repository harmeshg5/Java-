package Day5_Task;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.logging.FileHandler;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.logging.SimpleFormatter;

public class StudentReportApp {

    private static final Logger LOGGER = Logger.getLogger(StudentReportApp.class.getName());
    private static final Path DEFAULT_INPUT = Paths.get("Day5_Task", "students.csv");
    private static final Path DEFAULT_REPORT = Paths.get("report.txt");
    private static final Path LOG_FILE = Paths.get("student-processing.log");

    private StudentReportApp() {
    }

    public static void main(String[] args) {
        try {
            configureLogging();
        } catch (IOException exception) {
            System.err.println("Unable to create the log file '" + LOG_FILE.toAbsolutePath()
                    + "': " + exception.getMessage());
            return;
        }

        if (args.length > 2) {
            LOGGER.warning("Invalid command-line arguments.");
            System.err.println("Usage: java Day5_Task.StudentReportApp [input.csv] [report.txt]");
            return;
        }

        try {
            Path input = args.length >= 1 ? Paths.get(args[0]) : DEFAULT_INPUT;
            Path report = args.length >= 2 ? Paths.get(args[1]) : DEFAULT_REPORT;
            ProcessingResult result = process(input);
            String reportContent = buildReport(result.students, result.invalidRows);
            writeReport(report, reportContent);
            System.out.print(reportContent);
            System.out.println("Report created: " + report.toAbsolutePath());
            LOGGER.info("Report created at " + report.toAbsolutePath()
                    + "; students processed: " + result.students.size()
                    + "; invalid rows skipped: " + result.invalidRows);
        } catch (IOException exception) {
            LOGGER.log(Level.SEVERE, "Unable to read the input or write the report.", exception);
            System.err.println("Student report could not be completed: " + exception.getMessage());
        } catch (IllegalArgumentException exception) {
            LOGGER.log(Level.SEVERE, exception.getMessage(), exception);
            System.err.println("Student report could not be completed: " + exception.getMessage());
        }
    }

    private static void configureLogging() throws IOException {
        FileHandler fileHandler = new FileHandler(LOG_FILE.toAbsolutePath().toString(), true);
        fileHandler.setFormatter(new SimpleFormatter());
        LOGGER.setUseParentHandlers(false);
        LOGGER.addHandler(fileHandler);
        LOGGER.setLevel(Level.INFO);
    }

    private static ProcessingResult process(Path input) throws IOException {
        List<Student> students = new ArrayList<>();
        Set<String> studentIds = new HashSet<>();
        int invalidRows = 0;

        try (BufferedReader reader = Files.newBufferedReader(input, StandardCharsets.UTF_8)) {
            String header = reader.readLine();
            if (header == null || !isExpectedHeader(header)) {
                throw new IllegalArgumentException(
                        "CSV must begin with the header: studentId,name,marks");
            }

            String row;
            int lineNumber = 1;
            while ((row = reader.readLine()) != null) {
                lineNumber++;
                if (row.trim().isEmpty()) {
                    continue;
                }

                try {
                    Student student = parseStudent(row);
                    if (!studentIds.add(student.getId())) {
                        throw new IllegalArgumentException("duplicate student ID '" + student.getId() + "'");
                    }
                    students.add(student);
                } catch (IllegalArgumentException exception) {
                    invalidRows++;
                    LOGGER.warning("Skipping CSV line " + lineNumber + ": " + exception.getMessage());
                }
            }
        }

        if (students.isEmpty()) {
            throw new IllegalArgumentException("CSV contains no valid student records.");
        }

        return new ProcessingResult(students, invalidRows);
    }

    private static boolean isExpectedHeader(String row) {
        String header = row.startsWith("\uFEFF") ? row.substring(1) : row;
        return header.trim().equalsIgnoreCase("studentId,name,marks");
    }

    private static Student parseStudent(String row) {
        List<String> fields = parseCsvRow(row);
        if (fields.size() != 3) {
            throw new IllegalArgumentException("expected 3 comma-separated fields");
        }

        String id = fields.get(0).trim();
        String name = fields.get(1).trim();
        String marksText = fields.get(2).trim();
        if (id.isEmpty() || name.isEmpty() || marksText.isEmpty()) {
            throw new IllegalArgumentException("student ID, name, and marks must not be blank");
        }

        double marks;
        try {
            marks = Double.parseDouble(marksText);
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException("marks must be a number", exception);
        }
        if (!Double.isFinite(marks) || marks < 0 || marks > 100) {
            throw new IllegalArgumentException("marks must be between 0 and 100");
        }

        return new Student(id, name, marks);
    }

    private static List<String> parseCsvRow(String row) {
        List<String> fields = new ArrayList<>();
        StringBuilder field = new StringBuilder();
        boolean quoted = false;
        boolean quoteClosed = false;

        for (int i = 0; i < row.length(); i++) {
            char character = row.charAt(i);
            if (quoted) {
                if (character == '"') {
                    if (i + 1 < row.length() && row.charAt(i + 1) == '"') {
                        field.append('"');
                        i++;
                    } else {
                        quoted = false;
                        quoteClosed = true;
                    }
                } else {
                    field.append(character);
                }
            } else if (character == ',') {
                fields.add(field.toString());
                field.setLength(0);
                quoteClosed = false;
            } else if (character == '"' && field.length() == 0 && !quoteClosed) {
                quoted = true;
            } else if (character == '"') {
                throw new IllegalArgumentException("quote found inside an unquoted field");
            } else if (quoteClosed && !Character.isWhitespace(character)) {
                throw new IllegalArgumentException("unexpected character after a quoted field");
            } else {
                field.append(character);
            }
        }

        if (quoted) {
            throw new IllegalArgumentException("unterminated quoted field");
        }
        fields.add(field.toString());
        return fields;
    }

    private static String buildReport(List<Student> students, int invalidRows) {
        List<Student> sortedStudents = students.stream()
                .sorted(Comparator.comparingDouble(Student::getMarks).reversed())
                .toList();
        List<Student> studentsAbove75 = students.stream()
                .filter(student -> student.getMarks() > 75)
                .toList();
        Student topper = sortedStudents.get(0);
        Student lowestScoringStudent = sortedStudents.get(sortedStudents.size() - 1);
        double averageMarks = students.stream()
                .mapToDouble(Student::getMarks)
                .average()
                .orElseThrow(() -> new IllegalArgumentException("Cannot report on an empty student list."));
        long passCount = students.stream().filter(student -> student.getMarks() >= 60).count();
        long failCount = students.size() - passCount;

        StringBuilder report = new StringBuilder();
        report.append("Student Grade Report").append(System.lineSeparator());
        report.append("====================").append(System.lineSeparator()).append(System.lineSeparator());
        appendStudentSection(report, "All Students", students);
        report.append(String.format(Locale.ROOT, "Average marks: %.2f%n", averageMarks));
        report.append("Topper: ");
        appendStudentSummary(report, topper);
        report.append("Lowest-scoring student: ");
        appendStudentSummary(report, lowestScoringStudent);
        report.append("Pass count (marks >= 60): ").append(passCount).append(System.lineSeparator());
        report.append("Fail count (marks < 60): ").append(failCount).append(System.lineSeparator());
        report.append("Invalid rows skipped: ").append(invalidRows).append(System.lineSeparator());
        report.append(System.lineSeparator());
        appendStudentSection(report, "Students Scoring Above 75", studentsAbove75);
        appendStudentSection(report, "Students Sorted by Marks (Descending)", sortedStudents);
        report.append("Grade counts:").append(System.lineSeparator());
        for (String grade : new String[]{"A", "B", "C", "D", "F"}) {
            long count = students.stream().filter(student -> student.getGrade().equals(grade)).count();
            report.append("  ").append(grade).append(": ").append(count).append(System.lineSeparator());
        }
        return report.toString();
    }

    private static void appendStudentSection(StringBuilder report, String heading, List<Student> students) {
        report.append(heading).append(System.lineSeparator());
        report.append("-".repeat(heading.length())).append(System.lineSeparator());
        report.append(String.format(Locale.ROOT, "%-12s %-24s %8s %7s%n",
                "Student ID", "Name", "Marks", "Grade"));
        for (Student student : students) {
            report.append(String.format(Locale.ROOT, "%-12s %-24s %8.2f %7s%n",
                    student.getId(), student.getName(), student.getMarks(), student.getGrade()));
        }
        report.append(System.lineSeparator());
    }

    private static void appendStudentSummary(StringBuilder report, Student student) {
        report.append(String.format(Locale.ROOT, "%s - %s (%.2f, Grade %s)%n",
                student.getId(), student.getName(), student.getMarks(), student.getGrade()));
    }

    private static void writeReport(Path report, String content) throws IOException {
        Path parent = report.toAbsolutePath().getParent();
        if (parent != null) {
            Files.createDirectories(parent);
        }
        try (BufferedWriter writer = Files.newBufferedWriter(report, StandardCharsets.UTF_8)) {
            writer.write(content);
        }
    }

    private static class ProcessingResult {
        private final List<Student> students;
        private final int invalidRows;

        private ProcessingResult(List<Student> students, int invalidRows) {
            this.students = students;
            this.invalidRows = invalidRows;
        }
    }
}
