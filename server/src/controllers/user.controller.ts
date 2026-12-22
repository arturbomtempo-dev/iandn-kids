import { userService } from '../services/user.service';
import { asyncHandler } from '../utils/async-handler';

export const userController = {
    findAll: asyncHandler(async (req, res) => {
        const users = await userService.findAll();
        res.status(200).json({ Users: users });
    }),

    findById: asyncHandler(async (req, res) => {
        const user = await userService.findById(req.params.id);
        res.status(200).json({ User: user });
    }),

    create: asyncHandler(async (req, res) => {
        const user = await userService.create(req.body);
        res.status(201).json({ message: 'User created successfully.', User: user });
    }),

    update: asyncHandler(async (req, res) => {
        const user = await userService.update(req.params.id, req.body);
        res.status(200).json({ message: 'Data updated successfully.', User: user });
    }),

    remove: asyncHandler(async (req, res) => {
        await userService.remove(req.params.id);
        res.status(200).json({ message: 'Deletion completed successfully.' });
    }),
};
