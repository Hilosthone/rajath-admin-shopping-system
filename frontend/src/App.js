// import React, { useEffect, useState } from 'react'
// import { io } from 'socket.io-client'
// import toast, { Toaster } from 'react-hot-toast'

// // Connect to the backend port
// const socket = io('http://localhost:4000')

// function App() {
//   const [orders, setOrders] = useState([])

//   // Function to simulate an order (For testing purposes)
//   const simulateOrder = async () => {
//     await fetch('http://localhost:4000/place-order', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         item: 'Special Pizza',
//         customer: 'Rajath',
//       }),
//     })
//   }

//   useEffect(() => {
//     // Listen for the 'new_order_received' event from the server
//     socket.on('new_order_received', (data) => {
//       // 1. Play Sound (Mixkit public alert sound)
//       const audio = new Audio(
//         'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
//       )
//       audio
//         .play()
//         .catch((err) =>
//           console.log('Click anywhere on the page first to enable audio!')
//         )

//       // 2. Show Toast Notification
//       toast.success(`🍕 New Order: ${data.item} for ${data.customer}!`, {
//         duration: 5000,
//         position: 'top-right',
//         icon: '🔔',
//         style: {
//           borderRadius: '10px',
//           background: '#333',
//           color: '#fff',
//         },
//       })

//       // 3. Update the UI list
//       setOrders((prevOrders) => [data, ...prevOrders])
//     })

//     return () => socket.off('new_order_received')
//   }, [])

//   return (
//     <div style={containerStyle}>
//       <Toaster />
//       <header style={headerStyle}>
//         <h1>Rajath-Shopping Admin Dashboard</h1>
//         <button onClick={simulateOrder} style={buttonStyle}>
//           🚀 Simulate New Order
//         </button>
//       </header>

//       <div style={contentStyle}>
//         <h3>Live Order Feed</h3>
//         {orders.length === 0 ? (
//           <p style={{ color: '#888' }}>Waiting for orders...</p>
//         ) : (
//           orders.map((order) => (
//             <div key={order.id} style={cardStyle}>
//               <div>
//                 <strong>{order.item}</strong>
//                 <br />
//                 <span style={{ fontSize: '0.9rem', color: '#555' }}>
//                   Ordered by: {order.customer}
//                 </span>
//               </div>
//               <div style={{ color: '#007bff', fontWeight: 'bold' }}>
//                 {order.time}
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   )
// }

// // Simple Inline Styles
// const containerStyle = {
//   padding: '20px',
//   fontFamily: 'Segoe UI, sans-serif',
//   backgroundColor: '#f4f7f6',
//   minHeight: '100vh',
// }
// const headerStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   borderBottom: '2px solid #ddd',
//   paddingBottom: '10px',
// }
// const buttonStyle = {
//   padding: '10px 20px',
//   backgroundColor: '#28a745',
//   color: 'white',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer',
//   fontWeight: 'bold',
// }
// const contentStyle = { marginTop: '20px' }
// const cardStyle = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   backgroundColor: '#fff',
//   padding: '15px',
//   marginBottom: '10px',
//   borderRadius: '8px',
//   boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
// }

// export default App

import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import toast, { Toaster } from 'react-hot-toast'

// During development, this looks at localhost.
// In production, it will wait for a real server URL.
const socket = io('http://localhost:4000', { autoConnect: true })

function App() {
  const [orders, setOrders] = useState([])

  // This function works both with a backend AND as a standalone demo for Netlify
  const simulateOrder = async () => {
    const newOrder = {
      id: Date.now(),
      item: 'Special Pizza',
      customer: 'Rajath',
      time: new Date().toLocaleTimeString(),
    }

    try {
      // Try to send to real backend
      await fetch('http://localhost:4000/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder),
      })
    } catch (error) {
      console.log('Backend not detected, running in Demo Mode.')
      // Manually trigger the notification logic if backend is offline
      handleNotification(newOrder)
    }
  }

  const handleNotification = (data) => {
    // 1. Play Sound
    const audio = new Audio(
      'https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'
    )
    audio.play().catch(() => console.log('Click page first to enable sound!'))

    // 2. Show Toast
    toast.success(`🍕 New Order: ${data.item} for ${data.customer}!`, {
      duration: 5000,
      position: 'top-right',
      icon: '🔔',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    })

    // 3. Update UI
    setOrders((prev) => [data, ...prev])
  }

  useEffect(() => {
    socket.on('new_order_received', (data) => {
      handleNotification(data)
    })
    return () => socket.off('new_order_received')
  }, [])

  return (
    <div style={containerStyle}>
      <Toaster />
      <header style={headerStyle}>
        <div>
          <h1 style={{ margin: 0 }}>Rajath-Shopping</h1>
          <p style={{ margin: 0, color: '#666' }}>Admin Dashboard</p>
        </div>
        <button onClick={simulateOrder} style={buttonStyle}>
          🚀 Simulate New Order
        </button>
      </header>

      <div style={contentStyle}>
        <h3>Live Order Feed</h3>
        {orders.length === 0 ? (
          <div style={emptyStyle}>
            No orders yet. Click the green button to test!
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} style={cardStyle}>
              <div>
                <strong>{order.item}</strong>
                <br />
                <span style={{ fontSize: '0.9rem', color: '#555' }}>
                  Customer: {order.customer}
                </span>
              </div>
              <div style={{ color: '#007bff', fontWeight: 'bold' }}>
                {order.time}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// Styles
const containerStyle = {
  padding: '20px',
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#f4f7f6',
  minHeight: '100vh',
}
const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '2px solid #ddd',
  paddingBottom: '15px',
}
const buttonStyle = {
  padding: '12px 24px',
  backgroundColor: '#28a745',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1rem',
}
const contentStyle = { marginTop: '20px' }
const emptyStyle = {
  padding: '40px',
  textAlign: 'center',
  color: '#888',
  border: '2px dashed #ccc',
  borderRadius: '10px',
}
const cardStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#fff',
  padding: '15px',
  marginBottom: '10px',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
}

export default App
