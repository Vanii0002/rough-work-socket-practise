import { Socket } from "dgram";
import express from "express";
import http from "http";
import path  from "path";
import {Server} from "socket.io";

const app=express();
const server=http.createServer(app);
const io =new Server(server);


app.use(express.static(path.resolve("./public")));

app.get("/",(req,res)=>{
    res.sendFile("/public/index.html")
})

// connection 
io.on("connection",(client)=>{
    client.on("Tushar",(message)=>{
   io.emit("all",message);
    })

})

server.listen(9000,()=>{console.log("server is running ")})