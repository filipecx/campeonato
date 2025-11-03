import { createServer } from 'node:http'
import express from 'express'
import { SocketManager } from './socketManager.js'

const app = express()
const PORT = 8080

app.use(express.json())

const server = createServer(app)

const socketManager = new SocketManager(server)

app.get('/', (req, res) => {
    res.sendFile('/home/filipe/Documents/nodeProjects/campeonato/front/index.html')
})

server.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}. You better catch it!`)
})
