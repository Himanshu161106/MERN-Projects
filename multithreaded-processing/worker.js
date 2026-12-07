import { parentPort, workerData } from "worker_threads";

// workerData contains the initial data passed from the main thread
const inputNumber = workerData.num;

function calculateHeavyTask(n) {
    // This represents a CPU-intensive, blocking operation :)
    let result = 0;
    for (let i = 0; i < n; i++) {
        result += Math.sqrt(i) * Math.sin(i);
    }
    return result;
}

const workerStartingTime = Date.now();

const finalResult = calculateHeavyTask(inputNumber);

console.log(`Time taken by worker : ${(Date.now() - workerStartingTime) / 1000}s`)

// Send the result back to the main thread
parentPort.postMessage(finalResult);