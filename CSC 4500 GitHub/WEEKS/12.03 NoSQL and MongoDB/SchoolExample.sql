DROP DATABASE IF EXISTS SchoolExample;
CREATE DATABASE SchoolExample;
USE SchoolExample;

CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(100) NOT NULL,
    Address VARCHAR(255)
);

CREATE TABLE Major (
    MajorID INT PRIMARY KEY,
    MajorName VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Course (
    CourseID CHAR(7) PRIMARY KEY,
    CourseName VARCHAR(100) NOT NULL,
    Credits INT NOT NULL
);

CREATE TABLE StudentMajor (
    StudentID INT NOT NULL,
    MajorID INT NOT NULL,
    PRIMARY KEY (StudentID, MajorID),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (MajorID) REFERENCES Major(MajorID)
);

CREATE TABLE StudentPhone (
    StudentID INT NOT NULL,
    PhoneNumber VARCHAR(25) NOT NULL,
    PRIMARY KEY (StudentID, PhoneNumber),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
);

CREATE TABLE Enrollment (
    StudentID INT NOT NULL,
    CourseID CHAR(7) NOT NULL,
    Semester VARCHAR(20) NOT NULL,
    Grade VARCHAR(2),
    PRIMARY KEY (StudentID, CourseID, Semester),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
);

INSERT INTO Student (StudentID, StudentName, Address) VALUES
    (1001, 'Jun Smith',       '101 Spring Lane, Aurora, IL 60505'),
    (1002, 'Alice Johnson',   '202 Prairie St, Naperville, IL 60540'),
    (1003, 'Isabella Taylor', '404 Main St, Chicago, IL 60510'),
    (1004, 'Daniel Lee',      '505 Glacier Lane, Oswego, IL 60543'),
    (1005, 'Emily Garcia',    '606 Waterton Dr, Streamwood, IL 60504');

INSERT INTO Major (MajorID, MajorName) VALUES
    (1, 'Biology'),
    (2, 'Computer Science'),
    (3, 'Mathematics'),
    (4, 'Cybersecurity');

INSERT INTO Course (CourseID, CourseName, Credits) VALUES
    ('CSC1700', 'Introduction to Programming', 3),
    ('CSC2500', 'Data Structures', 3),
    ('CSC4500', 'Database Systems', 3),
    ('BIO1100', 'General Biology', 4),
    ('BIO2200', 'Ecology', 4),
    ('MAT1500', 'College Algebra', 3),
    ('MAT2100', 'Calculus I', 4),
    ('ENG1010', 'College Writing', 3),
    ('BUS2000', 'Principles of Management', 3),
    ('HIS1010', 'World History', 3);

INSERT INTO StudentMajor (StudentID, MajorID) VALUES
    (1001, 1),
    (1002, 2),
    (1002, 4),
    (1003, 3),
    (1004, 2),
    (1004, 4),
    (1005, 3);

INSERT INTO StudentPhone (StudentID, PhoneNumber) VALUES
    (1001, '630-555-0101'),
    (1002, '630-555-0102'),
    (1002, '630-555-0103'),
    (1003, '630-555-0104'),
    (1004, '630-555-0105'),
    (1005, '630-555-0106');

INSERT INTO Enrollment (StudentID, CourseID, Semester, Grade) VALUES
    (1001, 'BIO1100', 'Spring 2026', 'A'),
    (1001, 'BIO2200', 'Fall 2026',   'B+'),
    (1001, 'ENG1010', 'Fall 2026',   'A-'),
    (1002, 'CSC1700', 'Spring 2026', 'A'),
    (1002, 'CSC2500', 'Fall 2026',   'B+'),
    (1002, 'MAT1500', 'Spring 2026', 'B'),
    (1003, 'MAT1500', 'Spring 2026', 'A-'),
    (1003, 'MAT2100', 'Fall 2026',   'A'),
    (1003, 'HIS1010', 'Fall 2026',   'B+'),
    (1004, 'CSC2500', 'Spring 2026', 'A-'),
    (1004, 'CSC4500', 'Fall 2026',   'A'),
    (1004, 'BUS2000', 'Fall 2026',   'B'),
    (1005, 'MAT1500', 'Spring 2026', 'A'),
    (1005, 'MAT2100', 'Fall 2026',   'A-'),
    (1005, 'CSC1700', 'Fall 2026',   'B+');

-- List students with their address and all their majors.
SELECT
    s.StudentID,
    s.StudentName,
    s.Address,
    GROUP_CONCAT(m.MajorName ORDER BY m.MajorName SEPARATOR ', ') AS Majors
FROM Student AS s
LEFT JOIN StudentMajor AS sm ON sm.StudentID = s.StudentID
LEFT JOIN Major AS m ON m.MajorID = sm.MajorID
GROUP BY s.StudentID, s.StudentName, s.Address
ORDER BY s.StudentID;

-- List enrollments with student names, course names, semesters, and grades.
SELECT
    s.StudentName,
    c.CourseName,
    e.Semester,
    e.Grade
FROM Enrollment AS e
JOIN Student AS s ON s.StudentID = e.StudentID
JOIN Course AS c ON c.CourseID = e.CourseID
ORDER BY s.StudentID, c.CourseName, e.Semester;

-- List student phone numbers. Alice appears twice because she has two numbers.
SELECT s.StudentID, s.StudentName, p.PhoneNumber
FROM Student AS s
JOIN StudentPhone AS p ON p.StudentID = s.StudentID
ORDER BY s.StudentID, p.PhoneNumber;
