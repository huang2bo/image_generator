const fs = require('fs');
const path = require('path');
const { generateImage } = require('./generate.js');

describe('Image Generation', () => {
    const outputDir = path.join(__dirname, 'output');
    const testImagePath = path.join(outputDir, 'test_image.png');

    beforeAll(async () => {
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir);
        }
        // Clean up old test image if it exists
        if (fs.existsSync(testImagePath)) {
            await fs.promises.unlink(testImagePath);
        }
    });

    it('should generate an image that matches the reference snapshot', async () => {
        const imagePath = await generateImage('Test Title', 'Test Subtitle', testImagePath);
        const image = fs.readFileSync(imagePath);

        expect(image).toMatchImageSnapshot();
    });
});
