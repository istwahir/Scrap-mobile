import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

export const applyCollector = asyncHandler(async (req: Request, res: Response) => {
  // TODO: handle application creation & document uploads
  res.status(201).json({ message: 'Collector application submitted (stub)' });
});

export const dashboard = asyncHandler(async (req: Request, res: Response) => {
  // TODO: return active jobs, earnings, nearby requests
  res.json({ message: 'Collector dashboard (stub)' });
});

export const acceptRequest = asyncHandler(async (req: Request, res: Response) => {
  // TODO: mark request assigned
  res.json({ message: 'Request accepted (stub)' });
});

export const declineRequest = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Request declined (stub)' });
});

export const completeCollection = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Collection completed (stub)' });
});

export const updateLocation = asyncHandler(async (req: Request, res: Response) => {
  // Accept { latitude, longitude }
  res.json({ message: 'Location updated (stub)' });
});

export const earnings = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Earnings history (stub)' });
});
