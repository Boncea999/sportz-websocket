import { WebSocketServer } from 'ws';
const wss=new WebSocketServer({port:3000});

wss.on('connection',(socket,request)=>{
    const ip=request.socket.remoteAddress;
    console.log('Client conectat!', ip);
    socket.on('message',(rawData)=>{
        const message=rawData.toString();
        console.log({rawData});
        wss.clients.forEach((client)=>{
            if(client.readyState===1) client.send(`Server broadcast: ${message}`);
        })
    });
    socket.on('error',(err)=>{
        console.error(`Error: ${err.message}:${ip}`);
    })
    socket.on('close',()=>{
        console.log('Client disconnected');
    })
});
console.log("WebSocket Server is live on ws://localhost:3000");