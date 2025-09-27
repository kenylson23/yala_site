import { useEffect, useRef, useCallback, useState } from 'react';

interface CursorConfig {
  enabled?: boolean;
  size?: number;
  trailLength?: number;
  colorTransitionSpeed?: number;
}

interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  currentColor: string;
  isVisible: boolean;
}

export function useCustomCursor(config: CursorConfig = {}) {
  const {
    enabled = true,
    size = 20,
    trailLength = 15,
    colorTransitionSpeed = 200
  } = config;

  const [cursorState, setCursorState] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
    currentColor: '#DC2626', // Default red
    isVisible: false
  });

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);
  const animationFrameRef = useRef<number>();
  const mousePosition = useRef({ x: 0, y: 0 });
  const targetPosition = useRef({ x: 0, y: 0 });

  // Color mapping based on elements
  const colorMap = {
    default: '#DC2626', // Primary red
    hover: '#EF4444', // Lighter red on hover
    button: '#214180', // Accent blue for buttons
    product: '#059669', // Green for products
    link: '#7C3AED', // Purple for links
    input: '#F59E0B', // Orange for inputs
    success: '#10B981', // Green for success
    error: '#EF4444', // Red for errors
    cola: '#B91C1C',
    laranja: '#EA580C', 
    lima: '#059669',
    coco: '#92400E',
    limao: '#EAB308'
  };

  // Create cursor and trail elements
  const createCursorElements = useCallback(() => {
    if (!enabled || typeof window === 'undefined') return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Create main cursor element
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, ${cursorState.currentColor}80 0%, ${cursorState.currentColor}40 50%, transparent 70%);
      border: 2px solid ${cursorState.currentColor};
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      mix-blend-mode: multiply;
      transition: all ${colorTransitionSpeed}ms ease;
      transform: translate(-50%, -50%) scale(1);
      backdrop-filter: blur(1px);
      box-shadow: 0 0 20px ${cursorState.currentColor}40;
    `;
    
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      const opacity = (trailLength - i) / trailLength * 0.6;
      const scale = (trailLength - i) / trailLength * 0.8;
      
      trail.style.cssText = `
        position: fixed;
        width: ${size * 0.6}px;
        height: ${size * 0.6}px;
        background: radial-gradient(circle, ${cursorState.currentColor}${Math.floor(opacity * 80)} 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: ${9999 - i};
        transform: translate(-50%, -50%) scale(${scale});
        transition: opacity 100ms ease;
      `;
      
      document.body.appendChild(trail);
      trailRef.current.push(trail);
    }
  }, [enabled, size, trailLength, colorTransitionSpeed, cursorState.currentColor]);

  // Update cursor position with smooth animation
  const updateCursorPosition = useCallback(() => {
    if (!cursorRef.current || !enabled) return;

    // Smooth interpolation
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    targetPosition.current.x = lerp(targetPosition.current.x, mousePosition.current.x, 0.15);
    targetPosition.current.y = lerp(targetPosition.current.y, mousePosition.current.y, 0.15);

    // Update main cursor
    cursorRef.current.style.left = `${targetPosition.current.x}px`;
    cursorRef.current.style.top = `${targetPosition.current.y}px`;

    // Update trail elements with delay
    trailRef.current.forEach((trail, index) => {
      const delay = (index + 1) * 0.02;
      const trailX = lerp(targetPosition.current.x, mousePosition.current.x, delay);
      const trailY = lerp(targetPosition.current.y, mousePosition.current.y, delay);
      
      trail.style.left = `${trailX}px`;
      trail.style.top = `${trailY}px`;
    });

    animationFrameRef.current = requestAnimationFrame(updateCursorPosition);
  }, [enabled]);

  // Update cursor color and style
  const updateCursorStyle = useCallback((color: string, scale: number = 1) => {
    if (!cursorRef.current || !enabled) return;

    const transition = `all ${colorTransitionSpeed}ms ease`;
    
    cursorRef.current.style.background = `radial-gradient(circle, ${color}80 0%, ${color}40 50%, transparent 70%)`;
    cursorRef.current.style.borderColor = color;
    cursorRef.current.style.boxShadow = `0 0 20px ${color}40`;
    cursorRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
    cursorRef.current.style.transition = transition;

    // Update trail colors
    trailRef.current.forEach((trail, index) => {
      const opacity = (trailLength - index) / trailLength * 0.6;
      trail.style.background = `radial-gradient(circle, ${color}${Math.floor(opacity * 80)} 0%, transparent 70%)`;
      trail.style.transition = transition;
    });

    setCursorState(prev => ({ ...prev, currentColor: color }));
  }, [enabled, colorTransitionSpeed, trailLength]);

  // Get color from element
  const getElementColor = useCallback((element: Element): string => {
    // Ensure element is valid
    if (!element || !(element instanceof Element)) {
      return colorMap.default;
    }

    // Check for data attributes first
    const dataColor = element.getAttribute('data-cursor-color');
    if (dataColor && colorMap[dataColor as keyof typeof colorMap]) {
      return colorMap[dataColor as keyof typeof colorMap];
    }

    // Check for product colors
    const productName = element.getAttribute('data-product-name')?.toLowerCase();
    if (productName && colorMap[productName as keyof typeof colorMap]) {
      return colorMap[productName as keyof typeof colorMap];
    }

    // Check element type and classes
    if (element.tagName === 'BUTTON' || element.closest('button')) {
      return colorMap.button;
    }
    if (element.tagName === 'A' || element.closest('a')) {
      return colorMap.link;
    }
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      return colorMap.input;
    }
    if (element.classList.contains('product-card')) {
      return colorMap.product;
    }
    if (element.classList.contains('success')) {
      return colorMap.success;
    }
    if (element.classList.contains('error')) {
      return colorMap.error;
    }

    return colorMap.default;
  }, []);

  // Handle mouse move
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!enabled) return;

    mousePosition.current = { x: e.clientX, y: e.clientY };

    setCursorState(prev => ({
      ...prev,
      x: e.clientX,
      y: e.clientY,
      isVisible: true
    }));

    // Check element under cursor
    const elementUnder = document.elementFromPoint(e.clientX, e.clientY);
    if (elementUnder && elementUnder instanceof Element) {
      const newColor = getElementColor(elementUnder);
      if (newColor !== cursorState.currentColor) {
        updateCursorStyle(newColor);
      }
    }
  }, [enabled, cursorState.currentColor, getElementColor, updateCursorStyle]);

  // Handle mouse enter (hover start)
  const handleMouseEnter = useCallback((e: MouseEvent) => {
    if (!enabled) return;

    setCursorState(prev => ({ ...prev, isHovering: true }));
    
    const element = e.target as Element;
    const color = getElementColor(element);
    updateCursorStyle(color, 1.3); // Scale up on hover
  }, [enabled, getElementColor, updateCursorStyle]);

  // Handle mouse leave (hover end)
  const handleMouseLeave = useCallback(() => {
    if (!enabled) return;

    setCursorState(prev => ({ ...prev, isHovering: false }));
    updateCursorStyle(colorMap.default, 1); // Back to normal
  }, [enabled, updateCursorStyle]);

  // Handle mouse down
  const handleMouseDown = useCallback(() => {
    if (!enabled) return;

    updateCursorStyle(cursorState.currentColor, 0.8); // Scale down on click
  }, [enabled, cursorState.currentColor, updateCursorStyle]);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    if (!enabled) return;

    const scale = cursorState.isHovering ? 1.3 : 1;
    updateCursorStyle(cursorState.currentColor, scale);
  }, [enabled, cursorState.isHovering, cursorState.currentColor, updateCursorStyle]);

  // Handle mouse leave window
  const handleMouseLeaveWindow = useCallback(() => {
    if (!enabled) return;

    setCursorState(prev => ({ ...prev, isVisible: false }));
    
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '0';
    }
    trailRef.current.forEach(trail => {
      trail.style.opacity = '0';
    });
  }, [enabled]);

  // Handle mouse enter window
  const handleMouseEnterWindow = useCallback(() => {
    if (!enabled) return;

    setCursorState(prev => ({ ...prev, isVisible: true }));
    
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '1';
    }
    trailRef.current.forEach(trail => {
      trail.style.opacity = '1';
    });
  }, [enabled]);

  // Setup event listeners and cursor elements
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    createCursorElements();

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Start animation loop
    updateCursorPosition();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      // Cleanup cursor elements
      if (cursorRef.current) {
        cursorRef.current.remove();
      }
      trailRef.current.forEach(trail => trail.remove());
      trailRef.current = [];

      // Restore default cursor
      document.body.style.cursor = 'auto';
    };
  }, [enabled, createCursorElements, handleMouseMove, handleMouseEnter, handleMouseLeave, 
      handleMouseDown, handleMouseUp, handleMouseLeaveWindow, handleMouseEnterWindow, updateCursorPosition]);

  // Public API
  const setCursorColor = useCallback((color: string) => {
    updateCursorStyle(color);
  }, [updateCursorStyle]);

  const resetCursor = useCallback(() => {
    updateCursorStyle(colorMap.default, 1);
  }, [updateCursorStyle]);

  return {
    cursorState,
    setCursorColor,
    resetCursor,
    colorMap
  };
}