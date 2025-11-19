import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import productRoute from './routes/productRoutes.js'

const app=express()
app.use(express.json())
dotenv.config()
const MONGO_URI=process.env.MONGO_URI
 async function  connectDB(){
    try {
        await mongoose.connect(MONGO_URI)
     console.log('Database Connected')
    } catch (error) {
        console.log('Error is Connecting Database')
    }
}
connectDB()


//Route
app.use('/product' ,productRoute )
const PORT =process.env.PORT || 8080;
app.listen(PORT , ()=>{
    console.log(`Server is running at PORT ${PORT}`)
})