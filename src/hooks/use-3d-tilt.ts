import { useRef, useState, useEffect } from 'react';

interface Use3DTiltOptions {
  maxRotation?: number; // Maximum rotation in degrees
  scale?: number; // Scale on hover
  speed?: number; // Transition speed
  perspective?: number; // CSS perspective value
  axis?: 'x' | 'y' | 'both'; // Which axis to rotate
  reverse?: boolean; // Reverse rotation direction
}

export function use3DTilt<T extends HTMLElement>(options: Use3DTiltOptions = {}) {
  const {
    maxRotation = 15,
    scale = 1.05,
    speed = 400,
    perspective = 1000,
    axis = 'both',
    reverse = false,
  } = options;

  const ref = useRef<T>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`,
    transition: `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`,
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let bounds: DOMRect;
    
    const handleMouseEnter = () => {
      bounds = element.getBoundingClientRect();
      setStyle((prev) => ({
        ...prev,
        transition: `transform ${speed / 2}ms ease-out`, // Faster entry
      }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!bounds) bounds = element.getBoundingClientRect();
      
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      
      const centerX = bounds.width / 2;
      const centerY = bounds.height / 2;
      
      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;
      
      // Calculate rotation
      // If mouse is on left (percentX < 0), we want to rotate Y to negative (tilt left side back) if not reversed
      // Actually standard CSS rotateY: positive moves right side back (looks like looking at left side)
      // Let's stick to standard "follow mouse" or "oppose mouse" logic.
      // Typically: mouse top-left -> element tilts top-left towards viewer (rotateX positive, rotateY negative)
      
      const direction = reverse ? -1 : 1;
      
      let rotateX = 0;
      let rotateY = 0;

      if (axis === 'both' || axis === 'x') {
        // Mouse Y affects Rotate X
        rotateX = percentY * maxRotation * -direction; 
      }
      
      if (axis === 'both' || axis === 'y') {
        // Mouse X affects Rotate Y
        rotateY = percentX * maxRotation * direction;
      }

      setStyle({
        transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale})`,
        transition: 'transform 100ms linear', // Smooth tracking
      });
    };

    const handleMouseLeave = () => {
      setStyle({
        transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`,
        transition: `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`, // Smooth exit
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [maxRotation, scale, speed, perspective, axis, reverse]);

  return { ref, style };
}
