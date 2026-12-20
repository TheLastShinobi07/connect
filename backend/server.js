const app = require('./src');
const { connectDb } = require('./src/config/database');


const PORT = process.env.PORT || 3000;




const startServer = async () => {
    try{
        await connectDb();
        console.log("DB Test Completed.");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }catch(error){
        console.error("App Failed");
        process.exit(1);
    }
};

startServer();