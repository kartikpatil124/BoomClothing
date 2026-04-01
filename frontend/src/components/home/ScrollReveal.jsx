import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(imageRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full flex flex-col md:flex-row items-center py-24 md:py-32 px-4 md:px-16 overflow-hidden bg-brand-50">
      <div className="w-full md:w-1/2 flex items-center justify-center mb-16 md:mb-0" ref={textRef}>
        <div className="max-w-md">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6 uppercase text-brand-950">
            Crafted for <br/> Confidence
          </h2>
          <p className="text-lg text-brand-600 mb-8 font-light text-balance leading-relaxed">
            Every piece is meticulously designed to elevate your everyday look. 
            Experience unparalleled comfort combined with minimal, cutting-edge style.
          </p>
          <a href="/about" className="text-brand-950 font-medium uppercase border-b-2 border-brand-950 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors">
            Our Philosophy
          </a>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex justify-center" ref={imageRef}>
        <div className="relative overflow-hidden group w-full max-w-md">
          <img 
            src="https://images.unsplash.com/photo-1550614000-4b95d4ba512a?q=80&w=1200&auto=format&fit=crop" 
            alt="Premium crafted clothing" 
            className="w-full h-[500px] object-cover rounded-sm shadow-xl transition-transform duration-700 group-hover:scale-105" 
          />
        </div>
      </div>
    </section>
  );
};
export default ScrollReveal;
