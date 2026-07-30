// Shared motion constants. Respect the OS "reduce motion" setting by checking
// useReducedMotion() (react-native-reanimated) at the call site before using these.
export const motion = {
  fast: 150,
  base: 250,
  slow: 400,
  springDefault: { damping: 18, stiffness: 220, mass: 0.9 },
  springBouncy: { damping: 12, stiffness: 180, mass: 0.8 },
  pressScale: 0.96,
};
