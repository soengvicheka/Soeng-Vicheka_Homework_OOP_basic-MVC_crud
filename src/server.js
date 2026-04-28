

import express from "express"

const app = express();
app.use(express.json());

import router from "./route/userRoute.js";

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.use('/users', router);

const port = process.env.PORT || 4000

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})