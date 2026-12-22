import { contactService } from '../services/contact.service';
import { asyncHandler } from '../utils/async-handler';

export const contactController = {
    findAll: asyncHandler(async (req, res) => {
        const contacts = await contactService.findAll();
        res.status(200).json({ Contacts: contacts });
    }),

    findById: asyncHandler(async (req, res) => {
        const contact = await contactService.findById(req.params.id);
        res.status(200).json({ Contact: contact });
    }),

    create: asyncHandler(async (req, res) => {
        const contact = await contactService.create(req.body);
        res.status(201).json({ message: 'Contact created successfully.', Contact: contact });
    }),

    update: asyncHandler(async (req, res) => {
        const contact = await contactService.update(req.params.id, req.body);
        res.status(200).json({ message: 'Data updated successfully.', Contact: contact });
    }),

    remove: asyncHandler(async (req, res) => {
        await contactService.remove(req.params.id);
        res.status(200).json({ message: 'Deletion completed successfully.' });
    }),
};
