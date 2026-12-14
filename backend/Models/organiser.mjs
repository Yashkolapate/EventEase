import mongo,{Schema} from "mongoose";

const schema = mongo.Schema;
const organiser= new schema({
    email:String,
    password:String
})
const organiserModel=mongo.model("organiser",organiser)
export default organiserModel;
