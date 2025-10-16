//1. import json server
const jsonServer = require('json-server')

//2. create a server 
const server = jsonServer.create()

//3. instance of server 
const middleware = jsonServer.defaults()

//4. router
const router = jsonServer.router('db.json')

//5. 
server.use(middleware)
server.use(router)

//6.gefault port
const PORT = 3000 || process.env.PORT

//7.listern the server
server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    
})