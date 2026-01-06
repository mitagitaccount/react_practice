import useCounter from "../../hooks/useCounter";

function CounterComponent() {
  const { count, increment, decrement, reset, double } = useCounter(10);

  return (
    <div>
      <p>{count}</p>
      <p>{double}</p>
      <button onClick={increment}>＋</button>
      <button onClick={decrement}>－</button>
      <button onClick={reset}>リセット</button>
    </div>
  );
}

export default CounterComponent;
