const simulationCanvas = document.querySelector("#simulation-canvas");
const encodingOption = document.querySelector("#encoding-select");
const userInput = document.querySelector("#user-input");

const SAMPLE_RATE = 2000;
const CARRIER_FREQUENCY = 10;
const BITS_PER_CHARACTER = 8;
const SAMPLES_PER_BIT = SAMPLE_RATE / CARRIER_FREQUENCY;
const CARRIER_AMPLITUDE = 1.0;

const askHighSlider = document.querySelector("#ask-high-height");
const askLowSlider = document.querySelector("#ask-low-height");
const fskHighSlider = document.querySelector("#fsk-high-height");
const fskLowSlider = document.querySelector("#fsk-low-height");

let askHigh = askHighSlider.value;
let askLow = askLowSlider.value;
let fskHigh = fskHighSlider.value;
let fskLow = fskLowSlider.value;

function encodeData(encodingMethod, input) {
    const encoder = new TextEncoder();
    const byteArray = encoder.encode(input);
    const bitstring = Array.from(byteArray, byte => byte.toString(2).padStart(8, '0')).join('');

    const samples = new Float32Array(bitstring.length * SAMPLES_PER_BIT);
    let phase = 0;

    for (let i = 0; i < bitstring.length; i++) {
        const bit = Number(bitstring[i]);

        for (let j = 0; j < SAMPLES_PER_BIT; j++) {
            const sampleIndex = i * SAMPLES_PER_BIT + j;
            const time = sampleIndex / SAMPLE_RATE;

            let amplitude = CARRIER_AMPLITUDE;
            let frequency = CARRIER_FREQUENCY;

            if (encodingMethod == "ask") {
                amplitude = bit == 1
                    ? askHigh
                    : askLow;
            } else if (encodingMethod == "fsk") {
                frequency = bit == 1
                    ? fskHigh
                    : fskLow;
            }

            samples[sampleIndex] = amplitude * Math.sin(phase);

            // Advance carrier phase
            phase += 2 * Math.PI * frequency / SAMPLE_RATE;

            // Keep phase within one complete wavelength
            phase %= 2 * Math.PI;
        }
    }

    return {
        bitstring,
        samples
    }
}

function runSimulation() {
    const encodingType = encodingOption.value;
    const input = userInput.value;

    // Obtain samples
    sample_data = encodeData(encodingType, input);
    bitstring = sample_data["bitstring"];
    samples = sample_data["samples"];

    // Render samples
    const context = simulationCanvas.getContext("2d");

    const width = simulationCanvas.width;
    const height = simulationCanvas.height;

    const centerY = height / 2;
    const amplitudeScale = height * 0.25;

    context.clearRect(0, 0, width, height);
    context.beginPath();

    for (let i = 0; i < samples.length; i++) {
        const x = i / (samples.length - 1) * width;
        const y = centerY - samples[i] * amplitudeScale;

        if (i == 0) {
            context.moveTo(x, y);
        } else {
            context.lineTo(x, y);
        }
    }

    context.strokeStyle = "#040d53";
    context.lineWidth = 2;
    context.stroke();
}

function resizeCanvas() {
    simulationCanvas.width = simulationCanvas.clientWidth;
    simulationCanvas.height = simulationCanvas.clientHeight;

    // Need to redraw canvas otherwise applied drawing will likely be out of bounds
    runSimulation();
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

userInput.addEventListener("input", () => runSimulation());
encodingOption.addEventListener("change", () => runSimulation());

askHighSlider.addEventListener("input", event => { askHigh = event.target.value; runSimulation(); });
askLowSlider.addEventListener("input", event => { askLow = event.target.value; runSimulation(); });
fskHighSlider.addEventListener("input", event => { fskHigh = event.target.value; runSimulation(); });
fskLowSlider.addEventListener("input", event => { fskLow = event.target.value; runSimulation(); });