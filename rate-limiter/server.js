
import express from 'express'
import tokenbucket from './middlewares/tokenbucket.js';

const app = express();

// Apply middleware
app.use(tokenbucket);

app.get("/", (req, res) => {
    res.json({
        message: "Request successful!"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
