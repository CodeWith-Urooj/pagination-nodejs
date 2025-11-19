import Product from "../models/productModel.js";

export const createProduct=async(req , res)=>{
try {
    const {name , price, description}=req.body;
    const product=await Product.create({name , price , description})
    res.status(201).json({message:'Product Created Successfully!' , product:product})
} catch (error) {
    res.json(error)
}
}


export const getProducts=async(req , res)=>{

    try {
         const page=parseInt(req.query.page) || 1 ;
    const limit=parseInt(req.query.limit) || 5 ;
    const skip=(page - 1 )*limit
  const total=await Product.countDocuments()
    const product=await Product.find().skip(skip).limit(limit); 

    res.json({
        success:true,
        page:page,
        product:product,
        totalProducts:total

    })
    } catch (error) {
           res.json(error)
    }
  

}