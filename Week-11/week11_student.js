// Week 11: Student database
// Student: Ayush Iyer | USN: 1BF25CS059

use("1BF25CS059");
db.student2.drop();
db.createCollection("student2");

db.student2.insertMany([
  { Rollno: 10, Name: "ABC", Age: 20, ContactNo: "9876543210", Email_Id: "abc@gmail.com" },
  { Rollno: 11, Name: "ABC", Age: 21, ContactNo: "9876543211", Email_Id: "abc11@gmail.com" },
  { Rollno: 12, Name: "Rahul", Age: 22, ContactNo: "9876543212", Email_Id: "rahul@gmail.com" },
  { Rollno: 13, Name: "Priya", Age: 19, ContactNo: "9876543213", Email_Id: "priya@gmail.com" },
  { Rollno: 14, Name: "Arjun", Age: 23, ContactNo: "9876543214", Email_Id: "arjun@gmail.com" }
]);

// 1. Display all student records.
db.student2.find();

// 2. Change the email address for roll number 10.
db.student2.updateOne(
  { Rollno: 10 },
  { $set: { Email_Id: "ayush.updated10@example.com" } }
);

// 3. Change the name for roll number 11.
db.student2.updateOne(
  { Rollno: 11 },
  { $set: { Name: "FEM" } }
);

// 4. Display the modified student records.
db.student2.find().sort({ Rollno: 1 });

// 5. Count the documents in the collection.
db.student2.countDocuments();

// 6. Export student2 as CSV using MongoDB Compass.
// 7. Import data/students.csv using MongoDB Compass and verify the count.
