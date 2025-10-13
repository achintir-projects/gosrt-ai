import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { Server as SocketIOServer } from 'socket.io';
import { PrismaClient } from '@prisma/client';

// Initialize Prisma client with production configuration
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
  errorFormat: 'minimal',
});

// Initialize Next.js app
const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || '0.0.0.0';
const port = parseInt(process.env.PORT || '8080', 10);

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

// Initialize HTTP server
const server = createServer(async (req, res) => {
  try {
    // Parse URL
    const parsedUrl = parse(req.url!, true);
    
    // Add security headers
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    
    // Handle Next.js request
    await handler(req, res);
  } catch (error) {
    console.error('Server error:', error);
    res.statusCode = 500;
    res.end('Internal Server Error');
  }
});

// Initialize Socket.IO server
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.NEXTAUTH_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
  transports: ['websocket', 'polling'],
  maxHttpBufferSize: 1e8, // 100MB
  pingTimeout: 60000,
  pingInterval: 25000,
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Handle client identification
  socket.on('client-identify', (data) => {
    console.log('Client identified:', data);
    socket.join(data.room || 'default');
  });
  
  // Handle DSL rule updates
  socket.on('dsl-rule-update', async (data) => {
    try {
      // Broadcast to all clients in the room
      io.to(data.room || 'default').emit('dsl-rule-updated', {
        id: data.id,
        timestamp: new Date().toISOString(),
        message: 'DSL rule updated successfully'
      });
      
      console.log('DSL rule update broadcast:', data);
    } catch (error) {
      console.error('Error handling DSL rule update:', error);
      socket.emit('error', { message: 'Failed to process DSL rule update' });
    }
  });
  
  // Handle compliance checks
  socket.on('compliance-check', async (data) => {
    try {
      // Process compliance check
      const result = {
        id: data.id,
        status: 'processing',
        timestamp: new Date().toISOString(),
        message: 'Compliance check initiated'
      };
      
      socket.emit('compliance-check-started', result);
      
      // Simulate processing (replace with actual compliance check logic)
      setTimeout(() => {
        const completedResult = {
          ...result,
          status: 'completed',
          score: Math.random() * 100,
          details: {
            rulesChecked: Math.floor(Math.random() * 50) + 10,
            violations: Math.floor(Math.random() * 5),
            recommendations: Math.floor(Math.random() * 10) + 1
          }
        };
        
        socket.emit('compliance-check-completed', completedResult);
      }, 3000);
      
    } catch (error) {
      console.error('Error handling compliance check:', error);
      socket.emit('error', { message: 'Failed to process compliance check' });
    }
  });
  
  // Handle risk signal submissions
  socket.on('risk-signal-submit', async (data) => {
    try {
      // Process risk signal
      const result = {
        id: data.id,
        status: 'received',
        timestamp: new Date().toISOString(),
        message: 'Risk signal received and processing'
      };
      
      socket.emit('risk-signal-processed', result);
      
      // Broadcast to monitoring clients
      io.to('monitoring').emit('new-risk-signal', {
        ...result,
        severity: data.severity,
        category: data.category
      });
      
    } catch (error) {
      console.error('Error handling risk signal:', error);
      socket.emit('error', { message: 'Failed to process risk signal' });
    }
  });
  
  // Handle regulatory feed updates
  socket.on('regulatory-feed-update', async (data) => {
    try {
      // Process regulatory feed update
      const result = {
        id: data.id,
        status: 'processing',
        timestamp: new Date().toISOString(),
        message: 'Regulatory feed update processing'
      };
      
      socket.emit('regulatory-feed-processing', result);
      
      // Simulate processing (replace with actual feed processing logic)
      setTimeout(() => {
        const completedResult = {
          ...result,
          status: 'completed',
          updatesProcessed: Math.floor(Math.random() * 20) + 5,
          newRegulations: Math.floor(Math.random() * 3) + 1
        };
        
        socket.emit('regulatory-feed-completed', completedResult);
      }, 5000);
      
    } catch (error) {
      console.error('Error handling regulatory feed update:', error);
      socket.emit('error', { message: 'Failed to process regulatory feed update' });
    }
  });
  
  // Handle disconnection
  socket.on('disconnect', (reason) => {
    console.log('Client disconnected:', socket.id, reason);
  });
  
  // Handle errors
  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

// Unhandled promise rejection
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Uncaught exception
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Start server
app.prepare().then(() => {
  server.listen(port, () => {
    console.log(`Server listening on http://${hostname}:${port}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Database URL: ${process.env.DATABASE_URL ? 'Configured' : 'Not configured'}`);
    console.log(`Redis URL: ${process.env.REDIS_URL ? 'Configured' : 'Not configured'}`);
  });
});

export { prisma, io };