const mongoose = require("mongoose");

const connectDB = async () => {
  console.log(process.env.MONGODB_URI);
  try {
    const con = await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log("mongoDb connected : ", con.connection.host);
  } catch (error) {
    console.log("MongoDb connecton error : ", error);
  }
};

module.exports = connectDB;
