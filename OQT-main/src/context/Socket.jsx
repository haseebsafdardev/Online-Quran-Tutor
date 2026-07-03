import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { io } from "socket.io-client";
import { SOCKET_URL } from "../config";
import { useAuth } from "./auth";

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();

  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  // =========================
  // CONNECT SOCKET
  // =========================
  const connectSocket = useCallback(() => {
    try {
      // Prevent duplicate connections
      if (socket?.connected) return;

      const newSocket = io(SOCKET_URL, {
        autoConnect: true,

        // Better connection handling
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,

        // Allow both polling + websocket
        transports: ["websocket", "polling"],

        withCredentials: false,
      });

      // =========================
      // CONNECT SUCCESS
      // =========================
      newSocket.on("connect", () => {
        console.log("✅ Socket Connected:", newSocket.id);

        setConnected(true);

        // Send user data
        newSocket.emit("user-connected", {
          socketid: newSocket.id,
          user,
        });
      });

      // =========================
      // CONNECT ERROR
      // =========================
      newSocket.on("connect_error", (err) => {
        console.log("❌ Socket Connection Error:", err.message);
      });

      // =========================
      // DISCONNECT
      // =========================
      newSocket.on("disconnect", (reason) => {
        console.log("⚠ Socket Disconnected:", reason);
        setConnected(false);
      });

      // =========================
      // ACTIVE USERS LIST
      // =========================
      newSocket.on("user-connected-list", (data) => {
        console.log("👥 Active Users:", data);
      });

      setSocket(newSocket);
    } catch (error) {
      console.log("Socket Initialization Error:", error);
    }
  }, [user, socket]);

  // =========================
  // INITIALIZE SOCKET
  // =========================
  useEffect(() => {
    // Only connect if URL exists
    if (!SOCKET_URL) {
      console.log("❌ SOCKET_URL Missing");
      return;
    }

    connectSocket();

    return () => {
      if (socket) {
        socket.disconnect();
        console.log("🔌 Socket Cleaned Up");
      }
    };
  }, []);

  return (
    <SocketContext.Provider
      value={{
        socket,
        connected,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================
export const useSocket = () => useContext(SocketContext);