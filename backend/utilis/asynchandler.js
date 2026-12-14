const asyncHandler=(requestHandler)=>{
    return (req,res ,next)=>{// its modern sentex agar smj nhi aaye to  gpt krke smj lena
        Promise.resolve(requestHandler(req,res,next)).
        catch((err)=>next(err))
    }
}
 
export {asyncHandler}