const express=require("express")
const employeeController=require("./controller/employeeController")

const routes=new express.Router()

routes.post("/add-employee",employeeController.addEmployee)

routes.get("/employee",employeeController.getAllEmployee)

routes.get("/employee/:id/view",employeeController.getAEmployee)

routes.put("/update-employee/:id/edit",employeeController.updateEmployee)

routes.delete("/delete-employee/:id/delete",employeeController.deleteEmployee)

module.exports=routes