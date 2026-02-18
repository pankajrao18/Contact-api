import { body, validationResult } from 'express-validator';

export const contactValidation = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name should not be Empty!')
        .isLength({ min: 3 }).withMessage('Name contains minimum 3 characters.'),

    body('email')
        .trim()
        .notEmpty().withMessage('Email should not be Empty!')
        .isEmail().withMessage('Wirte valid Email address.'),

    body('phone')
        .trim()
        .notEmpty().withMessage('Phone no. should not be Empty!')
        .isMobilePhone('en-IN').withMessage('Give valid Indian phone number.')
        .isLength({ min: 10, max: 10 }).withMessage('Contains 10 digits only.')
];

export const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        if (req.originalUrl.includes('/api')) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(err => ({
                    field: err.path,
                    message: err.msg
                }))
            });
        }

        return res.status(400).render('add.ejs', {
            errors: errors.array(),
            oldData: req.body
        });
    }

    next();
};