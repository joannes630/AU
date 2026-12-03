DROP DATABASE IF EXISTS StudentContactDB;
CREATE DATABASE StudentContactDB;
USE StudentContactDB;

CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(100) NOT NULL,
    Address VARCHAR(255)
);

CREATE TABLE StudentPhone (
    StudentID INT NOT NULL,
    PhoneNumber VARCHAR(25) NOT NULL,
    PRIMARY KEY (StudentID, PhoneNumber),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
);

INSERT INTO Student (StudentID, StudentName, Address) VALUES
    (1001, 'Jun Smith', '101 Glacier Lane, Aurora, IL 60505'),
    (1002, 'Alice Johnson', '202 Waterton Lane, Naperville, IL 60540'),
    (1003, 'Isabella Taylor', '404 Main St, Batavia, IL 60510'),
    (1004, 'Daniel Lee', '505 Java Lane, Oswego, IL 60543'),
    (1005, 'Emily Garcia', '606 Pyton Lane, Aurora, IL 60504');

INSERT INTO StudentPhone (StudentID, PhoneNumber) VALUES
    (1001, '630-555-0101'),
    (1002, '630-555-0102'),
    (1002, '630-555-0103'),
    (1003, '630-555-0105'),
    (1003, '630-555-0106'),
    (1004, '630-555-0107'),
    (1005, '630-555-0108'),
    (1005, '630-555-0109'),
    (1005, '630-555-0110');

-- Show one row per phone number, with the student's name and address.
SELECT
    s.StudentID,
    s.StudentName,
    s.Address,
    p.PhoneNumber
FROM Student AS s
JOIN StudentPhone AS p ON p.StudentID = s.StudentID
ORDER BY s.StudentID, p.PhoneNumber;