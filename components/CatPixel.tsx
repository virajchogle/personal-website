'use client';

import { motion } from 'framer-motion';

const appleEase = [0.16, 1, 0.3, 1];

// Cute pixel art cat component - improved design
const CatPixel = ({ className = '', delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotate: -10 }}
    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
    viewport={{ once: true }}
    animate={{ y: [0, -5, 0] }}
    transition={{ 
      opacity: { duration: 0.6, ease: appleEase, delay },
      scale: { duration: 0.6, ease: appleEase, delay },
      rotate: { duration: 0.6, ease: appleEase, delay },
      y: { repeat: Infinity, duration: 3, ease: 'easeInOut' }
    }}
    className={className}
  >
    <div 
      className="relative" 
      style={{ 
        width: '40px', 
        height: '40px',
        imageRendering: 'pixelated'
      }}
    >
      {/* Pixel grid cat - 10x10 grid, each pixel is 4px */}
      {/* Row 1 - Top of ears */}
      <div className="absolute" style={{ top: '0px', left: '4px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '0px', left: '32px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 2 - Ears */}
      <div className="absolute" style={{ top: '4px', left: '0px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '4px', left: '4px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '4px', left: '8px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '4px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '4px', left: '32px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '4px', left: '36px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 3 - Top of head */}
      <div className="absolute" style={{ top: '8px', left: '4px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '8px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '12px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '16px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '20px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '24px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '28px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '8px', left: '32px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 4 - Eyes area */}
      <div className="absolute" style={{ top: '12px', left: '4px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '8px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '12px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '16px', width: '4px', height: '4px', backgroundColor: '#1e1e2e', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '20px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '24px', width: '4px', height: '4px', backgroundColor: '#1e1e2e', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '32px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '12px', left: '36px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 5 - Nose and cheeks */}
      <div className="absolute" style={{ top: '16px', left: '4px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '8px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '12px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '16px', width: '4px', height: '4px', backgroundColor: '#fab387', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '20px', width: '4px', height: '4px', backgroundColor: '#fab387', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '24px', width: '4px', height: '4px', backgroundColor: '#fab387', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '32px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '16px', left: '36px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 6 - Mouth and whiskers */}
      <div className="absolute" style={{ top: '20px', left: '0px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '4px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '8px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '12px', width: '4px', height: '4px', backgroundColor: '#1e1e2e', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '16px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '20px', width: '4px', height: '4px', backgroundColor: '#1e1e2e', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '24px', width: '4px', height: '4px', backgroundColor: '#1e1e2e', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '32px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '36px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '20px', left: '40px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 7 - Chin */}
      <div className="absolute" style={{ top: '24px', left: '8px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '12px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '16px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '20px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '24px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '28px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '24px', left: '32px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 8 - Body start */}
      <div className="absolute" style={{ top: '28px', left: '12px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '28px', left: '16px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '28px', left: '20px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '28px', left: '24px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '28px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 9 - Body */}
      <div className="absolute" style={{ top: '32px', left: '12px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '32px', left: '16px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '32px', left: '20px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '32px', left: '24px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '32px', left: '28px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      
      {/* Row 10 - Body bottom */}
      <div className="absolute" style={{ top: '36px', left: '16px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '36px', left: '20px', width: '4px', height: '4px', backgroundColor: '#cba6f7', imageRendering: 'pixelated' }} />
      <div className="absolute" style={{ top: '36px', left: '24px', width: '4px', height: '4px', backgroundColor: '#f5c2e7', imageRendering: 'pixelated' }} />
    </div>
  </motion.div>
);

export default CatPixel;
