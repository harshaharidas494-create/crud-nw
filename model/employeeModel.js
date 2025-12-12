const mongoose=require("mongoose")

const employeeSchema =new mongoose.Schema({
    empMail:{
        type:String,
        required:true,
    },
      empName:{
        type:String,
        required:true,
    },
      empSalary:{
        type:String,
        required:true,
    },
      empDesig:{
        type:String,
        required:true,
    },

})

const employees=mongoose.model("employees",employeeSchema)

module.exports=employees