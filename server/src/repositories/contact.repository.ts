import { Contact } from '../models/contact.model';
import { ContactInput } from '../validators/contact.validator';

const updateOptions = { new: true, runValidators: true };

export const contactRepository = {
    findAll: () => Contact.find(),
    findById: (id: string) => Contact.findById(id),
    create: (data: ContactInput) => Contact.create(data),
    update: (id: string, data: ContactInput) => Contact.findByIdAndUpdate(id, data, updateOptions),
    remove: (id: string) => Contact.findByIdAndDelete(id),
};
