import Display from "./Components/Display";
import Buttons from "./Components/Buttons";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./App.module.css";
import { useState } from "react";
import { evaluate } from "mathjs";

function App() {
  let [calVal, setCalVal] = useState("");

  let onBtnClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result = evaluate(calVal);
      setCalVal(result);
    } else {
      let newVal = calVal + buttonText;
      setCalVal(newVal);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.calculator}>
        <Display calVal={calVal}></Display>
        <Buttons onBtnClick={onBtnClick}></Buttons>
      </div>
    </div>
  );
}

export default App;
