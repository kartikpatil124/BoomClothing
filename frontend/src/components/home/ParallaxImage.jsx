import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ParallaxImage = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Parallax image
      gsap.to(imageRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // Text fade in
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, 
          y: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 50%',
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden flex items-center justify-center">
      <div 
        ref={imageRef} 
        className="absolute top-[-20%] left-0 w-full h-[140%] bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop")' }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div ref={textRef} className="relative z-10 text-center px-4">
        <h2 className="text-4xl md:text-6xl text-white font-bold tracking-tighter uppercase mb-4">
          Uncompromised Quality
        </h2>
        <p className="text-gray-200 text-lg md:text-xl font-light">
          Ethically sourced. Expertly tailored.
        </p>
      </div>
    </section>
  );
};

export default ParallaxImage;
