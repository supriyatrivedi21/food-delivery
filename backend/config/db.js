import mongoose from "mongoose";

 export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://food-del:Supriyatrivedi99@cluster0.xhb9dva.mongodb.net/FOOD-DEL').then(()=>console.log("DB Connected"));

}