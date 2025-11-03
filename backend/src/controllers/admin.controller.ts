import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

export const dashboard = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Admin dashboard (stub)' });
});

export const getCollectors = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Collectors list (stub)' });
});

export const updateCollector = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Collector status updated (stub)' });
});

export const getRequests = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'All requests (stub)' });
});

export const getDropoffs = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Dropoffs (stub)' });
});

export const createOrUpdateDropoff = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Dropoff created/updated (stub)' });
});

export const getRewards = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Rewards admin (stub)' });
});

export const getReports = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Reports (stub)' });
});

export const getTrends = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Trends (stub)' });
});
