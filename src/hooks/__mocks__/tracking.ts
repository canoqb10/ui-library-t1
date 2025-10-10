export const useTrackingComponent = () => {
  return () => Promise.resolve();
};

export const Events = {
  USE: 'USE',
  CLICK: 'CLICK',
  HOVER: 'HOVER',
  FOCUS: 'FOCUS'
};