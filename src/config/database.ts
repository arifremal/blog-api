import mongoose from "mongoose";

export const connectDB = async(): Promise<void> =>{
    try {
        const mongoURI = process.env['MONGODB_URI']
        if(!mongoURI){
            throw new Error (
                "monngo uri is not deffinnned"
            )
        }
        await mongoose.connect(mongoURI)
        process.on('SIGINT',async()=>{
            await mongoose.connection.close()
            process.exit(0)
        })
    } catch (error) {
        throw new Error (`faailed to connnnnect mongodb :${error}`)
    }
} 

export const disconnectDB = async():Promise<void> =>{
    try{
     await mongoose.connection.close()
    } catch(error){}
} 

