import express from "express";
import cors  from "cors";
const port = 3001;
const app = express();
app.use(express.json());
const userData = [
    {
        id: 1,
        name: "AASHISH",
        email: "aashish@123gmail.com",
    },
    {
        id: 2,
        name: "kumar",
        email: "kumar@123gmail.com",
    },
    {
        id: 3,
        name: "Abhishek",
        email: "abhishek@123gmail.com",
    },
];
app.get("/", (req, res) => {
    res.status(200).json({
        message:"Welcome to  server"
    });
});


app.get("/msg", (req, res) => {
    res.status(200).json({
        message:"Welcome to epress server"
    });
});
app.get("/user", (req, res) => {
    try{
    res.status(201).json({
        message:"Data fetched successfully",
        data : userData
    });
  }
  catch(error){
    console.log(`error found ${error}`);
    
  }
});
app.get("/user/:id",(req,res)=>{
 try{
    const id = req.params.id;
    const user = userData.find((u) => u.id==id);
    if(!user){
        return re.status(400).json({
            message:"User not found"
        });
    }
    res.status(200).json({
        message: "Data received ", user
    });
 }
    catch(err){
        console.error("Error ",err.message);
    }
});
// app.get("/msg", (req, res) => {

// });

app.get("/msg1", (req, res) => {
    res.end(JSON.stringify(userData))
});

app.post("/create",(req,res)=>{
    try{
        const { name,email } = req.body;
        const newUser={
        id: userData.length + 1,
        name,
        email,
        };
    userData.push(newUser);
    res.status(201).json({message:"User created successfully",newUser});

    }catch(error){
      console.log("Error:",error.message);    
    }
});

app.put("/edit/:id",(req,res)=>{
try{
    const id = req.params.id;
    const {name,email}=req.body;
    const index = userData.findIndex((u)=>u.id==id);
     if(index==-1){
        return res.status(400).json({
            message:"USer not found"
        });
     }
     userData[index]={
        id,
        name,
        email,
     };
     return res.status(200).json({
        message:"User updated successfully",
     })
}  catch (err){
    console.error("Error",err.message);
}
});

app.get("/userbyid/:id",(req,res)=>{
    const id = req.params.id;
    let user = userData.find((u)=>u.id == id);
    if(!user){
        res.status(400).json({
            message: "user not found",
        })
    }
    res.status(200).json({
        message:"data found",
        user
    })

    

});


app.listen(port, () => {
    console.log(`server is running on ${port}`);
});