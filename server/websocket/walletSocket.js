let walletIo = null;

export const walletSocket = (io) => {
  walletIo = io;

  io.on("connection", (socket) => {
    socket.on("join-wallet", (userId) => {
      if (userId) {
        const room = userId.toString();
        socket.join(room);
        console.log(`User ${room} joined their private wallet room.`);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected from wallet socket");
    });
  });
};

export const sendBalanceUpdate = (userId, newBalance) => {
  if (walletIo && userId != null && newBalance != null) {
    const room = userId.toString();
    walletIo.to(room).emit("wallet-update", {
      balance: newBalance,
      message: "Balance updated successfully!",
      timestamp: new Date(),
    });
    console.log(`Real-time balance update sent to User: ${room}`);
  } else {
    console.error("Socket.io not initialized or invalid data in walletSocket");
  }
};
