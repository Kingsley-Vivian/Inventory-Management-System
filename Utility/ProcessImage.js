const sharp = require("sharp");

const processImage = async (fileBuffer) => {
    try {
        //Read the actual image
        const image = sharp(fileBuffer, {
            limitInputPixels: 25_000_000
        });

        //Extract image metadata
        const metadata = await image.metadata();

        //Accepted image formats
        const allowedFormats = ["jpeg", "png", "webp"];

        //Validate the actual image format
        if (!allowedFormats.includes(metadata.format)) {
            throw new Error("Invalid image format. Only JPEG, PNG and WebP are allowed.");
        }

        //Validate image dimensions
        if (!metadata.width || !metadata.height || metadata.width < 1 || metadata.height < 1) {
            throw new Error("Invalid image dimensions.");
        }

        //Resize and re-encode the image
        const processedImage = await sharp(fileBuffer)
            .rotate()
            .resize({
                width: 1000,
                height: 1000,
                fit: "inside",
                withoutEnlargement: true
            })
            .jpeg({ quality: 80 })
            .toBuffer();

        return processedImage;

    } catch (error) {
        throw new Error(`Image processing failed: ${error.message}`);
    }
};

module.exports = processImage;