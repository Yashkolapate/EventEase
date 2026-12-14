import mongo, { Schema } from 'mongoose'


const schema= mongo.Schema;

const User=new schema({
    email:String,
    password : String,
})
const UserModel=mongo.model("user",User)

export default UserModel;