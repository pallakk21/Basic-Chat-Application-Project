// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const path = require("path");
// const  chat = require("./models/chat.js");
// const methodoverride = require("method-override");

// app.set("views",path.join(__dirname,"views"));
// app.set("view engine", "ejs");
// app.use(express.static(path.join(__dirname,"public")));
// app.use (express.urlencoded({extended:true}));
// app.use(methodoverride("_method"));



// main().then(() => {console.log("connection successful");})

// .catch(err => console.log(err));

// async function main() {
//   await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');}



// app.get("/chats" , async(req,res) => {
//   let chats = await chat.find();
//   console.log(chats);
//   res.render("index.ejs",{chats});
// });

// app.get("/chats/new" , (req,res)=>
// {
// res.render("new.ejs");
// });

// app.post("/chats" ,(req,res) =>{
//   let {from , to,msg} = req.body;
//   let newchat = new chat({
//     from :from,
//     to:to,
//     msg:msg,
//     createdat:new Date()
//   }); 
//  newchat.save().then(res => {console.log("chat was saved");}) .catch((err) => {console.log(err);});
//  res.redirect("/chats");
// });


// app.get("/chats/:id/edit", async (req,res) => {
//   let{id}= req.params;
//   let chatdata = await chat.findById(id);
//   res.render("Edit.ejs",{chat:chatdata});
// });

// app.put("/chats/:id" , async (req,res) => {
//     let{id}= req.params;
//     let{msg : newmsg} = req.body;
//     console.log(newmsg);
//     let updatedchat =  await chat.findByIdAndUpdate(id,{msg:newmsg},
//       {runValidators:true, new:true}
//     );
//   res.redirect("/chats");
// });
// app.delete("/chats/:id" , async(req,res) => {
//   let {id} = req.params;
//   let deletedchat = await chat.findByIdAndDelete(id);
//   res.redirect("/chats");
// });

// app.get("/" , (req,res) =>{
//     res.send("success");
// });
// app.listen(8080, () => {
//     console.log("server is listening on the port 8080");
// });
// // let chat1 = new chat({
// //   from:"palak",
// //   to:"priya",
// //   msg:"hii",
// //   createdat: new Date(),

// // });
// // chat1.save().then(res => {console.log(
// // res
// // );});

const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const mongoose = require("mongoose");
 const mongourl = "mongodb://127.0.0.1:27017/wp";
 main()
.then(()=>{
  console.log("connected to db");
}).catch((err)=>{
  console.log(err)
});
async function main(){await mongoose.connect(mongourl);};

app.set("views",path.join("__dirname","views"));
app.set("viewengine","ejs");


app.get("/",(req,res)=>{
  res.send("working");
});

 app.listen(8080,() =>{
  console.log("connected to the server")
 });
