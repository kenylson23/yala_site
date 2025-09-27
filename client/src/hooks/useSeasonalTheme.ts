import { useState, useEffect, useCallback } from 'react';

export type Season = 'summer' | 'autumn' | 'winter' | 'spring';

interface SeasonalColors {
  primary: string;
  accent: string;
  background: string;
  particles: string[];
  gradients: {
    hero: string;
    card: string;
    primary: string;
  };
}

interface SeasonalTheme {
  season: Season;
  colors: SeasonalColors;
  particles: {
    type: 'bubbles' | 'leaves' | 'snow' | 'petals';
    colors: string[];
    intensity: number;
  };
  effects: {
    enableParticles: boolean;
    enableGradients: boolean;
    enableSeasonalSounds: boolean;
  };
}

// Define seasonal themes
const seasonalThemes: Record<Season, SeasonalTheme> = {
  summer: {
    season: 'summer',
    colors: {
      primary: '0 85% 50%', // Bright red
      accent: '214 80% 42%', // Bright blue
      background: '45 100% 96%', // Light yellow tint
      particles: ['#FFC107', '#FF9800', '#FF5722', '#4CAF50'],
      gradients: {
        hero: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FFD23F 100%)',
        card: 'linear-gradient(135deg, #FFF8E1 0%, #FFF3C4 100%)',
        primary: 'linear-gradient(135deg, #FF6B35 0%, #FF8A50 100%)'
      }
    },
    particles: {
      type: 'bubbles',
      colors: ['#FFC107', '#FF9800', '#FF5722'],
      intensity: 1.2
    },
    effects: {
      enableParticles: true,
      enableGradients: true,
      enableSeasonalSounds: true
    }
  },
  autumn: {
    season: 'autumn',
    colors: {
      primary: '25 85% 45%', // Orange
      accent: '45 100% 50%', // Golden yellow
      background: '30 20% 95%', // Warm gray
      particles: ['#FF6B35', '#FF8C42', '#FFB84D', '#8B4513'],
      gradients: {
        hero: 'linear-gradient(135deg, #8B4513 0%, #CD853F 50%, #DEB887 100%)',
        card: 'linear-gradient(135deg, #FDF6E3 0%, #F4E4BC 100%)',
        primary: 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)'
      }
    },
    particles: {
      type: 'leaves',
      colors: ['#FF6B35', '#FF8C42', '#FFB84D', '#8B4513'],
      intensity: 0.8
    },
    effects: {
      enableParticles: true,
      enableGradients: true,
      enableSeasonalSounds: true
    }
  },
  winter: {
    season: 'winter',
    colors: {
      primary: '214 80% 50%', // Cool blue
      accent: '200 100% 40%', // Darker blue
      background: '220 20% 97%', // Cool white
      particles: ['#E3F2FD', '#BBDEFB', '#90CAF9', '#64B5F6'],
      gradients: {
        hero: 'linear-gradient(135deg, #1976D2 0%, #42A5F5 50%, #E3F2FD 100%)',
        card: 'linear-gradient(135deg, #F3F8FF 0%, #E8F4FD 100%)',
        primary: 'linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)'
      }
    },
    particles: {
      type: 'snow',
      colors: ['#FFFFFF', '#E3F2FD', '#BBDEFB'],
      intensity: 0.6
    },
    effects: {
      enableParticles: true,
      enableGradients: true,
      enableSeasonalSounds: false
    }
  },
  spring: {
    season: 'spring',
    colors: {
      primary: '120 60% 45%', // Fresh green
      accent: '300 50% 50%', // Light purple
      background: '120 30% 97%', // Very light green
      particles: ['#81C784', '#AED581', '#C8E6C9', '#F8BBD9'],
      gradients: {
        hero: 'linear-gradient(135deg, #4CAF50 0%, #81C784 50%, #C8E6C9 100%)',
        card: 'linear-gradient(135deg, #F1F8E9 0%, #DCEDC8 100%)',
        primary: 'linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%)'
      }
    },
    particles: {
      type: 'petals',
      colors: ['#E91E63', '#F8BBD9', '#81C784', '#AED581'],
      intensity: 1.0
    },
    effects: {
      enableParticles: true,
      enableGradients: true,
      enableSeasonalSounds: true
    }
  }
};

