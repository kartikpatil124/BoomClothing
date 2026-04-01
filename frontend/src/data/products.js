import productsData from './products.json';

// Adding mock colors/sizes for the generated dataset since JSON doesn't contain them
export const products = productsData.map(p => ({
  ...p,
  colors: ["black", "white", "olive", "stone"],
  sizes: ["S", "M", "L", "XL"],
  images: [p.image, p.image],
  tags: p.name.toLowerCase().split(' ')
}));

export const getProducts = () => products;
export const getProductById = (id) => products.find(p => p.id === id);
export const getProductsByCategory = (category) => products.filter(p => p.category === category || p.gender === category);
export const searchProducts = (query) => {
  const q = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(q) || 
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
};
