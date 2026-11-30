// Week 10: Customer database
// Student: Ayush Iyer | USN: 1BF25CS059

use("1BF25CS059");
db.Customers.drop();
db.createCollection("Customers");

db.Customers.insertMany([
  { Cust_id: 101, Acc_Bal: 1500, Acc_Type: "Z" },
  { Cust_id: 102, Acc_Bal: 800, Acc_Type: "Z" },
  { Cust_id: 103, Acc_Bal: 2000, Acc_Type: "Z" },
  { Cust_id: 101, Acc_Bal: 1000, Acc_Type: "Z" },
  { Cust_id: 104, Acc_Bal: 2500, Acc_Type: "S" },
  { Cust_id: 102, Acc_Bal: 600, Acc_Type: "Z" },
  { Cust_id: 105, Acc_Bal: 3000, Acc_Type: "S" }
]);

// 1. Display all customer documents.
db.Customers.find();

// 2. For type Z, calculate each customer's total balance and retain totals > 1200.
db.Customers.aggregate([
  { $match: { Acc_Type: "Z" } },
  { $group: { _id: "$Cust_id", total_balance: { $sum: "$Acc_Bal" } } },
  { $match: { total_balance: { $gt: 1200 } } },
  { $sort: { _id: 1 } }
]);

// 3. Calculate each customer's minimum and maximum balance.
db.Customers.aggregate([
  {
    $group: {
      _id: "$Cust_id",
      minimum_balance: { $min: "$Acc_Bal" },
      maximum_balance: { $max: "$Acc_Bal" }
    }
  },
  { $sort: { _id: 1 } }
]);

// 4. Export the Customers collection as CSV using Compass:
//    select Customers -> Export Collection -> CSV.
// 5. Import data/customers.csv using Compass:
//    select the target database -> Add Data -> Import File.
