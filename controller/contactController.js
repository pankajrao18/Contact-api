import Contact from '../model/Contact.js';
import { cloudinary } from '../middleware/cloudinary.js';

export const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.render('index.ejs', { contacts });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

export const getAddForm = (req, res) => {
    res.render('add.ejs', { errors: [], oldData: {} });
};

export const createContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const photoData = req.file
            ? { url: req.file.path, public_id: req.file.filename }
            : {};

        await Contact.create({ name, email, phone, photo: photoData });
        res.redirect('/contacts');
    } catch (err) {
        res.status(400).send(err.message);
    }
};

export const getEditForm = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        res.render('edit.ejs', { contact, errors: [], oldData: {} });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

export const updateContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const contact = await Contact.findById(req.params.id);

        if (req.file && contact.photo.public_id) {
            await cloudinary.uploader.destroy(contact.photo.public_id);
        }

        const photoData = req.file
            ? { url: req.file.path, public_id: req.file.filename }
            : contact.photo;

        await Contact.findByIdAndUpdate(req.params.id, {
            name, email, phone, photo: photoData
        });

        res.redirect('/contacts');
    } catch (err) {
        res.status(400).send(err.message);
    }
};

export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (contact.photo.public_id) {
            await cloudinary.uploader.destroy(contact.photo.public_id);
        }

        await Contact.findByIdAndDelete(req.params.id);
        res.redirect('/contacts');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

export const apiGetAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

export const apiCreateContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const photoData = req.file
            ? { url: req.file.path, public_id: req.file.filename }
            : {};

        const contact = await Contact.create({ name, email, phone, photo: photoData });
        res.status(201).json({
            success: true,
            message: 'Contact is added!',
            data: contact
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

export const apiUpdateContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const contact = await Contact.findById(req.params.id);

        if (req.file && contact.photo.public_id) {
            await cloudinary.uploader.destroy(contact.photo.public_id);
        }

        const photoData = req.file
            ? { url: req.file.path, public_id: req.file.filename }
            : contact.photo;

        const updated = await Contact.findByIdAndUpdate(
            req.params.id,
            { name, email, phone, photo: photoData },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Contact is updated!',
            data: updated
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

export const apiDeleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (contact.photo.public_id) {
            await cloudinary.uploader.destroy(contact.photo.public_id);
        }

        await Contact.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success: true,
            message: 'Contact is deleted!'
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};