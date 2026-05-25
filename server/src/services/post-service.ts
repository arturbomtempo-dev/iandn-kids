import { PostInterface } from '../interfaces/post-interface';
import { HttpError } from '../errors/http-error';
import {
    createPostRepository,
    deletePostRepository,
    findAllPostsRepository,
    findPostByIdRepository,
    updatePostRepository,
} from '../repositories/post-repositoy';
import { rethrowServiceError } from '../utils/service-error';

export const findAllPostsService = async () => {
    try {
        return await findAllPostsRepository();
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving all posts.');
    }
};

export const findPostByIdService = async (postId: string) => {
    try {
        if (!postId.trim()) {
            throw new HttpError(400, 'The post ID was not provided.');
        }

        const post = await findPostByIdRepository(postId);

        if (!post) {
            throw new HttpError(404, 'Post not found.');
        }

        return post;
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving post by ID.');
    }
};

export const createPostService = async (postData: PostInterface) => {
    try {
        return await createPostRepository(postData);
    } catch (error) {
        rethrowServiceError(error, 'Error creating post.');
    }
};

export const updatePostService = async (
    postId: string,
    postData: Partial<PostInterface>
) => {
    try {
        const updatedPost = await updatePostRepository(postId, postData);

        if (!updatedPost) {
            throw new HttpError(404, 'Post not found.');
        }

        return updatedPost;
    } catch (error) {
        rethrowServiceError(error, 'Error updating post.');
    }
};

export const deletePostService = async (postId: string) => {
    try {
        const deletedPost = await deletePostRepository(postId);

        if (!deletedPost) {
            throw new HttpError(404, 'Post not found.');
        }

        return deletedPost;
    } catch (error) {
        rethrowServiceError(error, 'Error deleting post.');
    }
};
