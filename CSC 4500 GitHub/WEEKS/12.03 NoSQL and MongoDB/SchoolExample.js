var school = db.getSiblingDB("SchoolExample");

var majors = [
    { _id: 1, MajorName: "Biology" },
    { _id: 2, MajorName: "Computer Science" },
    { _id: 3, MajorName: "Mathematics" },
    { _id: 4, MajorName: "Cybersecurity" }
];

var courses = [
    { _id: "CSC1700", CourseName: "Introduction to Programming", Credits: 3 },
    { _id: "CSC2500", CourseName: "Data Structures", Credits: 3 },
    { _id: "CSC4500", CourseName: "Database Systems", Credits: 3 },
    { _id: "BIO1100", CourseName: "General Biology", Credits: 4 },
    { _id: "BIO2200", CourseName: "Ecology", Credits: 4 },
    { _id: "MAT1500", CourseName: "College Algebra", Credits: 3 },
    { _id: "MAT2100", CourseName: "Calculus I", Credits: 4 },
    { _id: "ENG1010", CourseName: "College Writing", Credits: 3 },
    { _id: "BUS2000", CourseName: "Principles of Management", Credits: 3 },
    { _id: "HIS1010", CourseName: "World History", Credits: 3 }
];

school.Major.insertMany(majors);
school.Course.insertMany(courses);

// Copy the catalog values into the embedded documents.
function embeddedMajor(majorId) {
    var major = majors.find(item => item._id === majorId);
    return { MajorID: major._id, MajorName: major.MajorName };
}

function enrollment(courseId, semester, grade) {
    var course = courses.find(item => item._id === courseId);
    return {
        Course: {
            CourseID: course._id,
            CourseName: course.CourseName,
            Credits: course.Credits
        },
        Semester: semester,
        Grade: grade
    };
}

school.Student.insertMany([
    {
        _id: 1001,
        StudentName: "Jun Smith",
        Address: "101 Example Lane, Aurora, IL 60505",
        PhoneNumbers: ["630-555-0101"],
        Majors: [embeddedMajor(1)],
        Enrollments: [
            enrollment("BIO1100", "Spring 2026", "A"),
            enrollment("BIO2200", "Fall 2026", "B+"),
            enrollment("ENG1010", "Fall 2026", "A-")
        ]
    },
    {
        _id: 1002,
        StudentName: "Alice Johnson",
        Address: "202 Example Lane, Naperville, IL 60540",
        PhoneNumbers: ["630-555-0102", "630-555-0103"],
        Majors: [embeddedMajor(2), embeddedMajor(4)],
        Enrollments: [
            enrollment("CSC1700", "Spring 2026", "A"),
            enrollment("CSC2500", "Fall 2026", "B+"),
            enrollment("MAT1500", "Spring 2026", "B")
        ]
    },
    {
        _id: 1003,
        StudentName: "Isabella Taylor",
        Address: "404 Example Lane, Batavia, IL 60510",
        PhoneNumbers: ["630-555-0104"],
        Majors: [embeddedMajor(3)],
        Enrollments: [
            enrollment("MAT1500", "Spring 2026", "A-"),
            enrollment("MAT2100", "Fall 2026", "A"),
            enrollment("HIS1010", "Fall 2026", "B+")
        ]
    },
    {
        _id: 1004,
        StudentName: "Daniel Lee",
        Address: "505 Example Lane, Oswego, IL 60543",
        PhoneNumbers: ["630-555-0105"],
        Majors: [embeddedMajor(2), embeddedMajor(4)],
        Enrollments: [
            enrollment("CSC2500", "Spring 2026", "A-"),
            enrollment("CSC4500", "Fall 2026", "A"),
            enrollment("BUS2000", "Fall 2026", "B")
        ]
    },
    {
        _id: 1005,
        StudentName: "Emily Garcia",
        Address: "606 Example Lane, Aurora, IL 60504",
        PhoneNumbers: ["630-555-0106"],
        Majors: [embeddedMajor(3)],
        Enrollments: [
            enrollment("MAT1500", "Spring 2026", "A"),
            enrollment("MAT2100", "Fall 2026", "A-"),
            enrollment("CSC1700", "Fall 2026", "B+")
        ]
    }
]);

function calculateGPA(student) {
    var gradePoints = {
        A: 4.0,
        "A-": 3.7,
        "B+": 3.3,
        B: 3.0
    };

    var totalPoints = 0;
    var totalCredits = 0;

    for (var enrollment of student.Enrollments) {
        var credits = enrollment.Course.Credits;
        totalPoints += gradePoints[enrollment.Grade] * credits;
        totalCredits += credits;
    }

    return totalCredits > 0 ? totalPoints / totalCredits : null;
}

db.Student.find({ _id: 1002 });

db.Student.find({StudentName: "Daniel Lee"});



db.Student.find(
    { "Majors.MajorName": "Computer Science" }
);

// 1. 
db.Student.find({StudentName: "Daniel Lee"},
    {_id: 0, Address: 1, PhoneNumbers: 1}
);

// 2.
db.Student.find(
    { "Majors.MajorName": "Computer Science" },
    { _id: 0, StudentName: 1 }
);

// 3. 
var student = school.Student.findOne({ _id: 1004 });
var gpa = calculateGPA(student);
print(gpa.toFixed(2));

// 4.
// To print the grades for all courses of one student
const student = db.Student.findOne(
  { StudentName: "Emily Garcia" },
  { _id: 0, "Enrollments.Course.CourseName": 1, "Enrollments.Grade": 1 }
)

if (student) {
  print(
    (student.Enrollments ?? [])
      .map(({ Course, Grade }) => `${Course.CourseName} - ${Grade}`)
      .join("\n")
  )
} else {
  print("Student not found.")
}