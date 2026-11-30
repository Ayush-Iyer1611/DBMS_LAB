

use("1BF25CS059");

db.restaurants.drop();
db.createCollection("restaurants");

db.restaurants.insertMany([
  { restaurant_id: "3001", name: "ABC Restaurant", borough: "Bronx", cuisine: "Indian", address: { zipcode: "10452" }, grades: [{ score: 5 }, { score: 8 }, { score: 12 }] },
  { restaurant_id: "3002", name: "Food Palace", borough: "Brooklyn", cuisine: "Chinese", address: { zipcode: "10001" }, grades: [{ score: 6 }, { score: 9 }] },
  { restaurant_id: "3003", name: "Pizza House", borough: "Queens", cuisine: "Italian", address: { zipcode: "11372" }, grades: [{ score: 15 }, { score: 7 }] },
  { restaurant_id: "3004", name: "Morris Park Bake Shop", borough: "Bronx", cuisine: "Bakery", address: { zipcode: "10462" }, grades: [{ score: 2 }, { score: 6 }] },
  { restaurant_id: "3005", name: "Royal Hotel", borough: "Manhattan", cuisine: "Continental", address: { zipcode: "10010" }, grades: [{ score: 4 }, { score: 18 }] },
  { restaurant_id: "3006", name: "Spicy Hub", borough: "Brooklyn", cuisine: "Indian", address: { zipcode: "11201" }, grades: [{ score: 9 }, { score: 10 }] },
  { restaurant_id: "3007", name: "Burger Point", borough: "Queens", cuisine: "American", address: { zipcode: "10025" }, grades: [{ score: 20 }, { score: 8 }] },
  { restaurant_id: "3008", name: "Green Garden", borough: "Manhattan", cuisine: "Vegetarian", address: { zipcode: "10032" }, grades: [{ score: 3 }, { score: 5 }] },
  { restaurant_id: "3009", name: "Tasty Corner", borough: "Bronx", cuisine: "Chinese", address: { zipcode: "10451" }, grades: [{ score: 7 }, { score: 14 }] },
  { restaurant_id: "3010", name: "Cafe Coffee", borough: "Brooklyn", cuisine: "Cafe", address: { zipcode: "10015" }, grades: [{ score: 2 }, { score: 4 }] }
]);


db.restaurants.find();


db.restaurants.find({}, { _id: 0, name: 1, borough: 1 }).sort({ name: -1 });

db.restaurants.find(
  { "grades.score": { $lte: 10 } },
  { _id: 0, restaurant_id: 1, name: 1, borough: 1, cuisine: 1 }
);


db.restaurants.aggregate([
  { $unwind: "$grades" },
  { $group: { _id: "$name", average_score: { $avg: "$grades.score" } } },
  { $sort: { _id: 1 } }
]);

db.restaurants.find(
  { "address.zipcode": /^10/ },
  { _id: 0, name: 1, address: 1 }
);
