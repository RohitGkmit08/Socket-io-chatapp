import express from "express"
import http from "http"
import {Server} from "socket.io"

// 2. create instances and a server 
const app = express()
const server = http.createServer(app);
const io = new Server(server)

// 3. server static files
app.use(express.static("public"))

// 4. create connection
io.on("connection", (socket) => {
    console.log("user connected successfully")

    socket.on("chat message", (msg) => {
        io.emit("chat message", msg)
    })

    socket.on("disconnected", () => {
        console.log("user disconneted")
    })
})


// 5. run server 
server.listen(3000, () => {
    console.log("listening on port 3000")
})