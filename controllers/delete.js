const Todo=require("../models/Todo");

exports.deleteTodo=async(req,res)=>{
    try{
    const id=req.params.id;
        await Todo.findByIdAndDelete(id);

        res.status(200).json({
            sucess:true,
            message:`Todo ${id} delete sucessfully`,
        })
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500)
        .json({
            success:false,
            data:"internal server error",
            message:err.message,
        }) 
    }
}