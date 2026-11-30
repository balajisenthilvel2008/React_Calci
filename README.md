# Ex04 Simple Calculator - React Project
## Date:30-11-2026
## Name : BALAJI S
## Reg No : 212225220015

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

### Calculator.jsx
```jsx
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
```

### Calculator.css
```css
.calculator {
    width: 320px;
    padding: 25px;
    background: #222;
    border-radius: 15px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    text-align: center;
}

.calculator h2 {
    color: white;
    margin-bottom: 20px;
    font-size: 24px;
}

.display {
    width: 100%;
    height: 65px;
    margin-bottom: 20px;
    padding: 10px;
    box-sizing: border-box;
    border: none;
    outline: none;
    border-radius: 8px;
    background: #eee;
    color: #222;
    font-size: 25px;
    text-align: right;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.buttons button {
    height: 60px;
    border: none;
    border-radius: 10px;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;
}

.number {
    background: #444;
    color: white;
}

.operator {
    background: #ff9500;
    color: white;
}

.special {
    background: #777;
    color: white;
}

.equal {
    background: #2196f3;
    color: white;
}

.buttons button:hover {
    opacity: 0.8;
    transform: scale(1.05);
}

.buttons button:active {
    transform: scale(0.95);
}

@media (max-width: 400px) {
    .calculator {
        width: 100%;
        padding: 20px;
    }
}

.buttons button:last-child {
    grid-column: 4;
    background: #e63946;
    color: white;
}
```

### App.jsx
```jsx
import Calculator from "./Calculator";
import "./App.css";

function App() {
    return (
        <div className="App">
            <Calculator />
        </div>
    );
}

export default App;

```
### App.css

```css
.App {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}
```

### index.css
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
}
```

### main.jsx

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

```


## OUTPUT

![alt text](./Calculator/img/image.png)
<br>

![alt text](./Calculator/img/image-1.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.