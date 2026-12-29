/** The timers that run. The step about clean-up looks whether one is left behind. */
export const timers = new Set<number>();
const { setInterval: start, clearInterval: end } = window;
Object.assign(window, {
  setInterval: (...args: Parameters<typeof start>) => {
    const id = start(...args);
    timers.add(id);
    return id;
  },
  clearInterval: (id: number) => {
    timers.delete(id);
    end(id);
  },
});
