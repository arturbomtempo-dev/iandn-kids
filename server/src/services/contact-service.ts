import { ContactInterface } from '../interfaces/contact-interface';
import { HttpError } from '../errors/http-error';
import {
    createContactRepository,
    deleteContactRepository,
    findAllContactsRepository,
    findContactByIdRepository,
    updateContactRepository,
} from '../repositories/contact-repository';
import { rethrowServiceError } from '../utils/service-error';

export const findAllContactsService = async () => {
    try {
        return await findAllContactsRepository();
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving all contacts.');
    }
};

export const findContactByIdService = async (contactId: string) => {
    try {
        if (!contactId.trim()) {
            throw new HttpError(400, 'The contact ID was not provided.');
        }

        const contact = await findContactByIdRepository(contactId);

        if (!contact) {
            throw new HttpError(404, 'Contact not found.');
        }

        return contact;
    } catch (error) {
        rethrowServiceError(error, 'Error retrieving contact by ID.');
    }
};

export const createContactService = async (contactData: ContactInterface) => {
    try {
        return await createContactRepository(contactData);
    } catch (error) {
        rethrowServiceError(error, 'Error creating contact.');
    }
};

export const updateContactService = async (
    contactId: string,
    contactData: Partial<ContactInterface>
) => {
    try {
        const updatedContact = await updateContactRepository(
            contactId,
            contactData
        );

        if (!updatedContact) {
            throw new HttpError(404, 'Contact not found.');
        }

        return updatedContact;
    } catch (error) {
        rethrowServiceError(error, 'Error updating contact.');
    }
};

export const deleteContactService = async (contactId: string) => {
    try {
        const deletedContact = await deleteContactRepository(contactId);

        if (!deletedContact) {
            throw new HttpError(404, 'Contact not found.');
        }

        return deletedContact;
    } catch (error) {
        rethrowServiceError(error, 'Error deleting contact.');
    }
};
