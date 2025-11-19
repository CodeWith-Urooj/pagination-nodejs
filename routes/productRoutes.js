import express from 'express'
import { createProduct, getProducts } from '../controllers/productController.js';
const router=express.Router()

router.post('/create' , createProduct)
router.get('/getproducts' , getProducts)

export default router;