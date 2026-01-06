import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../features/counter/CounterSlice";
import CounterPanel from "../components/organisms/CounterPanel";

export default function CounterPage() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <CounterPanel
      count={count}
      onIncrement={() => dispatch(increment())}
      onDecrement={() => dispatch(decrement())}
      onReset={() => dispatch(reset())}
    />
  );
}
