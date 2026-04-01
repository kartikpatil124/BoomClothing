const fs = require('fs');
const path = require('path');

const categories = ['t-shirts', 'outerwear', 'pants', 'dresses', 'accessories', 'hoodies', 'shirts'];
const genders = ['men', 'women', 'kids'];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const adjectives = ["Premium", "Essential", "Minimal", "Classic", "Tailored", "Streetwear", "Oversized", "Vintage", "Heavyweight", "Lightweight"];
const nouns = ["Tee", "Jacket", "Trousers", "Dress", "Hoodie", "Blouse", "Cargo Pants", "Sunglasses", "Crossbody", "Sneakers"];
const colors = ["black", "white", "olive", "stone", "beige", "navy", "grey", "charcoal"];
const imgBank = [
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551028719-0c1ead23f4b6?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556821840-f53cb5c4161b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
];

const products = [];

for(let i = 1; i <= 100; i++) {
  const gender = genders[getRandomInt(0, 2)];
  const category = categories[getRandomInt(0, categories.length - 1)];
  const adj = adjectives[getRandomInt(0, adjectives.length - 1)];
  const noun = nouns[getRandomInt(0, nouns.length - 1)];
  const price = getRandomInt(20, 250);
  
  const productColors = [colors[getRandomInt(0, 3)], colors[getRandomInt(4, 7)]];
  // Remove duplicates
  const uniqueColors = [...new Set(productColors)];

  products.push({
    id: i,
    title: `${adj} ${noun}`,
    name: `${adj} ${noun}`, // Backwards compatibility for the earlier store
    price: price,
    image: imgBank[getRandomInt(0, imgBank.length - 1)],
    images: [imgBank[getRandomInt(0, imgBank.length - 1)], imgBank[getRandomInt(0, imgBank.length - 1)]],
    category: category,
    gender: gender,
    rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
    reviews: getRandomInt(5, 500),
    stock: getRandomInt(0, 50), // Include chance of out of stock
    description: `A stunning ${adj.toLowerCase()} ${noun.toLowerCase()} designed strictly for ${gender}. Crafted from high-quality materials to provide the perfect fit and comfort for any occasion.`,
    sizes: gender === 'kids' ? ['4Y', '6Y', '8Y', '10Y'] : ['S', 'M', 'L', 'XL'],
    colors: uniqueColors,
    features: ["Premium quality", "Machine washable", "True to size"],
    tags: [adj.toLowerCase(), noun.toLowerCase(), gender],
    isNew: Math.random() > 0.8
  });
}

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'products.json'), JSON.stringify(products, null, 2));

console.log("products.json generated successfully with 100 items!");
