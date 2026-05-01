class BaseController{
    success( res, data = null, message = 'success',status = 200){
        return res.status(status).json({
            success: true,
            message,data
        });
    }

    error(res, message = 'Server Error', status =  500){
        return res.status(status).json({
            success: false,
            message
        });
    }
}

export default BaseController;
