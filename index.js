import express from 'express'

const app = express();

app.get("/", (_, res) => {
    res.send('Hi ')
})

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})