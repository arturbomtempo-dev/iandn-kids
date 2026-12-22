import { notFoundError } from '../errors/http-error';
import { contactRepository } from '../repositories/contact.repository';
import { ContactInput } from '../validators/contact.validator';

const ensureExists = <T>(contact: T | null): T => {
    if (!contact) {
        throw notFoundError('Contact');
    }

    return contact;
};

export const contactService = {
    findAll: () => contactRepository.findAll(),
    findById: async (id: string) => ensureExists(await contactRepository.findById(id)),
    create: (data: ContactInput) => contactRepository.create(data),
    update: async (id: string, data: ContactInput) =>
        ensureExists(await contactRepository.update(id, data)),
    remove: async (id: string) => ensureExists(await contactRepository.remove(id)),
};
