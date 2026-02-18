import express from 'express';
import {
    getAllContacts,
    getAddForm,
    createContact,
    getEditForm,
    updateContact,
    deleteContact,
    apiGetAllContacts,
    apiCreateContact,
    apiUpdateContact,
    apiDeleteContact
} from '../controller/contactController.js';
import { contactValidation, validate } from '../middleware/validate.js';
import { upload } from '../middleware/cloudinary.js';

const router = express.Router();

router.get('/', getAllContacts);
router.get('/add', getAddForm);
router.post('/add', upload.single('photo'), contactValidation, validate, createContact);
router.get('/edit/:id', getEditForm);
router.post('/update/:id', upload.single('photo'), contactValidation, validate, updateContact);
router.get('/delete/:id', deleteContact);


router.get('/api', apiGetAllContacts);
router.post('/api', upload.single('photo'), contactValidation, validate, apiCreateContact);
router.put('/api/:id', upload.single('photo'), contactValidation, validate, apiUpdateContact);
router.delete('/api/:id', apiDeleteContact);

export default router;