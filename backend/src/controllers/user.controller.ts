import { Response } from 'express';
import bcrypt from 'bcrypt';
import User, { Role } from '../models/User';
import { AuthRequest } from '../types/express';

export const getUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;
    const role = req.query.role as string;
    const status = req.query.status as string;

    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 })
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');

    const total = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getUserById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');
    
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Role checks
    if (req.user?.role === Role.USER && req.user.userId !== req.params.id) {
       res.status(403).json({ message: 'Cannot view other user profiles' });
       return;
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const createUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, password, role, status } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: 'Email already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password || 'Password123!', 10); // default password if not provided

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || Role.USER,
      status,
      createdBy: req.user?.userId
    });

    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const updateUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const updates = { ...req.body, updatedBy: req.user?.userId };
    
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const userToUpdate = await User.findById(req.params.id);
    if (!userToUpdate) {
       res.status(404).json({ message: 'User not found' });
       return;
    }

    // Role-based restrictions
    if (req.user?.role === Role.USER) {
      if (req.user.userId !== req.params.id) {
        res.status(403).json({ message: 'Cannot edit other users' });
        return;
      }
      delete updates.role; // users cannot change their role
      delete updates.status; 
    }

    if (req.user?.role === Role.MANAGER) {
      if (userToUpdate.role === Role.ADMIN) {
        res.status(403).json({ message: 'Managers cannot edit admins' });
        return;
      }
      if (updates.role === Role.ADMIN) {
        res.status(403).json({ message: 'Managers cannot promote to admin' });
        return;
      }
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted completely' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
