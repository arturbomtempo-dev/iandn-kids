import { Post } from '../models/post.model';
import { PostInput } from '../validators/post.validator';

const updateOptions = { new: true, runValidators: true };

export const postRepository = {
    findAll: () => Post.find(),
    findById: (id: string) => Post.findById(id),
    create: (data: PostInput) => Post.create(data),
    update: (id: string, data: PostInput) => Post.findByIdAndUpdate(id, data, updateOptions),
    remove: (id: string) => Post.findByIdAndDelete(id),
};
