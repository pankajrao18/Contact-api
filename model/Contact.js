import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  photo: {
    url: {
      type: String,
      default: 'https://res.cloudinary.com/demo/image/upload/v1/contacts/default.png'
    },
    public_id: {
      type: String,
      default: ''
    }
  }
}, { timestamps: true });

const Contact = mongoose.model('Contact', contactSchema);

export default Contact;