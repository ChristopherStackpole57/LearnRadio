const simulationCanvas = document.querySelector("#simulation-canvas");
const encodingOption = document.querySelector("#encoding-select");
const userInput = document.querySelector("#user-input");
const runSimulationButton = document.querySelector("#run-simulation-button");

const SAMPLE_RATE = 1000;
const CARRIER_FREQUENCY = 10;
const BITS_PER_CHARACTER = 8;
const SAMPLES_PER_BIT = 100;
const CARRIER_AMPLITUDE = 1.0;

const ASK_HIGH = 1.5;
const ASK_LOW = 0.5;

const FSK_HIGH = 5;
const FSK_LOW = 15;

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
                console.log("encode ask");
                amplitude = bit == 1
                    ? ASK_HIGH
                    : ASK_LOW;
            } else if (encodingMethod == "fsk") {
                frequency = bit == 1
                    ? FSK_HIGH
                    : FSK_LOW;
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

    // carrier
    // c(t) = A_c sin(2π f_c t + φ)
    // A_c is the carrier amplitude
    // f_c is the carrier frequency
    // t is the time
    // φ initial phase

    // in ask sim
    // s(t) = [A_c + k_a m(t)]sin(2π f_c t)
    // A_c is the carrier amplitude
    // m(t) is the message signal
    // k_a is the amlitude modulation sensitivity
    // f_c is the carrier frequency
    
    // in fm sim
    // s(t) = A_c sin(2π f_c t + 2π k_f int_{0}_{t} m(τ) dτ)
    // A_c is the carrier amplitude
    // f_c is the center carrier frequency
    // m(t) is the message signal
    // k_f is the frequency sensitivity
}

function runSimulation() {
    console.log("run sim");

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
runSimulationButton.addEventListener("click", () => {
    runSimulation();
});

function resizeCanvas() {
    simulationCanvas.width = simulationCanvas.clientWidth;
    simulationCanvas.height = simulationCanvas.clientHeight;

    // Need to redraw canvas otherwise applied drawing will likely be out of bounds
    runSimulation();
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();