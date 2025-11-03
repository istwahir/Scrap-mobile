import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

export const getDropoffs = asyncHandler(async (req: Request, res: Response) => {
  // TODO: return nearby dropoff points (geospatial query)
  res.json({ message: 'Dropoff list (stub)' });
});

export const createRequest = asyncHandler(async (req: Request, res: Response) => {
  // Accept form-data or JSON
  res.status(201).json({ message: 'Request created (stub)' });
});

export const getUserRequests = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'User requests (stub)' });
});

export const cancelRequest = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Request cancelled (stub)' });
});

export const getRewards = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Rewards (stub)' });
});

export const redeemReward = asyncHandler(async (req: Request, res: Response) => {
  res.json({ message: 'Redeem reward (stub)' });
});
