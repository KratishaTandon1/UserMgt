"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const User_1 = require("../models/User");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
// Protected routes
router.get('/', (0, auth_middleware_1.authorizeRoles)(User_1.Role.ADMIN, User_1.Role.MANAGER), user_controller_1.getUsers);
router.get('/:id', user_controller_1.getUserById);
router.post('/', (0, auth_middleware_1.authorizeRoles)(User_1.Role.ADMIN), user_controller_1.createUser);
router.put('/:id', user_controller_1.updateUser);
router.delete('/:id', (0, auth_middleware_1.authorizeRoles)(User_1.Role.ADMIN), user_controller_1.deleteUser);
exports.default = router;
//# sourceMappingURL=user.routes.js.map