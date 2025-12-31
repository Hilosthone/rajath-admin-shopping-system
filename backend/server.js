// const express = require('express')
// const http = require('http')
// const { Server } = require('socket.io')
// const cors = require('cors')

// const app = express()
// app.use(cors())
// app.use(express.json())

// const server = http.createServer(app)
// const io = new Server(server, {
//   cors: { origin: 'http://localhost:3000' },
// })

// app.post('/place-order', (req, res) => {
//   const order = {
//     id: Date.now(),
//     item: req.body.item || 'Veg Burger',
//     customer: req.body.customer || 'Rajath',
//     time: new Date().toLocaleTimeString(),
//   }
//   io.emit('new_order_received', order)
//   res.status(200).json({ message: 'Order sent!', order })
// })

// server.listen(4000, () => console.log('Backend running on port 4000'))


const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: '*' }, // Allows connections from Netlify or Localhost
})

app.post('/place-order', (req, res) => {
  const order = {
    id: Date.now(),
    item: req.body.item || 'Veg Burger',
    customer: req.body.customer || 'Customer',
    time: new Date().toLocaleTimeString(),
  }

  io.emit('new_order_received', order)
  res.status(200).json({ message: 'Order emitted', order })
})

const PORT = process.env.PORT || 4000
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))