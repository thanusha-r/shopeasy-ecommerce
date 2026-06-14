// =============================================
//  PRODUCTS DATA  (ES6 — const, arrow fn, objects)
// =============================================

const products = [
  // Electronics
  { id: 1,  name: "Wireless Bluetooth Earbuds",     category: "electronics", price: 1299, rating: 4.5, reviews: 128, emoji: "🎧", badge: "Bestseller" },
  { id: 2,  name: "USB-C Fast Charger 65W",          category: "electronics", price: 899,  rating: 4.3, reviews: 95,  emoji: "⚡", badge: null },
  { id: 3,  name: "Mechanical Keyboard",             category: "electronics", price: 2499, rating: 4.7, reviews: 67,  emoji: "⌨️", badge: "Top Rated" },
  { id: 4,  name: "Portable Power Bank 20000mAh",    category: "electronics", price: 1599, rating: 4.4, reviews: 210, emoji: "🔋", badge: null },
  { id: 5,  name: "Webcam Full HD 1080p",            category: "electronics", price: 1999, rating: 4.2, reviews: 43,  emoji: "📷", badge: "New" },
  { id: 6,  name: "LED Desk Lamp with USB Port",     category: "electronics", price: 799,  rating: 4.6, reviews: 156, emoji: "💡", badge: null },
  { id: 25, name: "Laptop 15.6\" Intel i5 16GB RAM", category: "electronics", price: 4999, rating: 4.6, reviews: 312, emoji: "💻", badge: "Hot Deal" },
  { id: 26, name: "Laptop Stand Adjustable",         category: "electronics", price: 999,  rating: 4.4, reviews: 88,  emoji: "🖥️", badge: null },
  { id: 27, name: "Laptop Sleeve Bag 15.6",        category: "electronics", price: 599,  rating: 4.3, reviews: 145, emoji: "🎒", badge: null },
  { id: 28, name: "Wireless Mouse",                  category: "electronics", price: 699,  rating: 4.5, reviews: 230, emoji: "🖱️", badge: "Bestseller" },
  { id: 29, name: "Laptop Cooling Pad",              category: "electronics", price: 1299, rating: 4.2, reviews: 76,  emoji: "❄️", badge: null },
  { id: 30, name: "Noise Cancelling Headphones",     category: "electronics", price: 2999, rating: 4.8, reviews: 189, emoji: "🎵", badge: "Top Rated" },
  { id:31,name:"Mobile", category:"electronics",price:30000, rating:4.5,  reviews:200, emoji:"📱",badge:null},
  {
  id: 32,
  name: "Smart Watch",
  category: "electronics",
  price: 2499,
  rating: 4.4,
  reviews: 180,
  emoji: "⌚",
  badge: "Trending"
},

{
  id: 33,
  name: "Bluetooth Speaker",
  category: "electronics",
  price: 1799,
  rating: 4.6,
  reviews: 220,
  emoji: "🔊",
  badge: "Popular"
},

{
  id: 34,
  name: "Gaming Mouse",
  category: "electronics",
  price: 1299,
  rating: 4.5,
  reviews: 140,
  emoji: "🖱️",
  badge: null
},

{
  id: 35,
  name: "Gaming Headset",
  category: "electronics",
  price: 2299,
  rating: 4.7,
  reviews: 190,
  emoji: "🎧",
  badge: "Top Rated"
},

{
  id: 36,
  name: "Tablet 10.1 Inch",
  category: "electronics",
  price: 14999,
  rating: 4.3,
  reviews: 95,
  emoji: "📱",
  badge: "New"
},

{
  id: 37,
  name: "Smart TV 43 Inch",
  category: "electronics",
  price: 29999,
  rating: 4.6,
  reviews: 310,
  emoji: "📺",
  badge: "Hot Deal"
},

{
  id: 38,
  name: "Printer All-in-One",
  category: "electronics",
  price: 5499,
  rating: 4.2,
  reviews: 85,
  emoji: "🖨️",
  badge: null
},

{
  id: 39,
  name: "WiFi Router",
  category: "electronics",
  price: 1999,
  rating: 4.5,
  reviews: 260,
  emoji: "📡",
  badge: "Bestseller"
},


  // Clothing
  { id: 7,  name: "Classic White Cotton T-Shirt", category: "clothing",    price: 399,  rating: 4.1, reviews: 312, emoji: "👕", badge: null },
  { id: 8,  name: "Slim Fit Denim Jeans",         category: "clothing",    price: 1299, rating: 4.4, reviews: 88,  emoji: "👖", badge: "Trending" },
  { id: 9,  name: "Hooded Zip-Up Sweatshirt",     category: "clothing",    price: 899,  rating: 4.3, reviews: 74,  emoji: "🧥", badge: null },
  { id: 10, name: "Running Sports Shoes",         category: "clothing",    price: 1799, rating: 4.6, reviews: 193, emoji: "👟", badge: "Bestseller" },
  { id: 11, name: "Floral Summer Dress",          category: "clothing",    price: 749,  rating: 4.2, reviews: 55,  emoji: "👗", badge: "New" },
  { id: 12, name: "Leather Wallet (Men)",         category: "clothing",    price: 599,  rating: 4.5, reviews: 102, emoji: "👜", badge: null },
  {
  id: 41,
  name: "Formal Office Shirt",
  category: "clothing",
  price: 899,
  rating: 4.4,
  reviews: 120,
  emoji: "👔",
  badge: null
},

{
  id: 42,
  name: "Casual Hoodie",
  category: "clothing",
  price: 1199,
  rating: 4.6,
  reviews: 85,
  emoji: "🧥",
  badge: "Trending"
},

{
  id: 43,
  name: "Cotton Cap",
  category: "clothing",
  price: 299,
  rating: 4.2,
  reviews: 65,
  emoji: "🧢",
  badge: null
},

{
  id: 44,
  name: "Sports Track Pants",
  category: "clothing",
  price: 799,
  rating: 4.5,
  reviews: 90,
  emoji: "👖",
  badge: null
},



  // Food
  { id: 13, name: "Organic Green Tea (50 bags)",  category: "food",        price: 299,  rating: 4.7, reviews: 445, emoji: "🍵", badge: "Organic" },
  { id: 14, name: "Mixed Dry Fruits 500g",        category: "food",        price: 599,  rating: 4.5, reviews: 221, emoji: "🥜", badge: "Healthy" },
  { id: 15, name: "Dark Chocolate Box 200g",      category: "food",        price: 349,  rating: 4.8, reviews: 389, emoji: "🍫", badge: "Bestseller" },
  { id: 16, name: "Cold Pressed Coconut Oil 1L",  category: "food",        price: 449,  rating: 4.4, reviews: 134, emoji: "🥥", badge: "Organic" },
  { id: 17, name: "Instant Oats 1kg",             category: "food",        price: 199,  rating: 4.3, reviews: 267, emoji: "🌾", badge: null },
  { id: 18, name: "Honey – Raw & Unfiltered 500g",category: "food",        price: 499,  rating: 4.6, reviews: 178, emoji: "🍯", badge: "Natural" },
  {
  id: 46,
  name: "Potato Chips Family Pack",
  category: "food",
  price: 99,
  rating: 4.4,
  reviews: 320,
  emoji: "🍟",
  badge: "Popular"
},

{
  id: 47,
  name: "Coffee Powder 500g",
  category: "food",
  price: 349,
  rating: 4.6,
  reviews: 180,
  emoji: "☕",
  badge: null
},

{
  id: 48,
  name: "Premium Basmati Rice 5kg",
  category: "food",
  price: 699,
  rating: 4.7,
  reviews: 260,
  emoji: "🍚",
  badge: "Bestseller"
},

{
  id: 49,
  name: "Fresh Apples 1kg",
  category: "food",
  price: 199,
  rating: 4.5,
  reviews: 140,
  emoji: "🍎",
  badge: "Fresh"
},

{
  id: 50,
  name: "Milk 1L",
  category: "food",
  price: 65,
  rating: 4.8,
  reviews: 420,
  emoji: "🥛",
  badge: null
},

{
  id: 51,
  name: "Whole Wheat Bread",
  category: "food",
  price: 45,
  rating: 4.3,
  reviews: 150,
  emoji: "🍞",
  badge: null
},
{
  id: 52,
  name: "Butter Cookies 500g",
  category: "food",
  price: 149,
  rating: 4.5,
  reviews: 210,
  emoji: "🍪",
  badge: "Bestseller"
},

{
  id: 53,
  name: "Pure Cow Ghee 1L",
  category: "food",
  price: 699,
  rating: 4.8,
  reviews: 185,
  emoji: "🧈",
  badge: "Premium"
},

{
  id: 54,
  name: "Instant Noodles Pack",
  category: "food",
  price: 99,
  rating: 4.6,
  reviews: 340,
  emoji: "🍜",
  badge: "Popular"
},
{
  id: 57,
  name: "Mozzarella Cheese 500g",
  category: "food",
  price: 399,
  rating: 4.7,
  reviews: 98,
  emoji: "🧀",
  badge: "Premium"
},
{
  id: 58,
  name: "LED Table Lamp",
  category: "home",
  price: 899,
  rating: 4.6,
  reviews: 145,
  emoji: "💡",
  badge: "Popular"
},

{
  id: 59,
  name: "Wall Clock",
  category: "home",
  price: 599,
  rating: 4.4,
  reviews: 120,
  emoji: "🕒",
  badge: null
},

{
  id: 60,
  name: "Bed Pillow Set",
  category: "home",
  price: 1299,
  rating: 4.7,
  reviews: 190,
  emoji: "🛏️",
  badge: "Bestseller"
},

  // Home
  { id: 19, name: "Scented Soy Candle Set",       category: "home",        price: 699,  rating: 4.5, reviews: 87,  emoji: "🕯️", badge: null },
  { id: 20, name: "Bamboo Cutting Board",         category: "home",        price: 499,  rating: 4.3, reviews: 63,  emoji: "🪵", badge: "Eco" },
  { id: 21, name: "Non-stick Frying Pan 28cm",    category: "home",        price: 1299, rating: 4.6, reviews: 142, emoji: "🍳", badge: "Bestseller" },
  { id: 22, name: "Vacuum Storage Bags (6 pack)", category: "home",        price: 599,  rating: 4.2, reviews: 49,  emoji: "🛍️", badge: null },
  { id: 23, name: "Indoor Plant Pot Set (3pcs)",  category: "home",        price: 799,  rating: 4.7, reviews: 96,  emoji: "🪴", badge: "New" },
  { id: 24, name: "Microfibre Cleaning Cloths",   category: "home",        price: 249,  rating: 4.4, reviews: 211, emoji: "🧹", badge: null },
  {
  id: 62,
  name: "Kitchen Knife Set (3 pcs)",
  category: "home",
  price: 129,
  rating: 4.6,
  reviews: 140,
  emoji: "🔪",
  badge: "Bestseller"
},
{
  id: 61,
  name: "Ceiling Fan 1200mm",
  category: "home",
  price: 2499,
  rating: 4.5,
  reviews: 165,
  emoji: "🪭",
  badge: "Popular"
},
{
  id: 63,
  name: "Water Bottle 1L",
  category: "home",
  price: 299,
  rating: 4.4,
  reviews: 150,
  emoji: "🧴",
  badge: null
}

];

// ES6 — Render star ratings using array + map
const renderStars = (rating) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return [
    ...Array(full).fill('<i class="fas fa-star"></i>'),
    ...Array(half).fill('<i class="fas fa-star-half-alt"></i>'),
    ...Array(empty).fill('<i class="far fa-star"></i>'),
  ].join("");
};
