const cloudinary = require("../Config/Cloudinary");

const deleteFromCloudinary = async (publicId) => {
    if (!publicTd) return;

    return cloudinary.uploader.destroy(publicId, {
        resource_type: "image"
    });
};

module.exports = deleteFromCloudinary;