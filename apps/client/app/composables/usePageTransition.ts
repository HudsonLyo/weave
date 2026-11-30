/**
 * 页面过渡锁
 * 防止连续快速切换页面时导致的页面错乱、动画异常等问题
 * 串行化所有导航，任何新导航必须等上一个过渡周期完整结束才放行
 * */

// 锁超时时间
const LOCK_TIMEOUT = 3000;

// 页面过渡锁状态
let isTurning = false;

// 等待中的导航队列
let waiters: { resolve: () => void; timer: ReturnType<typeof setTimeout> }[] = [];

export function usePageTransition() {
  // 上锁：过渡周期开始时调用
  const lock = () => (isTurning = true);

  // 解锁：过渡周期结束时调用，放行所有等待中的导航。
  const unlock = () => {
    isTurning = false;
    const pending = waiters;
    waiters = [];
    for (const waiter of pending) {
      const { resolve, timer } = waiter;
      clearTimeout(timer);
      resolve();
    }
  };

  // 等待当前过渡结束再放行导航，超时强制解锁，防止异常路径、页面报错导致卡死
  const wait = () => {
    return new Promise<void>((resolve) => {
      if (!isTurning) return resolve();
      waiters.push({ resolve, timer: setTimeout(unlock, LOCK_TIMEOUT) });
    });
  };

  return { lock, unlock, wait };
}
