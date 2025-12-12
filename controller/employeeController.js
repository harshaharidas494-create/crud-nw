const employees=require("../model/employeeModel.js")


exports.addEmployee=async(req,res)=>{
    const {empMail,empSalary,empDesig,empName}=req.body

    try{
        const existingemployee=await employees.findOne({empMail})

        if(existingemployee){
            res.status(409).json("employee already exist");
            
        }else{
            const newEmployee=new employees({
                empMail,empName,empSalary,empDesig

            })
            await newEmployee.save()
            res.status(200).json(newEmployee)

        }

    }catch(err){
        res.status(500).json(err)
        
    }

}

exports.getAllEmployee=async(req,res)=>{
   

    try{
        const allEmployee=await employees.find()
         
            res.status(200).json(allEmployee)

    }catch(err){
        res.status(500).json(err)
        
    }

}


exports.getAEmployee=async(req,res)=>{
    const {id}=req.params
   

    try{
        const singleEmployee=await employees.find({_id:id})
         
            res.status(200).json(singleEmployee)

    }catch(err){
        res.status(500).json(err)
        
    }

}

exports.updateEmployee=async(req,res)=>{
    const {id}=req.params
    const {empDesig,empMail,empName,empSalary}=req.body
   

    try{
        const updateEmployee=await employees.findByIdAndUpdate({_id:id},{empName,empSalary,empDesig,empMail},{new:true})
         
            res.status(200).json(updateEmployee)

    }catch(err){
        res.status(500).json(err)
        
    }

}


exports.deleteEmployee=async(req,res)=>{
    const {id}=req.params
  
   

    try{
        const deleteEmployee=await employees.findByIdAndDelete({_id:id})
         
            res.status(200).json(deleteEmployee)

    }catch(err){
        res.status(500).json(err)
        
    }

}