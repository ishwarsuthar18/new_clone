class Apiresponse {
    constructor(statuscode,data,message="success"){
        this.statuscode=statuscode
        this.data=data
        this.message= "congo "+message
        //this.success=success<400
    }
}
export {Apiresponse}