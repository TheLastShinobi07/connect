const authService = require('./auth.service');

const signup = async(req, res) => {
    try{
        const user = await authService.registerUser(req.body);

        return res.status(201).json({
            success: true,
            message: 'Registration Successful',
            data: user
        });
    } catch(error){
        console.error(error);
        if(error.code === 'ERR_DUP_ENTRY'){
            return res.status(409).json({
                success: false,
                message: 'Username, email or phone already exists'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

const login = async (req, res) => {
    try{

        // Login logic will be handled by auth.service
        const result = await authService.loginUser(req.body);

        return res.status(200).json({
            success: true,
            message: 'Login Successful',
            data: result
        });
    }catch(error){
        console.error(error);
        if(error.message === 'INVALID_CREDENTIALS'){
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        return res.status(500).json({
                success: false,
                message: 'Internal server error'
        });
    }
};

module.exports = { 
    signup,
    login
}