export function useSeasonalTheme() {
  const [currentTheme, setCurrentTheme] = useState<SeasonalTheme>(() => {
    // Determine initial season based on current date
    const now = new Date();
    const month = now.getMonth(); // 0-11
    
    if (month >= 2 && month <= 4) return seasonalThemes.spring; // Mar-May
    if (month >= 5 && month <= 7) return seasonalThemes.summer; // Jun-Aug
    if (month >= 8 && month <= 10) return seasonalThemes.autumn; // Sep-Nov
    return seasonalThemes.winter; // Dec-Feb
  });

  const [isAutoSeasonal, setIsAutoSeasonal] = useState(true);

  // Get current season based on date
  const getCurrentSeason = useCallback((): Season => {
    const now = new Date();
    const month = now.getMonth();
    
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  }, []);

  // Apply theme to CSS variables
  const applyThemeToCSS = useCallback((theme: SeasonalTheme) => {
    const root = document.documentElement;
    
    // Update CSS custom properties
    root.style.setProperty('--seasonal-primary', theme.colors.primary);
    root.style.setProperty('--seasonal-accent', theme.colors.accent);
    root.style.setProperty('--seasonal-background', theme.colors.background);
    
    // Update gradient variables
    root.style.setProperty('--seasonal-gradient-hero', theme.colors.gradients.hero);
    root.style.setProperty('--seasonal-gradient-card', theme.colors.gradients.card);
    root.style.setProperty('--seasonal-gradient-primary', theme.colors.gradients.primary);
    
    // Update particle colors
    theme.colors.particles.forEach((color, index) => {
      root.style.setProperty(`--seasonal-particle-${index + 1}`, color);
    });

    // Add seasonal class to body
    document.body.className = document.body.className.replace(/season-\w+/g, '');
    document.body.classList.add(`season-${theme.season}`);
  }, []);

  // Update theme automatically based on season
  useEffect(() => {
    if (!isAutoSeasonal) return;

    const currentSeason = getCurrentSeason();
    const newTheme = seasonalThemes[currentSeason];
    
    if (newTheme.season !== currentTheme.season) {
      setCurrentTheme(newTheme);
    }
  }, [getCurrentSeason, currentTheme.season, isAutoSeasonal]);

  // Apply theme when it changes
  useEffect(() => {
    applyThemeToCSS(currentTheme);
  }, [currentTheme, applyThemeToCSS]);

  // Manual theme switching functions
  const setSeason = useCallback((season: Season) => {
    setCurrentTheme(seasonalThemes[season]);
    setIsAutoSeasonal(false);
  }, []);

  const enableAutoSeasonal = useCallback(() => {
    setIsAutoSeasonal(true);
    const currentSeason = getCurrentSeason();
    setCurrentTheme(seasonalThemes[currentSeason]);
  }, [getCurrentSeason]);

  const toggleSeason = useCallback(() => {
    const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
    const currentIndex = seasons.indexOf(currentTheme.season);
    const nextIndex = (currentIndex + 1) % seasons.length;
    setSeason(seasons[nextIndex]);
  }, [currentTheme.season, setSeason]);

  // Utility functions
  const getSeasonalParticleConfig = useCallback(() => {
    return currentTheme.particles;
  }, [currentTheme]);

  const getSeasonalColors = useCallback(() => {
    return currentTheme.colors;
  }, [currentTheme]);

  const isCurrentSeason = useCallback((season: Season) => {
    return currentTheme.season === season;
  }, [currentTheme.season]);

  return {
    currentTheme,
    currentSeason: currentTheme.season,
    isAutoSeasonal,
    seasonalThemes,
    setSeason,
    enableAutoSeasonal,
    toggleSeason,
    getSeasonalParticleConfig,
    getSeasonalColors,
    isCurrentSeason,
    availableSeasons: Object.keys(seasonalThemes) as Season[]
  };
}