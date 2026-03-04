const express = require("express")
const port = 5000;
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const cors = require("cors");

//connection db
connectDB();


const app = express();
// middleware cors
app.use(cors());

// un midilleware qui permet de traiter les données
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//app.get ("/post", (req,res)=> {
// res.json({message: "Bienvenue sur mon API !"});
//});

app.use("/post", require("./routes/post.routes"));

//lancer  un serveur 
app.listen(port, () =>
   console.log(`Le serveur écoute sur le port ${port}`));