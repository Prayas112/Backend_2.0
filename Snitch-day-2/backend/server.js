import app from "./src/app.js"
import connectedtodb from "./src/config/db.js"


connectedtodb()




app.listen(3000, ()=>{
    console.log("server is running on port 3000");
    
})