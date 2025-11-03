import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

import User from '../models/user.model';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, phone, password, role } = req.body;

  if (!email || !password || !name) {
    res.status(400).json({ message: 'Missing required fields' });
    return;
  }

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400).json({ message: 'Email already in use' });
    return;
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({ name, email, phone, password: hashed, role: role || 'citizen' });

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '30d' });

  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Missing credentials' });
    return;
  }

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '30d' });

  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  // For JWT, client should simply discard token; server-side invalidation not implemented here.
  res.json({ message: 'Logged out' });
});
