// Haptic feedback utility for mobile devices

/**
 * Provides haptic feedback if the device supports vibration
 */
export const haptics = {
  /**
   * Light tap feedback - for button presses
   */
  light: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  },

  /**
   * Medium tap feedback - for important actions
   */
  medium: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(20);
    }
  },

  /**
   * Heavy tap feedback - for confirmation or errors
   */
  heavy: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(30);
    }
  },

  /**
   * Success pattern - for completed actions
   */
  success: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([10, 50, 10]);
    }
  },

  /**
   * Error pattern - for failed actions
   */
  error: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([20, 100, 20, 100, 20]);
    }
  },

  /**
   * Selection pattern - for selecting items
   */
  selection: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(15);
    }
  },

  /**
   * Check if haptics are supported on this device
   */
  isSupported: () => {
    return 'vibrate' in navigator;
  }
};
