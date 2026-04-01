import { useEffect, useRef, useContext } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { products } from '../../data/products';
import toast from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

const ProductGrid = () => {
  const gridRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  // Take first 8 products for best sellers
  const displayProducts = products.slice(0, 8);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.product-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
    toast.success('Product added to cart');
  };

  return (
    <section className="py-24 px-4 md:px-16 bg-white w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-2 text-brand-950">Best Sellers</h2>
          <p className="text-brand-600 font-light text-lg">Curated essentials for your wardrobe.</p>
        </div>
        <button onClick={() => navigate('/shop')} className="text-sm font-medium uppercase tracking-wider border-b-2 border-brand-950 pb-1 mt-6 md:mt-0 hover:text-brand-600 hover:border-brand-600 transition-colors text-brand-950">
          View All Products
        </button>
      </div>

      <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {displayProducts.map((p) => (
          <div 
            key={p.id} 
            onClick={() => navigate(`/product/${p.id}`)}
            className="product-card group cursor-pointer flex flex-col"
          >
            <div className="relative overflow-hidden aspect-[3/4] mb-4 rounded-sm bg-brand-50">
              <img 
                src={p.image} 
                alt={p.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={(e) => handleQuickAdd(e, p)}
                  className="bg-white p-2 rounded-full shadow-lg hover:bg-brand-950 hover:text-white transition-colors text-brand-950"
                  aria-label="Quick Add"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h3 className="text-sm md:text-base font-bold uppercase tracking-wider text-brand-950 truncate">{p.name}</h3>
            <p className="text-sm md:text-base text-brand-600 font-light mt-1">${p.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
