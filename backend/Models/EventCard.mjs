import mongoose,{Schema} from "mongoose";

const schema = mongoose.Schema;
const ObjectId= Schema.ObjectId
const card= new schema({
      Event:String,
      seats : Number,
      VIPseats :Number,
      VIPprice :Number,
      Normalprice:Number,
      EventAddress:String,
      category :String,
      Owner :ObjectId,
})

const CardModel = mongoose.model("cards",card)
export default CardModel