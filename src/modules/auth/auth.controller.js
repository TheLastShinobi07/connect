const authService = require('./auth.service');

exports.register = async(req, res, next) => {
    try{
        const user = await authService.register(req.body);

        res.status(201).json({
            success: true,
            message: 'Registration Successful',
            data: user
        });
    } catch(error){
        next(error)
    }
};