const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// HARDCODED FOR TESTING
cloudinary.config({
  cloud_name: 'dvwgjfe6',
  api_key: '351544154813663',
  api_secret: 'LS56kDcdSZfxJdZZdtrre0d52ZU'
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'rentease_products',
    allowed_formats: ['jpg', 'png', 'jpeg', 'webp']
  }
});

const upload = multer({ storage });
module.exports = upload;