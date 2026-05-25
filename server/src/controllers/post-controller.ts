import { Request, Response } from 'express';
import { PostInterface } from '../interfaces/post-interface';
import {
    createPostService,
    deletePostService,
    findAllPostsService,
    findPostByIdService,
    updatePostService,
} from '../services/post-service';
import { validatePostData } from '../validators/post-validator';
import { handleErrorResponse } from '../middlewares/response-middleware';
import { requireObjectId } from '../utils/request-utils';

export const findAllPostsController = async (req: Request, res: Response) => {
    try {
        const posts = await findAllPostsService();

        res.status(200).json({
            Posts: posts,
        });
    } catch (error) {
        handleErrorResponse(res, error);
    }
};

export const findPostByIdController = async (req: Request, res: Response) => {
    try {
        const postId = requireObjectId(req.params.id, 'id');

        const post = await findPostByIdService(postId);

        res.status(200).json({
            Post: post,
        });
    } catch (error) {
        handleErrorResponse(res, error, 'displaying the post');
    }
};

export const createPostController = async (req: Request, res: Response) => {
    try {
        const postData = req.body as PostInterface;

        validatePostData(postData);

        const createdPost = await createPostService(postData);

        res.status(201).json({
            message: 'Post created successfully.',
            Post: createdPost,
        });
    } catch (error) {
        handleErrorResponse(res, error);
    }
};

export const updatePostController = async (req: Request, res: Response) => {
    try {
        const postId = requireObjectId(req.params.id, 'id');
        const postData = req.body as PostInterface;

        validatePostData(postData);

        const updatedPost = await updatePostService(postId, postData);

        res.status(200).json({
            message: 'Data updated successfully.',
            Post: updatedPost,
        });
    } catch (error) {
        handleErrorResponse(res, error, 'updating post data');
    }
};

export const deletePostController = async (req: Request, res: Response) => {
    try {
        const postId = requireObjectId(req.params.id, 'id');

        await deletePostService(postId);

        res.status(200).json({
            message: 'Deletion completed successfully.',
        });
    } catch (error) {
        handleErrorResponse(res, error, 'deleting the post');
    }
};
