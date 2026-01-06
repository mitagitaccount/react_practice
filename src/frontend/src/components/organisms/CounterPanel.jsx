import CounterDisplay from "../molecules/CounterDisplay";
import Button from "../atoms/Button";

export default function CounterPanel({ count, onIncrement, onDecrement, onReset }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <CounterDisplay count={count} />
      <div className="flex gap-2">
        <Button onClick={onIncrement}>＋</Button>
        <Button onClick={onDecrement}>－</Button>
        <Button onClick={onReset}>リセット</Button>
      </div>
    </div>
  );
}
