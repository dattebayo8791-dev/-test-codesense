const express=require("Express");
const dotenv=require("Dotenv");
const app=express();
Dotenv.config();



const password=process.env.MONGO_PASS;
