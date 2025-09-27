import { useEffect, useState, useRef } from 'react';

export type SectionName = 'home' | 'produtos' | 'sobre' | 'contato';

interface SectionObserverOptions {
  rootMargin?: string;
  threshold?: number | number[];
  enabled?: boolean;
}

export function useSectionObserver(
  sectionIds: string[],
  options: SectionObserverOptions = {}
) {
  const {
    rootMargin = '-20% 0px -70% 0px',
    threshold = [0, 0.25, 0.5, 0.75, 1],
    enabled = true
  } = options;

  const [currentSection, setCurrentSection] = useState<string>('home');
  const [sectionProgress, setSectionProgress] = useState<Record<string, number>>({});
  const observerRef = useRef<IntersectionObserver>();
  const sectionsRef = useRef<Map<string, Element>>(new Map());

  useEffect(() => {
    if (!enabled) return;

    // Find all section elements
    const sections = sectionIds.map(id => {
      const element = document.getElementById(id);
      if (element) {
        sectionsRef.current.set(id, element);
        return { id, element };
      }
      return null;
    }).filter(Boolean) as { id: string; element: Element }[];

    if (sections.length === 0) return;

    // Create intersection observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        // Update progress for each section
        const newProgress: Record<string, number> = {};
        entries.forEach(entry => {
          const sectionId = entry.target.id;
          newProgress[sectionId] = entry.intersectionRatio;
        });
        setSectionProgress(prev => ({ ...prev, ...newProgress }));

        // Set current section to the most visible one
        if (visibleSections.length > 0) {
          const mostVisible = visibleSections[0];
          const newCurrentSection = mostVisible.target.id;
          
          setCurrentSection(prev => {
            if (prev !== newCurrentSection) {
              console.log(`Section changed: ${prev} -> ${newCurrentSection}`);
              return newCurrentSection;
            }
            return prev;
          });
        }
      },
      {
        rootMargin,
        threshold
      }
    );

    // Observe all sections
    sections.forEach(({ element }) => {
      observerRef.current?.observe(element);
    });

    return () => {
      observerRef.current?.disconnect();
    };
  }, [sectionIds, rootMargin, threshold, enabled]);

  // Get progress for a specific section
  const getSectionProgress = (sectionId: string): number => {
    return sectionProgress[sectionId] || 0;
  };

  // Check if a section is visible
  const isSectionVisible = (sectionId: string): boolean => {
    return (sectionProgress[sectionId] || 0) > 0;
  };

  return {
    currentSection: currentSection as SectionName,
    sectionProgress,
    getSectionProgress,
    isSectionVisible
  };
}