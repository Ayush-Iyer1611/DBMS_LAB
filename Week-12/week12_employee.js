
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


db.employees.find();

db.employees.find({}, { _id: 0, Name: 1, Dept: 1 });


db.employees.find({ Dept: "IT", Salary: { $gt: 50000 } });


db.employees.find({
  Age: { $gte: 25, $lte: 35 },
  Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 });

db.employees.find().sort({ Salary: -1 }).limit(3);


db.employees.updateOne(
  { EmpId: 10 },
  { $set: { Email_Id: "ayush.updated10@example.com" } }
);

db.employees.updateMany(
  { Dept: "IT" },
  { $inc: { Salary: 5000 } }
);

db.employees.updateOne(
  { EmpId: 11 },
  { $set: { Name: "FEM" } }
);

db.employees.deleteMany({ Salary: { $lt: 30000 } });

db.employees.find().sort({ EmpId: 1 });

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

db.employees.aggregate([
  { $group: { _id: "$Dept", average_salary: { $avg: "$Salary" } } },
  { $match: { average_salary: { $gt: 50000 } } }
]);

// 13. Count all remaining employee documents.
db.employees.countDocuments();
