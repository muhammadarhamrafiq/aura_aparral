import "dotenv/config"
import express from "express"
import cors from "cors"

import connectDB from "./config/db.js"
import productRoutes from "./routes/product.routes.js"
import authRoutes from "./routes/auth.routes.js"
import orderRoutes from "./routes/order.routes.js"

const app = express()
const PORT = 8000 || process.env.PORT

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

await connectDB()
app.listen(PORT, ()=>{
    console.log("Server is running...")
})
