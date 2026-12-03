var contacts = db.getSiblingDB("StudentContactDBReferenced");

contacts.Student.insertMany([
  { _id: 1001, StudentName: "Jun Smith", Address: "101 Glacier Lane, Aurora, IL 60505" },
  { _id: 1002, StudentName: "Alice Johnson", Address: "202 Waterton Lane, Naperville, IL 60540" },
  { _id: 1003, StudentName: "Isabella Taylor", Address: "404 Main St, Batavia, IL 60510" },
  { _id: 1004, StudentName: "Daniel Lee", Address: "505 Java Lane, Oswego, IL 60543" },
  { _id: 1005, StudentName: "Emily Garcia", Address: "606 Python Lane, Aurora, IL 60504" }
]);

contacts.StudentPhone.createIndex(
  { StudentID: 1, PhoneNumber: 1 },
  { unique: true }
);

contacts.StudentPhone.insertMany([
  { StudentID: 1001, PhoneNumber: "630-555-0101" },
  { StudentID: 1002, PhoneNumber: "630-555-0102" },
  { StudentID: 1002, PhoneNumber: "630-555-0103" },
  { StudentID: 1003, PhoneNumber: "630-555-0105" },
  { StudentID: 1003, PhoneNumber: "630-555-0106" },
  { StudentID: 1004, PhoneNumber: "630-555-0107" },
  { StudentID: 1005, PhoneNumber: "630-555-0108" },
  { StudentID: 1005, PhoneNumber: "630-555-0109" },
  { StudentID: 1005, PhoneNumber: "630-555-0110" }
]);

/*
contacts.Student.aggregate([
  { $match: { _id: 1002 } },
  {
    $lookup: {
      from: "StudentPhone",
      localField: "_id",
      foreignField: "StudentID",
      as: "Phones"
    }
  }
]).toArray();

contacts.Student.aggregate([
  { $match: { StudentName: "Alice Johnson" } },
  {
    $lookup: {
      from: "StudentPhone",
      localField: "_id",
      foreignField: "StudentID",
      as: "Phones"
    }
  }
]).toArray();
*/