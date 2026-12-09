const cloudinary = require("../Config/Cloudinary");

const uploadToCloudinary = (imageBuffer) => {
    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "bokusupermarket/products",
                resource_type: "image",
                format: "jpg"
            },

            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        uploadStream.end(imageBuffer);
    });
};

module.exports = uploadToCloudinary;