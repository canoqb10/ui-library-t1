import { useCallback } from 'react';
import { apiClient } from '../utils/apiClient';

interface Event {
  name: string;
  variant?: string;
  action?: string;
}

export const useTrackingComponent = () => {
  return useCallback(async (event: Event) => {
    try {
      await apiClient.post('/components/track', {
        event: {
            name: event.name,
            variant: event.variant,
            action: event.action,
            metadata: {
                triggerAt: new Date().toISOString(),
            },
        },
      });
    } catch (err) {
      console.warn('Tracking failed:', err);
    }
  }, []);
};

export const Events = {
    CLICK: 'click',
    HOVER: 'hover',
    USE: 'use',
    FOCUS: 'focus',
    CAPTURE: 'key-capture',
} as const;