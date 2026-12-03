var contacts = db.getSiblingDB("StudentContactDB");

contacts.Student.insertMany([
  {
    _id: 1001,
    StudentName: "Jun Smith",
    Address: "101 Glacier Lane, Aurora, IL 60505",
    Phones: [
      { PhoneNumber: "630-555-0101" }
    ]
  },
  {
    _id: 1002,
    StudentName: "Alice Johnson",
    Address: "202 Waterton Lane, Naperville, IL 60540",
    Phones: [
      { PhoneNumber: "630-555-0102" },
      { PhoneNumber: "630-555-0103" }
    ]
  },
  {
    _id: 1003,
    StudentName: "Isabella Taylor",
    Address: "404 Main St, Batavia, IL 60510",
    Phones: [
      { PhoneNumber: "630-555-0105" },
      { PhoneNumber: "630-555-0106" }
    ]
  },
  {
    _id: 1004,
    StudentName: "Daniel Lee",
    Address: "505 Java Lane, Oswego, IL 60543",
    Phones: [
      { PhoneNumber: "630-555-0107" }
    ]
  },
  {
    _id: 1005,
    StudentName: "Emily Garcia",
    Address: "606 Python Lane, Aurora, IL 60504",
    Phones: [
      { PhoneNumber: "630-555-0108" },
      { PhoneNumber: "630-555-0109" },
      { PhoneNumber: "630-555-0110" }
    ]
  }
]);