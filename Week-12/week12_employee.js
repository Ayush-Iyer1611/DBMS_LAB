// Week 12: Employee database
// Student: Ayush Iyer | USN: 1BF25CS059

use("1BF25CS059");
db.employees.drop();
db.createCollection("employees");

db.employees.insertMany([
  { EmpId: 10, Name: "ABC", Age: 25, Dept: "IT", Salary: 60000, Email_Id: "abc@gmail.com" },
  { EmpId: 11, Name: "ABC", Age: 30, Dept: "HR", Salary: 45000, Email_Id: "abc11@gmail.com" },
  { EmpId: 12, Name: "Rahul", Age: 28, Dept: "IT", Salary: 70000, Email_Id: "rahul@gmail.com" },
  { EmpId: 13, Name: "Priya", Age: 35, Dept: "HR", Salary: 55000, Email_Id: "priya@gmail.com" },
  { EmpId: 14, Name: "Arjun", Age: 40, Dept: "Finance", Salary: 28000, Email_Id: "arjun@gmail.com" },
  { EmpId: 15, Name: "Sneha", Age: 32, Dept: "IT", Salary: 80000, Email_Id: "sneha@gmail.com" }
]);

// 1. Display all employee records.
db.employees.find();

// 2. Display only employee name and department.
db.employees.find({}, { _id: 0, Name: 1, Dept: 1 });

// 3. Find IT employees with salary greater than 50000.
db.employees.find({ Dept: "IT", Salary: { $gt: 50000 } });

// 4. Find employees aged 25-35 in IT or HR; sort by salary descending.
db.employees.find({
  Age: { $gte: 25, $lte: 35 },
  Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 });

// 5. Display the three highest-paid employees.
db.employees.find().sort({ Salary: -1 }).limit(3);

// 6. Update the email address of employee 10.
db.employees.updateOne(
  { EmpId: 10 },
  { $set: { Email_Id: "ayush.updated10@example.com" } }
);

// 7. Increase salaries in the IT department by 5000.
db.employees.updateMany(
  { Dept: "IT" },
  { $inc: { Salary: 5000 } }
);

// 8. Rename employee 11 from ABC to FEM.
db.employees.updateOne(
  { EmpId: 11 },
  { $set: { Name: "FEM" } }
);

// 9. Delete employees whose salary is below 30000.
db.employees.deleteMany({ Salary: { $lt: 30000 } });

// 10. Display the records after modifications.
db.employees.find().sort({ EmpId: 1 });

// 11. Count employees and calculate average and maximum salary per department.
db.employees.aggregate([
  {
    $group: {
      _id: "$Dept",
      employee_count: { $sum: 1 },
      average_salary: { $avg: "$Salary" },
      maximum_salary: { $max: "$Salary" }
    }
  },
  { $sort: { _id: 1 } }
]);

// 12. Display departments whose average salary exceeds 50000.
db.employees.aggregate([
  { $group: { _id: "$Dept", average_salary: { $avg: "$Salary" } } },
  { $match: { average_salary: { $gt: 50000 } } }
]);

// 13. Count all remaining employee documents.
db.employees.countDocuments();
