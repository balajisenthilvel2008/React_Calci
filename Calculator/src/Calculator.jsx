import { useState } from "react";
import "./Calculator.css";

function Calculator() {
    const [input, setInput] = useState("");

    const handleClick = (value) => {
        if (input === "Error") {
            setInput(value);
        } else {
            setInput(input + value);
        }
    };

    const clearDisplay = () => {
        setInput("");
    };

    const deleteLast = () => {
        setInput(input.slice(0, -1));
    };

    const calculate = () => {
        try {
            if (!input || !/^[0-9+\-*/.() ]+$/.test(input)) {
                setInput("Error");
                return;
            }

            const result = Function('"use strict"; return (' + input + ')')();

            if (!Number.isFinite(result)) {
                setInput("Error");
            } else {
                setInput(String(Number(result.toFixed(10))));
            }
        } catch {
            setInput("Error");
        }
    };

    const buttons = [
        "C", "DEL", "/", "*",
        "7", "8", "9", "-",
        "4", "5", "6", "+",
        "1", "2", "3", ".",
        "00", "0", "=","AC"
    ];

    return (
        <div className="calculator">
            <h2>Simple Calculator</h2>

            <input
                type="text"
                className="display"
                value={input}
                placeholder="0"
                readOnly
            />

            <div className="buttons">
                {buttons.map((btn) => (
                    <button
                        key={btn}
                        className={
                            btn === "="
                                ? "equal"
                                : ["+", "-", "*", "/"].includes(btn)
                                ? "operator"
                                : ["C", "DEL","AC"].includes(btn)
                                ? "special"
                                : "number"
                        }
                        onClick={() => {
                            if (btn === "C"|| btn == "AC") {
                                clearDisplay();
                            } else if (btn === "DEL") {
                                deleteLast();
                            } else if (btn === "=") {
                                calculate();
                            } else {
                                handleClick(btn);
                            }
                        }}
                    >
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Calculator;