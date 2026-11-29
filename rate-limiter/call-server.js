const url = 'http://localhost:3000/';
const requestCount = 10;

async function main() {
    const responses = await Promise.all(
        Array.from({ length: requestCount }, async (_, index) => {
            
            const response = await fetch(url);
            const body = await response.text();

            console.log(`Request ${index + 1}: ${response.status} ${body}`);
            return response.status;
        })
    );

    if (responses.includes(429)) {
        console.log('Rate limit demonstrated: received HTTP 429.');
        return;
    }

    console.error('No HTTP 429 response received. Is the server running?');
    process.exitCode = 1;
}

main().catch((error) => {
    console.error(`Request failed: ${error.message}`);
    process.exitCode = 1;
});