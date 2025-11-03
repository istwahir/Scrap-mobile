import { io, Socket } from 'socket.io-client';

const SOCKET_URL = __DEV__ 
  ? 'http://localhost:4000' 
  : 'https://api.kiamburecycling.com';

class SocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  // Connect to socket server
  connect(token: string): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        this.socket = io(SOCKET_URL, {
          auth: {
            token,
          },
          transports: ['websocket'],
          reconnection: true,
          reconnectionDelay: 1000,
          reconnectionAttempts: this.maxReconnectAttempts,
        });

        this.socket.on('connect', () => {
          console.log('Socket connected');
          this.reconnectAttempts = 0;
          resolve(true);
        });

        this.socket.on('connect_error', (error) => {
          console.error('Socket connection error:', error);
          this.reconnectAttempts++;
          
          if (this.reconnectAttempts >= this.maxReconnectAttempts) {
            resolve(false);
          }
        });

        this.socket.on('disconnect', (reason) => {
          console.log('Socket disconnected:', reason);
        });

        this.socket.on('error', (error) => {
          console.error('Socket error:', error);
        });
      } catch (error) {
        console.error('Error creating socket connection:', error);
        resolve(false);
      }
    });
  }

  // Disconnect from socket server
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Check if socket is connected
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  // Emit event to server
  emit(event: string, data?: any): void {
    if (this.socket && this.socket.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn('Socket not connected. Cannot emit event:', event);
    }
  }

  // Listen to events from server
  on(event: string, callback: (...args: any[]) => void): void {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  // Remove event listener
  off(event: string, callback?: (...args: any[]) => void): void {
    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
      } else {
        this.socket.off(event);
      }
    }
  }

  // Remove all listeners for an event
  removeAllListeners(event?: string): void {
    if (this.socket) {
      if (event) {
        this.socket.removeAllListeners(event);
      } else {
        this.socket.removeAllListeners();
      }
    }
  }

  // Collection request events
  
  // Join a request room (for real-time updates)
  joinRequestRoom(requestId: string): void {
    this.emit('request:join', { requestId });
  }

  // Leave a request room
  leaveRequestRoom(requestId: string): void {
    this.emit('request:leave', { requestId });
  }

  // Listen for request status updates
  onRequestStatusUpdate(callback: (data: {
    requestId: string;
    status: string;
    message?: string;
  }) => void): void {
    this.on('request:status-update', callback);
  }

  // Listen for collector assignment
  onCollectorAssigned(callback: (data: {
    requestId: string;
    collectorId: string;
    collectorName: string;
    eta?: number;
  }) => void): void {
    this.on('request:collector-assigned', callback);
  }

  // Collector location events
  
  // Update collector location (for collectors)
  updateCollectorLocation(latitude: number, longitude: number): void {
    this.emit('collector:location-update', {
      location: {
        coordinates: [longitude, latitude],
      },
      timestamp: new Date().toISOString(),
    });
  }

  // Subscribe to collector location updates (for citizens tracking)
  subscribeToCollectorLocation(collectorId: string): void {
    this.emit('collector:subscribe-location', { collectorId });
  }

  // Unsubscribe from collector location updates
  unsubscribeFromCollectorLocation(collectorId: string): void {
    this.emit('collector:unsubscribe-location', { collectorId });
  }

  // Listen for collector location updates
  onCollectorLocationUpdate(callback: (data: {
    collectorId: string;
    location: {
      coordinates: [number, number];
    };
    timestamp: string;
    eta?: number;
  }) => void): void {
    this.on('collector:location-update', callback);
  }

  // Notification events
  
  // Listen for new notifications
  onNotification(callback: (data: {
    id: string;
    title: string;
    body: string;
    type: string;
    data?: any;
  }) => void): void {
    this.on('notification:new', callback);
  }

  // Chat/messaging events
  
  // Send message
  sendMessage(requestId: string, message: string): void {
    this.emit('chat:message', {
      requestId,
      message,
      timestamp: new Date().toISOString(),
    });
  }

  // Listen for new messages
  onNewMessage(callback: (data: {
    requestId: string;
    senderId: string;
    senderName: string;
    message: string;
    timestamp: string;
  }) => void): void {
    this.on('chat:message', callback);
  }

  // System events
  
  // Listen for system alerts
  onSystemAlert(callback: (data: {
    type: 'maintenance' | 'update' | 'warning';
    message: string;
  }) => void): void {
    this.on('system:alert', callback);
  }

  // Collector-specific events
  
  // Listen for new job offers (for collectors)
  onNewJobOffer(callback: (data: {
    requestId: string;
    materials: string[];
    location: {
      address: string;
      distance: number;
    };
    estimatedPoints: number;
  }) => void): void {
    this.on('collector:new-job', callback);
  }

  // Accept job offer
  acceptJob(requestId: string): void {
    this.emit('collector:accept-job', { requestId });
  }

  // Reject job offer
  rejectJob(requestId: string, reason?: string): void {
    this.emit('collector:reject-job', { requestId, reason });
  }

  // Notify arrival at pickup location
  notifyArrival(requestId: string): void {
    this.emit('collector:arrived', { requestId });
  }

  // Complete collection
  completeJob(requestId: string, data: {
    actualWeight: number;
    materials: string[];
    photos?: string[];
  }): void {
    this.emit('collector:complete-job', {
      requestId,
      ...data,
    });
  }
}

export default new SocketService();
