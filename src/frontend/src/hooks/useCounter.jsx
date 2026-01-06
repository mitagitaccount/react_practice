import { useState, useCallback, useMemo } from "react";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount(c => c + 1), []);
  const decrement = useCallback(() => setCount(c => c - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

// 高コスト計算をメモ化（例: count の二乗を計算）
const double = useMemo(() => {
    return count * 2;
    }, [count]);

  return { count, increment, decrement, reset, double };
}

export default useCounter;
