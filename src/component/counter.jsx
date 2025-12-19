import { useState } from "react";
import "../App.css";
const Counter = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const add5 = () => {
    setCount(count + 5);
  };
  const sub5 = () => {
    if (count >= 5) {
      setCount(count - 5);
    }
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <>
      <h1 class="app-heading">Counter App</h1>
      <div className="main-container">
        <h1 className="count"> {count} </h1>
        <div className="two-btn">
          <button onClick={decrement} className="dec">
            -
          </button>
          <button onClick={increment} className="inc">
            +
          </button>
        </div>
        <div className="three-btn">
          <button onClick={add5} className="add">
            +5
          </button>
          <button onClick={reset} className="reset">
            <i className="fa-solid fa-repeat"></i>
          </button>
          <button onClick={sub5} className="sub">
            -5
          </button>
        </div>
      </div>
    </>
  );
};
export default Counter;
