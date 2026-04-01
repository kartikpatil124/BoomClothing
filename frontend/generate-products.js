import fs from 'fs';

const genders = ['men', 'women', 'kids'];
const categories = ['t-shirts', 'pants', 'outerwear', 'accessories', 'dresses', 'shoes', 'hoodies', 'shirts'];

const adjectives = ['Premium', 'Essential', 'Minimal', 'Classic', 'Oversized', 'Tailored', 'Vintage', 'Modern', 'Heavyweight', 'Lightweight'];
const nouns = ['Tee', 'Jacket', 'Trousers', 'Sneakers', 'Hoodie', 'Blouse', 'Shorts', 'Bag', 'Knit', 'Denim'];

const images = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
  "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
  "https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?w=800&q=80",
  "https://images.unsplash.com/photo-1618331835717-801e976710b2?w=800&q=80",
  "https://images.unsplash.com/photo-1579026288403-49fb21915995?w=800&q=80",
  "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
  "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80"
];

const descriptions = [
  "A wardrobe staple designed for ultimate comfort and durability.",
  "Crafted with precision from high-quality materials for a modern look.",
  "Elevate your daily rotation with this premium, versatile piece.",
  "Soft, breathable, and perfectly fitted for any occasion.",
  "Timeless design meets contemporary sizing. A must-have."
];

const generateProducts = () => {
  const products = [];
  for (let i = 1; i <= 100; i++) {
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    
    const prefix = gender === 'kids' ? 'Kids ' : '';
    
    products.push({
      id: i.toString(),
      name: `${prefix}${adjective} ${noun}`,
      price: Math.floor(Math.random() * 150) + 20 + 0.99,
      image: images[Math.floor(Math.random() * images.length)],
      category: category,
      gender: gender,
      description: descriptions[Math.floor(Math.random() * descriptions.length)] + " Built to last from top-tier textiles."
    });
  }
  return products;
};

fs.writeFileSync('./src/data/products.json', JSON.stringify(generateProducts(), null, 2));
console.log('Successfully generated 100 products to src/data/products.json');
