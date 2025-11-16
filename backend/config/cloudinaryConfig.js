
const cloudinary = require('cloudinary').v2;
cloudinary.config({
  cloud_name: 'dbhje8btk',    // replace with your Cloudinary cloud_name
  api_key: '428243967564284',          // replace with your Cloudinary api_key
  api_secret: 'x74nNotoWn5speA8wlEGutplLNc'     // replace with your Cloudinary api_secret
});

module.exports = cloudinary;