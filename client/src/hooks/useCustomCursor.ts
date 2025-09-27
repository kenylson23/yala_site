import { useEffect, useRef, useCallback } from 'react';

interface CursorConfig {
  enabled?: boolean;
  size?: number;
  trailLength?: number;
  colorTransitionSpeed?: number;
}

export function useCustomCursor(config: CursorConfig = {}) {
  const {
    enabled = true,
    size = 20,
    trailLength = 15,
    colorTransitionSpeed = 200
  } = config;

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement[]>([]);
  const animationFrameRef = useRef<number>();
  const isInitialized = useRef(false);
  
  // Use refs instead of state to avoid re-renders
  const cursorState = useRef({
    x: 0,
    y: 0,
    isHovering: false,
    currentColor: '#DC2626',
    isVisible: false
  });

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

  // Update cursor style directly in DOM
  const updateCursorStyle = useCallback((color: string, isHovering: boolean = false) => {
    if (!cursorRef.current || !enabled) return;

    const scale = isHovering ? 1.5 : 1;
    const opacity = cursorState.current.isVisible ? 1 : 0;
    
    cursorRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
    cursorRef.current.style.opacity = opacity.toString();
    cursorRef.current.style.background = `radial-gradient(circle, ${color}80 0%, ${color}40 50%, transparent 70%)`;
    cursorRef.current.style.borderColor = color;
    cursorRef.current.style.transition = `transform ${colorTransitionSpeed}ms ease, background ${colorTransitionSpeed}ms ease, border-color ${colorTransitionSpeed}ms ease`;
    
    cursorState.current.currentColor = color;
    cursorState.current.isHovering = isHovering;
  }, [enabled, colorTransitionSpeed]);

  // Get color from element
  const getElementColor = useCallback((element: Element): string => {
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

  // Update cursor position directly in DOM
  const updateCursorPosition = useCallback((x: number, y: number) => {
    if (!cursorRef.current) return;

    cursorState.current.x = x;
    cursorState.current.y = y;
    
    cursorRef.current.style.left = `${x}px`;
    cursorRef.current.style.top = `${y}px`;

    // Update trail positions
    trailRef.current.forEach((trailElement, index) => {
      if (trailElement) {
        const delay = index * 20;
        const trailOpacity = (trailLength - index) / trailLength * 0.3;
        const trailSize = size * (0.3 + (trailLength - index) / trailLength * 0.4);
        
        setTimeout(() => {
          trailElement.style.left = `${x}px`;
          trailElement.style.top = `${y}px`;
          trailElement.style.opacity = trailOpacity.toString();
          trailElement.style.width = `${trailSize}px`;
          trailElement.style.height = `${trailSize}px`;
        }, delay);
      }
    });
  }, [size, trailLength]);

  // Create cursor and trail elements
  const createCursorElements = useCallback(() => {
    if (!enabled || typeof window === 'undefined' || isInitialized.current) return;

    isInitialized.current = true;

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Create main cursor element
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, ${cursorState.current.currentColor}80 0%, ${cursorState.current.currentColor}40 50%, transparent 70%);
      border: 2px solid ${cursorState.current.currentColor};
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      transform: translate(-50%, -50%);
      opacity: 0;
      transition: transform ${colorTransitionSpeed}ms ease, background ${colorTransitionSpeed}ms ease, border-color ${colorTransitionSpeed}ms ease;
      mix-blend-mode: difference;
    `;
    
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    // Create trail elements
    for (let i = 0; i < trailLength; i++) {
      const trailElement = document.createElement('div');
      trailElement.className = 'cursor-trail';
      trailElement.style.cssText = `
        position: fixed;
        width: ${size * 0.3}px;
        height: ${size * 0.3}px;
        background: ${cursorState.current.currentColor}40;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        opacity: 0;
        transition: opacity 100ms ease;
      `;
      document.body.appendChild(trailElement);
      trailRef.current.push(trailElement);
    }
  }, [enabled, size, trailLength, colorTransitionSpeed]);

  // Handle mouse move
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!enabled) return;
    
    updateCursorPosition(e.clientX, e.clientY);
    
    if (!cursorState.current.isVisible) {
      cursorState.current.isVisible = true;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    }

    // Check element under cursor for color change
    const elementUnder = document.elementFromPoint(e.clientX, e.clientY);
    if (elementUnder && elementUnder instanceof Element) {
      const newColor = getElementColor(elementUnder);
      if (newColor !== cursorState.current.currentColor) {
        updateCursorStyle(newColor, cursorState.current.isHovering);
      }
    }
  }, [enabled, getElementColor, updateCursorStyle, updateCursorPosition]);

  // Handle element hover with pointer events for better detection
  const handlePointerOver = useCallback((e: PointerEvent) => {
    if (!enabled) return;
    
    const target = e.target as Element;
    if (target && target instanceof Element) {
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.closest('button') || 
                           target.tagName === 'A' || 
                           target.closest('a') ||
                           target.tagName === 'INPUT' ||
                           target.tagName === 'TEXTAREA' ||
                           target.classList.contains('product-card');

      if (isInteractive) {
        const color = getElementColor(target);
        updateCursorStyle(color, true);
      }
    }
  }, [enabled, getElementColor, updateCursorStyle]);

  const handlePointerOut = useCallback((e: PointerEvent) => {
    if (!enabled) return;
    
    const target = e.target as Element;
    if (target && target instanceof Element) {
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.closest('button') || 
                           target.tagName === 'A' || 
                           target.closest('a') ||
                           target.tagName === 'INPUT' ||
                           target.tagName === 'TEXTAREA' ||
                           target.classList.contains('product-card');

      if (isInteractive) {
        const color = getElementColor(target);
        updateCursorStyle(color, false);
      }
    }
  }, [enabled, getElementColor, updateCursorStyle]);

  // Handle mouse leave
  const handleMouseLeave = useCallback(() => {
    if (!enabled) return;
    
    cursorState.current.isVisible = false;
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '0';
    }
    
    // Hide trail elements
    trailRef.current.forEach(trailElement => {
      if (trailElement) {
        trailElement.style.opacity = '0';
      }
    });
  }, [enabled]);

  // Handle mouse enter
  const handleMouseEnter = useCallback(() => {
    if (!enabled) return;
    
    cursorState.current.isVisible = true;
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '1';
    }
  }, [enabled]);

  // Cleanup function
  const cleanup = useCallback(() => {
    // Remove event listeners
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('pointerover', handlePointerOver, true);
    document.removeEventListener('pointerout', handlePointerOut, true);
    document.removeEventListener('mouseenter', handleMouseEnter);
    document.removeEventListener('mouseleave', handleMouseLeave);

    // Remove cursor elements
    if (cursorRef.current) {
      document.body.removeChild(cursorRef.current);
      cursorRef.current = null;
    }

    // Remove trail elements
    trailRef.current.forEach(trailElement => {
      if (trailElement && document.body.contains(trailElement)) {
        document.body.removeChild(trailElement);
      }
    });
    trailRef.current = [];

    // Restore default cursor
    document.body.style.cursor = '';
    
    // Cancel animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    isInitialized.current = false;
  }, [handleMouseMove, handlePointerOver, handlePointerOut, handleMouseEnter, handleMouseLeave]);

  // Initialize cursor
  useEffect(() => {
    if (!enabled) return;

    createCursorElements();

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { capture: true, passive: true });
    document.addEventListener('pointerout', handlePointerOut, { capture: true, passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return cleanup;
  }, [enabled, createCursorElements, handleMouseMove, handlePointerOver, handlePointerOut, handleMouseEnter, handleMouseLeave, cleanup]);

  return {
    enabled,
    cleanup,
    // Expose current state for debugging (read-only)
    getCurrentState: () => ({ ...cursorState.current })
  };
}