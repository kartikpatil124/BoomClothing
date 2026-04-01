const Footer = () => {
  return (
    <footer className="bg-brand-950 text-white w-full py-16 px-4 md:px-16 pb-32 md:pb-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-brand-800 pb-12 mb-8">
        <div className="md:col-span-1">
          <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6">BOOM.</h2>
          <p className="text-brand-300 font-light text-sm max-w-xs">
            Premium fashion essentials crafted for minimalists. 
            Elevating everyday style with uncompromised quality.
          </p>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wide uppercase text-sm mb-6 text-brand-100">Shop</h4>
          <ul className="space-y-4 text-brand-400 text-sm font-light">
            <li><a href="/shop" className="hover:text-white transition-colors">All Products</a></li>
            <li><a href="/shop?category=men" className="hover:text-white transition-colors">Menswear</a></li>
            <li><a href="/shop?category=women" className="hover:text-white transition-colors">Womenswear</a></li>
            <li><a href="/shop?category=accessories" className="hover:text-white transition-colors">Accessories</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wide uppercase text-sm mb-6 text-brand-100">Support</h4>
          <ul className="space-y-4 text-brand-400 text-sm font-light">
            <li><a href="/faq" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="/shipping" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="/size-guide" className="hover:text-white transition-colors">Size Guide</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-medium tracking-wide uppercase text-sm mb-6 text-brand-100">Newsletter</h4>
          <p className="text-brand-400 font-light text-sm mb-4">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <div className="flex border-b border-brand-600 focus-within:border-white transition-colors">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-none outline-none text-white py-2 w-full text-sm placeholder:text-brand-600"
            />
            <button className="uppercase text-xs font-medium tracking-wider hover:text-brand-300 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center text-brand-500 text-xs font-light">
        <p>&copy; {new Date().getFullYear()} BOOM Clothing. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">TikTok</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
