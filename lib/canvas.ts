const DEFAULT_MAX_DPR = 2;

export const getDpr = (max: number = DEFAULT_MAX_DPR): number => Math.min(window.devicePixelRatio || 1, max);
