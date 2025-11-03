import { Server, Socket } from "socket.io";
import { Team } from './team.js'

const chaves = new Map([])


export class SocketManager {

    constructor(httpServer) {
        this.io = new Server(httpServer)
        this.setupConnection()
    }

    setupConnection() {
        this.io.on('connection', (socket) => {
            console.log('Socket connected')

            socket.on('joinRoom', (roomId) => {
                console.log('joined the room')
                let gotRoomId = roomId
                socket.join(roomId)
            })

            socket.on('addTeam', (data) => {
                console.log('addtem')
                console.log(data)
                chaves.set(data.chave, data.teamName)
                this.addTeam(data.roomId, data.teamName, data.chave)
            })

            socket.on('disconnect', () => {
                console.log('Socket diconnected')
            })
        })
    }

    addTeam(roomId, teamName, chave) {
        this.io.to(roomId).emit('teamAdded', {teamName: teamName, chave: chave})
    }

}