import { useEffect, useRef, useContext } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartContext } from '../../context/CartContext';
import { products } from '../../data/products';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // Take trending items
  const trendingProducts = products.filter(p => Number(p.id) % 3 === 0).slice(0, 5);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const container = containerRef.current;
      const wrapper = wrapperRef.current;
      
      const scrollWidth = wrapper.scrollWidth - window.innerWidth;

      gsap.to(wrapper, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          start: 'top 10%',
          end: `+=${scrollWidth}`,
          anticipatePin: 1
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <section ref={containerRef} className="bg-white overflow-hidden py-16 w-full">
      <div className="px-4 md:px-16 mb-8">
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter">Trending 🔥</h2>
      </div>
      <div 
        ref={wrapperRef}
        className="flex gap-8 px-4 md:px-16 pb-12 w-max"
      >
        {trendingProducts.map((product) => (
          <div key={product.id} onClick={() => navigate(`/product/${product.id}`)} className="w-[80vw] md:w-[400px] flex-shrink-0 group cursor-pointer">
            <div className="relative overflow-hidden aspect-[3/4] rounded-sm bg-brand-100 mb-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={(e) => handleQuickAdd(e, product)} className="w-full bg-white text-brand-950 py-3 uppercase text-sm font-bold tracking-widest hover:bg-brand-950 hover:text-white transition-colors">
                  Quick Add
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center text-brand-950 font-sans">
              <h3 className="text-sm md:text-base font-bold uppercase tracking-wider truncate">{product.name}</h3>
              <p className="text-brand-600 font-light ml-4">${product.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HorizontalScroll;
