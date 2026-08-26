let display = document.getElementById("display");

let scientificFunction = null;
let powerFirstNumber = null;


// ===============================
// BUTTON SOUND
// ===============================

function playSound() {

    const audioContext =
        new (window.AudioContext ||
        window.webkitAudioContext)();

    const oscillator =
        audioContext.createOscillator();

    const gainNode =
        audioContext.createGain();

    oscillator.connect(gainNode);

    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 600;

    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(
        0.08,
        audioContext.currentTime
    );

    oscillator.start();

    oscillator.stop(
        audioContext.currentTime + 0.05
    );
}


// ===============================
// NUMBER / SYMBOL
// ===============================

function addToDisplay(value) {

    playSound();

    display.value += value;
}


// ===============================
// CLEAR
// ===============================

function clearDisplay() {

    playSound();

    display.value = "";

    scientificFunction = null;

    powerFirstNumber = null;

    display.placeholder = "";
}


// ===============================
// DELETE
// ===============================

function deleteLast() {

    playSound();

    display.value =
        display.value.slice(0, -1);
}


// ===============================
// SCIENTIFIC BUTTON
// ===============================

function scientific(type) {

    playSound();

    // SIN
    if (type === "sin") {

        scientificFunction = "sin";

        display.value = "sin(";

        return;
    }


    // COS
    if (type === "cos") {

        scientificFunction = "cos";

        display.value = "cos(";

        return;
    }


    // TAN
    if (type === "tan") {

        scientificFunction = "tan";

        display.value = "tan(";

        return;
    }


    // SQUARE ROOT
    if (type === "sqrt") {

        scientificFunction = "sqrt";

        display.value = "√(";

        return;
    }


    // SQUARE
    if (type === "square") {

        scientificFunction = "square";

        display.value = "x²(";

        return;
    }


    // LOG
    if (type === "log") {

        scientificFunction = "log";

        display.value = "log(";

        return;
    }


    // LN
    if (type === "ln") {

        scientificFunction = "ln";

        display.value = "ln(";

        return;
    }


    // POWER
    if (type === "power") {

        powerFirstNumber =
            display.value;

        display.value = "";

        scientificFunction = "power";

        display.placeholder =
            "Enter first number";

        return;
    }
}


// ===============================
// CALCULATE
// ===============================

function calculate() {

    playSound();


    // ===========================
    // POWER xʸ
    // ===========================

    if (scientificFunction === "power") {

        let first =
            parseFloat(powerFirstNumber);

        let second =
            parseFloat(display.value);

        if (
            isNaN(first) ||
            isNaN(second)
        ) {

            display.value = "Error";

            return;
        }

        display.value =
            Math.pow(first, second);

        scientificFunction = null;

        powerFirstNumber = null;

        return;
    }


    // ===========================
    // SIN / COS / TAN / ETC
    // ===========================

    if (scientificFunction !== null) {

        let text =
            display.value;


        // Remove function name
        let valueText =
            text
            .replace("sin(", "")
            .replace("cos(", "")
            .replace("tan(", "")
            .replace("√(", "")
            .replace("x²(", "")
            .replace("log(", "")
            .replace("ln(", "")
            .replace(")", "");


        let value =
            parseFloat(valueText);


        if (isNaN(value)) {

            display.value = "Error";

            return;
        }


        let result;


        // SIN
        if (scientificFunction === "sin") {

            result =
                Math.sin(
                    value * Math.PI / 180
                );
        }


        // COS
        else if (scientificFunction === "cos") {

            result =
                Math.cos(
                    value * Math.PI / 180
                );
        }


        // TAN
        else if (scientificFunction === "tan") {

            result =
                Math.tan(
                    value * Math.PI / 180
                );
        }


        // SQRT
        else if (scientificFunction === "sqrt") {

            result =
                Math.sqrt(value);
        }


        // SQUARE
        else if (scientificFunction === "square") {

            result =
                value * value;
        }


        // LOG
        else if (scientificFunction === "log") {

            result =
                Math.log10(value);
        }


        // LN
        else if (scientificFunction === "ln") {

            result =
                Math.log(value);
        }


        display.value = result;

        scientificFunction = null;

        return;
    }


    // ===========================
    // NORMAL CALCULATOR
    // ===========================

    try {

        let expression =
            display.value;


        expression =
            expression.replace(
                /π/g,
                "Math.PI"
            );


        expression =
            expression.replace(
                /\be\b/g,
                "Math.E"
            );


        expression =
            expression.replace(
                /×/g,
                "*"
            );


        expression =
            expression.replace(
                /÷/g,
                "/"
            );


        expression =
            expression.replace(
                /\^/g,
                "**"
            );


        let result =
            Function(
                "return " + expression
            )();


        display.value = result;

    }

    catch (error) {

        display.value = "Error";
    }
}


// ===============================
// KEYBOARD
// ===============================

document.addEventListener(
    "keydown",
    function(event) {

        let key = event.key;


        if (
            /[0-9+\-*/().]/.test(key)
        ) {

            addToDisplay(key);
        }


        else if (key === "Enter") {

            calculate();
        }


        else if (key === "Backspace") {

            deleteLast();
        }


        else if (key === "Escape") {

            clearDisplay();
        }
    }
);