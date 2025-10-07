const mongoose = require('mongoose');
const dotenv = require("dotenv");
dotenv.config();


url="mongodb+srv://rutikakhedkar:4UWPlJHoUreR5rsN@clusterrutika0.ywl8dvo.mongodb.net/socialm";


mongoose.connect(url , (err)=>{
if (err)
{
    console.log(err)
}
else
{
    console.log("connected Success")
}

} )
