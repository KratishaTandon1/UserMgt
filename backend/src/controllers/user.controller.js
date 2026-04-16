"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getUsers = void 0;
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const User_1 = __importStar(require("../models/User"));
const express_2 = require("../types/express");
const getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search;
        const role = req.query.role;
        const status = req.query.status;
        const query = {};
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }
        if (role)
            query.role = role;
        if (status)
            query.status = status;
        const users = await User_1.default.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 })
            .populate('createdBy', 'name')
            .populate('updatedBy', 'name');
        const total = await User_1.default.countDocuments(query);
        res.json({
            users,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
exports.getUsers = getUsers;
const getUserById = async (req, res) => {
    try {
        const user = await User_1.default.findById(req.params.id)
            .populate('createdBy', 'name')
            .populate('updatedBy', 'name');
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        // Role checks
        if (req.user?.role === User_1.Role.USER && req.user.userId !== req.params.id) {
            res.status(403).json({ message: 'Cannot view other user profiles' });
            return;
        }
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
exports.getUserById = getUserById;
const createUser = async (req, res) => {
    try {
        const { name, email, password, role, status } = req.body;
        const existingUser = await User_1.default.findOne({ email });
        if (existingUser) {
            res.status(400).json({ message: 'Email already exists' });
            return;
        }
        const hashedPassword = await bcrypt_1.default.hash(password || 'Password123!', 10); // default password if not provided
        const newUser = new User_1.default({
            name,
            email,
            password: hashedPassword,
            role: role || User_1.Role.USER,
            status,
            createdBy: req.user?.userId
        });
        await newUser.save();
        res.status(201).json(newUser);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
exports.createUser = createUser;
const updateUser = async (req, res) => {
    try {
        const updates = { ...req.body, updatedBy: req.user?.userId };
        if (updates.password) {
            updates.password = await bcrypt_1.default.hash(updates.password, 10);
        }
        const userToUpdate = await User_1.default.findById(req.params.id);
        if (!userToUpdate) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        // Role-based restrictions
        if (req.user?.role === User_1.Role.USER) {
            if (req.user.userId !== req.params.id) {
                res.status(403).json({ message: 'Cannot edit other users' });
                return;
            }
            delete updates.role; // users cannot change their role
            delete updates.status;
        }
        if (req.user?.role === User_1.Role.MANAGER) {
            if (userToUpdate.role === User_1.Role.ADMIN) {
                res.status(403).json({ message: 'Managers cannot edit admins' });
                return;
            }
            if (updates.role === User_1.Role.ADMIN) {
                res.status(403).json({ message: 'Managers cannot promote to admin' });
                return;
            }
        }
        const updatedUser = await User_1.default.findByIdAndUpdate(req.params.id, updates, { new: true });
        res.json(updatedUser);
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const user = await User_1.default.findById(req.params.id);
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        await User_1.default.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted completely' });
    }
    catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=user.controller.js.map