const mongoose=require("mongoose")

const conncetionString=process.env.DBSTRING

mongoose.connect(conncetionString).then(res=>{
    console.log("databse connected");
    
}).catch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})