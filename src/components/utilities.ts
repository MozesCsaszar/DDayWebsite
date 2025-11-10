// Simple Debounce
export function debounce(fn: (...args: any[]) => any, wait: number) {
  let t: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// Section height indexing for active link setting
export const getElementTop = (el: HTMLElement) =>
  Math.round(el.getBoundingClientRect().top + window.scrollY);
