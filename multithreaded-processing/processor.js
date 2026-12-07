import { Worker } from "worker_threads";

const mockDataForWorker = 50000000;

console.log(`Main Thread: Starting heavy task for ${mockDataForWorker}...`)

// Create a worker instance
const worker = new Worker("./worker.js", {
    workerData: { num: mockDataForWorker }
});

// 3. Listen for messages (the result) from the worker
worker.on('message', (result) => {
    console.log(`Main Thread: Received result from worker: ${result}`);
    // Once done, the worker will automatically exit
});

// 4. Handle any errors that might occur in the worker
worker.on('error', (err) => {
    console.error('Worker Error:', err);
});

// 5. Log when the worker closes
worker.on('exit', (code) => {
    if (code !== 0) {
        console.error(`Worker stopped with exit code ${code}`);
    }
    else {
        console.log('Main Thread: Worker finished execution.');
    }
});

console.log("Main Thread: This line runs immediately without waiting for the heavy task to finish!");