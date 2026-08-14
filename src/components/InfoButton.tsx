import { useState, useRef, useEffect } from "react";
import { Info, Instagram } from "lucide-react";

export function InfoButton() {
  const [isOpen, setIsOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end" ref={popupRef}>
      <div 
        className={`mb-3 w-[240px] origin-bottom-right transition-all duration-300 ease-out sm:w-[260px] ${
          isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-95 pointer-events-none"
        }`}
      >
        <div className="glass rounded-2xl p-5 shadow-soft border border-white/10 backdrop-blur-md">
          <h3 className="font-display text-[1.05rem] text-ivory mb-2">
            Want a customized playlist?
          </h3>
          <p className="text-[0.75rem] text-cream/80 leading-relaxed mb-4 italic">
            Want me to create a personalized playlist just for you? DM me on Instagram.
          </p>
          <a
            href="https://www.instagram.com/_.akxshu.8/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-fit bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 transition-colors text-[0.8rem] text-cream font-medium"
          >
            <Instagram size={14} />
            @_.akxshu.8
          </a>
        </div>
      </div>
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass icon-btn flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-cream hover:text-ivory hover:bg-white/10 transition-colors shadow-soft"
        aria-label="Info"
      >
        <Info size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
}
