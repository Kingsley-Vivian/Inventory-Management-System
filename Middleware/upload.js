const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary-v2");
// const cloudinary = require("../Config/Cloudinary");

// const storage = new CloudinaryStorage({
//    cloudinary: cloudinary,
//    params: {
//     folder: "bokusupermarket/products",
//     allowed_formats: [ "jpg", "jpeg", "png" ],
//     transformation: [{ width: 500, height: 500, crop: "limit" }]
//    }
// });

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB maximum
        files: 1
    },

    fileFilter: (_req, file, cb) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error("Only JPEG, PNG and WebP images are allowed")
            );
        }

        cb(null, true);
    }
});

module.exports = upload;