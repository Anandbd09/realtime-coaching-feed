import { Server as HttpServer } from "http";
import { Server as SocketIOServer, Socket } from "socket.io";
import { logger } from "../utils/logger";

let io: SocketIOServer | null = null;

export const initSocket = (httpServer: HttpServer): SocketIOServer => {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:3000",
      methods: ["GET", "POST"],
      credentials: true,
    },
    pingTimeout: 60000,
    pingInterval: 25000,
    transports: ["websocket", "polling"],
  });

  io.on("connection", (socket: Socket) => {
    logger.info(`🔌 Socket connected: ${socket.id} | Total: ${io!.engine.clientsCount}`);

    socket.on("disconnect", (reason) => {
      logger.info(`🔌 Socket disconnected: ${socket.id} | Reason: ${reason}`);
    });

    socket.on("error", (err) => {
      logger.error(`Socket error on ${socket.id}:`, err);
    });
  });

  return io;
};

export const getIO = (): SocketIOServer => {
  if (!io) throw new Error("Socket.IO not initialized");
  return io;
};

export const emitFeedCreated = (feed: object): void => {
  if (!io) {
    logger.warn("Socket.IO not initialized — cannot emit new-feed");
    return;
  }
  io.emit("new-feed", feed);
  logger.info(`📡 Emitted "new-feed" to ${io.engine.clientsCount} clients`);
};
