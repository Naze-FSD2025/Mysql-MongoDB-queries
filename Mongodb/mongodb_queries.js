// 1. Find all products
db.products.find()

// 2. Price between 400 and 800
db.products.find({ product_price: { $gte: 400, $lte: 800 } })

// 3. Not between 400 and 600
db.products.find({
  $or: [
    { product_price: { $lt: 400 } },
    { product_price: { $gt: 600 } }
  ]
})

// 4. Greater than 500 (limit 4)
db.products.find({ product_price: { $gt: 500 } }).limit(4)

// 5. Name and material
db.products.find({}, { product_name: 1, product_material: 1, _id: 0 })

// 6. Product id = 10
db.products.find({
  id: "10"
})

// 7. Only the product name and product material
db.products.find(
  {},
  { product_name: 1, product_material: 1, _id: 0 }
)

// 8. Products with material = "Soft"
db.products.find({
  product_material: "Soft"
})

// 9. Color = indigo AND price = 492
db.products.find({
  product_color: "indigo",
  product_price: 492
})

// 10. Delete products with SAME price (duplicates)
db.products.aggregate([
  {
    $group: {
      _id: "$product_price",
      count: { $sum: 1 }
    }
  },
  {
    $match: { count: { $gt: 1 } }
  }
])

db.products.aggregate([
  {
    $group: {
      _id: "$product_price",
      ids: { $push: "$_id" },
      count: { $sum: 1 }
    }
  },
  {
    $match: { count: { $gt: 1 } }
  }
]).forEach(doc => {
  doc.ids.shift(); // keep one
  db.products.deleteMany({ _id: { $in: doc.ids } });
});