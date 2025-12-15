import { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles, ScanLine, Droplets, ArrowRight } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

// Senior Dev Tip: Extract static data outside component to prevent re-creation on render
const GALLERY_DATA = [
  {
    id: 0,
    icon: <Sparkles className="w-5 h-5" />,
    title: 'Premium Interior',
    subtitle: 'Upholstery & Leather',
    description: 'Complete restoration of interior surfaces. We remove deep stains, condition leather, and restore that "new car" smell.',
    before: 'https://images.pexels.com/photos/6873050/pexels-photo-6873050.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/6591966/pexels-photo-6591966.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 1,
    icon: <Droplets className="w-5 h-5" />,
    title: 'Paint Correction',
    subtitle: 'Exterior Detailing',
    description: 'Multi-stage paint correction to remove swirls and scratches, followed by a ceramic coating for lasting gloss.',
    before: 'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3354647/pexels-photo-3354647.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    icon: <ScanLine className="w-5 h-5" />,
    title: 'Wheel Restoration',
    subtitle: 'Tires & Rims',
    description: 'Deep iron decontamination of brake dust, rim polishing, and high-gloss tire dressing application.',
    before: 'https://images.pexels.com/photos/3806249/pexels-photo-3806249.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=800',
  }
];

export default function BeforeAfterRevamped() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset slider position when changing categories for a fresh interaction
  const handleTabChange = (index: number) => {
    setActiveIndex(index);
    setSliderPosition(50);
  };

  const calculatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  // Unified Mouse/Touch Handlers
  const handleStart = (clientX: number) => {
    setIsDragging(true);
    calculatePosition(clientX);
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      calculatePosition(clientX);
    };

    const handleEnd = () => setIsDragging(false);

    if (isDragging) {
      document.addEventListener('mousemove', handleMove);
      document.addEventListener('touchmove', handleMove);
      document.addEventListener('mouseup', handleEnd);
      document.addEventListener('touchend', handleEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('touchmove', handleMove);
      document.removeEventListener('mouseup', handleEnd);
      document.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, calculatePosition]);

  const currentItem = GALLERY_DATA[activeIndex];

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#e04a4a]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-[#e04a4a] text-xs font-bold tracking-widest uppercase mb-4">
              Real Results
            </span>
            <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e04a4a] to-red-400">Difference</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Don't just take our word for it. Slide to reveal the precision engineering behind our detailing process.
            </p>
          </AnimatedSection>
        </div>

        {/* The "Console" Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Interactive Menu */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            {GALLERY_DATA.map((item, index) => (
              <AnimatedSection key={item.id} animation="fade-right" delay={index * 100}>
                <button
                  onClick={() => handleTabChange(index)}
                  className={`w-full group text-left p-6 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                    activeIndex === index
                      ? 'bg-white/10 border-[#e04a4a] shadow-[0_0_30px_rgba(224,74,74,0.15)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/[0.07] hover:border-white/10'
                  }`}
                >
                  {/* Active Indicator Bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-[#e04a4a] transition-transform duration-300 ${
                    activeIndex === index ? 'scale-y-100' : 'scale-y-0'
                  }`} />

                  <div className="flex items-start justify-between mb-2">
                    <div className={`p-2 rounded-lg transition-colors ${
                      activeIndex === index ? 'bg-[#e04a4a] text-white' : 'bg-white/10 text-gray-400 group-hover:text-white'
                    }`}>
                      {item.icon}
                    </div>
                    {activeIndex === index && (
                      <ArrowRight className="w-5 h-5 text-[#e04a4a] animate-pulse" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className={`font-bold text-lg mb-1 transition-colors ${
                      activeIndex === index ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-3">
                      {item.subtitle}
                    </p>
                    {/* Collapsible description for active state */}
                    <div className={`grid transition-all duration-300 ease-in-out ${
                        activeIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}>
                        <div className="overflow-hidden">
                            <p className="text-gray-400 text-sm leading-relaxed pt-2 border-t border-white/10">
                                {item.description}
                            </p>
                        </div>
                    </div>
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>

          {/* Right Column: The Slider */}
          <div className="lg:col-span-8">
            <AnimatedSection animation="fade-left" delay={200}>
              <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl h-[400px] sm:h-[500px] lg:h-[600px]">
                
                {/* Interaction Area */}
                <div
                  ref={containerRef}
                  className="absolute inset-0 cursor-ew-resize select-none z-20"
                  onMouseDown={(e) => handleStart(e.clientX)}
                  onTouchStart={(e) => handleStart(e.touches[0].clientX)}
                >
                  
                  {/* Before Image (Base) */}
                  <img
                    src={currentItem.before}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-xs font-bold text-white tracking-widest pointer-events-none">
                    BEFORE
                  </div>

                  {/* After Image (Clipped) */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <img
                      src={currentItem.after}
                      alt="After"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#e04a4a]/90 backdrop-blur-md px-3 py-1 rounded text-xs font-bold text-white tracking-widest">
                      AFTER
                    </div>
                  </div>

                  {/* The Slider Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white z-30 pointer-events-none shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/50 shadow-xl flex items-center justify-center relative">
                        {/* Pulse Effect */}
                        <div className="absolute inset-0 rounded-full bg-white/30 animate-ping opacity-20"></div>
                        
                        {/* Center Grip */}
                        <div className="w-8 h-8 bg-[#e04a4a] rounded-full flex items-center justify-center shadow-inner">
                           <div className="flex gap-1">
                              <div className="w-0.5 h-3 bg-white/80 rounded-full" />
                              <div className="w-0.5 h-3 bg-white/80 rounded-full" />
                           </div>
                        </div>
                        
                        {/* Arrows */}
                        <div className="absolute -left-6 text-white/50 group-hover:text-white transition-colors">
                            <ArrowRight className="w-4 h-4 rotate-180" />
                        </div>
                        <div className="absolute -right-6 text-white/50 group-hover:text-white transition-colors">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Loading/Transition overlay (Optional polish) */}
                <div className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-500 opacity-0" />
                
              </div>
            </AnimatedSection>
            
            {/* Mobile-only Hint */}
            <div className="mt-4 flex justify-center lg:hidden">
                <p className="text-xs text-gray-500 uppercase tracking-widest animate-pulse">
                    Drag slider to compare
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}