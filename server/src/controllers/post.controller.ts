import { postService } from '../services/post.service';
import { asyncHandler } from '../utils/async-handler';

export const postController = {
    findAll: asyncHandler(async (req, res) => {
        const posts = await postService.findAll();
        res.status(200).json({ Posts: posts });
    }),

    findById: asyncHandler(async (req, res) => {
        const post = await postService.findById(req.params.id);
        res.status(200).json({ Post: post });
    }),

    create: asyncHandler(async (req, res) => {
        const post = await postService.create(req.body);
        res.status(201).json({ message: 'Post created successfully.', Post: post });
    }),

    update: asyncHandler(async (req, res) => {
        const post = await postService.update(req.params.id, req.body);
        res.status(200).json({ message: 'Data updated successfully.', Post: post });
    }),

    remove: asyncHandler(async (req, res) => {
        await postService.remove(req.params.id);
        res.status(200).json({ message: 'Deletion completed successfully.' });
    }),
};
