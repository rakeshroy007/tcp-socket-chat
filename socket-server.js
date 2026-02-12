import net from "node:net"


const clients = []
const server = net.createServer((socket) => {
    console.log("Client Connected.")

    clients.push(socket)

    socket.username = `Client-${clients.length}`;

    console.log(`Total connected clients: ${clients.length}`)

    socket.write(
                    "Welcome to Coders TCP Chat! \r\n" + 
                    "Type your message and press Enter to broadcast. \r\n"
                );

    let buffer = "" ;

    socket.on('data', (chunk) => {
        buffer += chunk.toString();

        // Check if user pressed Enter
        if(buffer.includes("\n")) {
            const message = buffer.trim();   // remove \r\n

            clients.forEach((client) => {
                client.write(`${socket.username}: ${message} \r\n`);
            })

            buffer = "";  // reset for next message
        }
    })

    socket.on('close', () => {
        const index = clients.indexOf(socket);

        if(index !== -1) {
            clients.splice(index, 1);
        }

        console.log(`${socket.username} disconnected.`);
        console.log(`Total connected clients: ${clients.length}`);
    })

    socket.on('error', (err) => {
        console.log("Error: ", err);
    })

})

server.listen(1337, () => {
    console.log("Server listing on port 1337");
})