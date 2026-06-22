//starting the server
const connectDb = require('./src/db/db')

connectDb()



const app = require("./src/app")
app.get("/",(req, res) =>{
    res.send("hello world")
})

app.listen(3000, () =>{
    console.log("server running on port 3000")  //callback function
});
