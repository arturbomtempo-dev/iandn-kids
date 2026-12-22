import { notFoundError } from '../errors/http-error';
import { postRepository } from '../repositories/post.repository';
import { PostInput } from '../validators/post.validator';

const ensureExists = <T>(post: T | null): T => {
    if (!post) {
        throw notFoundError('Post');
    }

    return post;
};

export const postService = {
    findAll: () => postRepository.findAll(),
    findById: async (id: string) => ensureExists(await postRepository.findById(id)),
    create: (data: PostInput) => postRepository.create(data),
    update: async (id: string, data: PostInput) =>
        ensureExists(await postRepository.update(id, data)),
    remove: async (id: string) => ensureExists(await postRepository.remove(id)),
};
