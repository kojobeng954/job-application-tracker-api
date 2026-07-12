import express from "express"
import logger from "./middleware/logger.js"
import applicationRoutes from "./routes/applicationRoutes.js"

const app = express()
const PORT = 5000

app.use(express.json())
app.use(logger)
app.use(applicationRoutes)

app.listen(PORT, () => { console.log(`Server listening through port ${PORT}`) })