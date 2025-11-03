import { useCallback, useEffect, useRef, useState } from 'react';
import socketService from '../services/socket.service';
import { useAppSelector } from '../store/hooks';

export function useSocket() {
  const { token } = useAppSelector((state) => state.auth);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasInitialized = useRef(false);

  // Connect to socket
  const connect = useCallback(async () => {
    if (!token) {
      setError('Authentication token required');
      return { success: false, error: 'No token' };
    }

    try {
      const success = await socketService.connect(token);
      setIsConnected(success);
      setError(null);
      return { success };
    } catch (err: any) {
      setError(err.message || 'Connection failed');
      setIsConnected(false);
      return { success: false, error: err.message };
    }
  }, [token]);

  // Disconnect from socket
  const disconnect = useCallback(() => {
    socketService.disconnect();
    setIsConnected(false);
    setError(null);
  }, []);

  // Join request room
  const joinRequestRoom = useCallback((requestId: string) => {
    socketService.joinRequestRoom(requestId);
  }, []);

  // Leave request room
  const leaveRequestRoom = useCallback((requestId: string) => {
    socketService.leaveRequestRoom(requestId);
  }, []);

  // Subscribe to request status updates
  const onRequestStatusUpdate = useCallback((callback: (data: any) => void) => {
    socketService.onRequestStatusUpdate(callback);
    return () => socketService.off('request:statusUpdate');
  }, []);

  // Subscribe to collector assignment
  const onCollectorAssigned = useCallback((callback: (data: any) => void) => {
    socketService.onCollectorAssigned(callback);
    return () => socketService.off('request:collectorAssigned');
  }, []);

  // Subscribe to collector location updates
  const onCollectorLocationUpdate = useCallback((callback: (data: any) => void) => {
    socketService.onCollectorLocationUpdate(callback);
    return () => socketService.off('collector:locationUpdate');
  }, []);

  // Subscribe/unsubscribe to collector location
  const subscribeToCollectorLocation = useCallback((requestId: string) => {
    socketService.subscribeToCollectorLocation(requestId);
  }, []);

  const unsubscribeFromCollectorLocation = useCallback((requestId: string) => {
    socketService.unsubscribeFromCollectorLocation(requestId);
  }, []);

  // Subscribe to notifications
  const onNotification = useCallback((callback: (data: any) => void) => {
    socketService.onNotification(callback);
    return () => socketService.off('notification');
  }, []);

  // Send message
  const sendMessage = useCallback((requestId: string, message: string) => {
    socketService.sendMessage(requestId, message);
  }, []);

  // Subscribe to new messages
  const onNewMessage = useCallback((callback: (data: any) => void) => {
    socketService.onNewMessage(callback);
    return () => socketService.off('message:new');
  }, []);

  // Subscribe to system alerts
  const onSystemAlert = useCallback((callback: (data: any) => void) => {
    socketService.onSystemAlert(callback);
    return () => socketService.off('system:alert');
  }, []);

  // Collector-specific: Subscribe to new job offers
  const onNewJobOffer = useCallback((callback: (data: any) => void) => {
    socketService.onNewJobOffer(callback);
    return () => socketService.off('collector:newJob');
  }, []);

  // Collector-specific: Accept job
  const acceptJob = useCallback((requestId: string) => {
    socketService.acceptJob(requestId);
  }, []);

  // Collector-specific: Reject job
  const rejectJob = useCallback((requestId: string, reason?: string) => {
    socketService.rejectJob(requestId, reason);
  }, []);

  // Collector-specific: Notify arrival
  const notifyArrival = useCallback((requestId: string) => {
    socketService.notifyArrival(requestId);
  }, []);

  // Collector-specific: Complete job
  const completeJob = useCallback((requestId: string, data?: any) => {
    socketService.completeJob(requestId, data);
  }, []);

  // Update collector location
  const updateCollectorLocation = useCallback((location: { lat: number; lng: number }) => {
    socketService.updateCollectorLocation(location.lat, location.lng);
  }, []);

  // Generic emit
  const emit = useCallback((event: string, data?: any) => {
    socketService.emit(event, data);
  }, []);

  // Generic listener
  const on = useCallback((event: string, callback: (data: any) => void) => {
    socketService.on(event, callback);
    return () => socketService.off(event);
  }, []);

  // Auto-connect when token is available
  useEffect(() => {
    if (token && !hasInitialized.current) {
      hasInitialized.current = true;
      connect();
    }

    // Cleanup on unmount
    return () => {
      if (isConnected) {
        disconnect();
      }
    };
  }, [token]); // Only depend on token

  return {
    isConnected,
    error,
    connect,
    disconnect,
    joinRequestRoom,
    leaveRequestRoom,
    onRequestStatusUpdate,
    onCollectorAssigned,
    onCollectorLocationUpdate,
    subscribeToCollectorLocation,
    unsubscribeFromCollectorLocation,
    onNotification,
    sendMessage,
    onNewMessage,
    onSystemAlert,
    onNewJobOffer,
    acceptJob,
    rejectJob,
    notifyArrival,
    completeJob,
    updateCollectorLocation,
    emit,
    on,
  };
}
