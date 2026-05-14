// Global Animation Configuration
export const ANIMATION_CONFIG = {
  // Durations (in seconds)
  duration: {
    fast: 0.5,
    normal: 0.8,
    medium: 0.9,
    slow: 1,
    slower: 1.5,
  },

  // Easing functions
  easing: {
    default: [0.16, 1, 0.3, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
    bounce: [0.34, 1.56, 0.64, 1] as const,
  },

  // Blur effects
  blur: {
    heavy: "10px",
    medium: "8px",
    light: "4px",
    none: "0px",
  },

  // Movement distances
  movement: {
    small: 20,
    medium: 30,
    large: 40,
    xlarge: 60,
  },

  // Viewport trigger settings
  viewport: {
    triggerOnce: true,
    amountSmall: 0.1,
    amountMedium: 0.2,
    amountLarge: 0.5,
  },

  // Stagger delays
  stagger: {
    small: 0.05,
    medium: 0.1,
    large: 0.15,
  },

  // Preset animations
  presets: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    slideUpFade: {
      initial: { opacity: 0, y: 40, filter: "blur(8px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    slideUpBlur: {
      initial: { opacity: 0, y: 30, filter: "blur(8px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    slideDownFade: {
      initial: { opacity: 0, y: -30, filter: "blur(8px)" },
      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    scaleBlur: {
      initial: { opacity: 0, scale: 0.95, filter: "blur(10px)" },
      animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    },
  },
};
