import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { start,stop,reset,tick } from "./slice";
function App() {
  const dispatch = useDispatch();
  const time = useSelector(state => state.Timer.time);


  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(tick());
    }, 1000);

    return () => clearInterval(interval); 
  }, [dispatch]);


  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Timer</h1>
      <h2>{minutes.toString().padStart(2,"0")}:{seconds.toString().padStart(2,"0")}</h2>
      <div>
        <button onClick={() => dispatch(start())}>Start</button>
        <button onClick={() => dispatch(stop())}>Stop</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
}

export default App;