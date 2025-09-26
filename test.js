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
        if (fs.existsSync(testImagePath)) {
            await fs.promises.unlink(testImagePath);
        }
    });

    it('should generate an image that matches the reference snapshot', async () => {
        const testData = {
            top_text: "帮助老板们从1-10<br>打造自运转团队",
            main_title: "大康总讲",
            slogan: "SOP",
            footer_highlight: "关注我",
            footer_normal: "一起共同用sop建设高效组织"
        };

        const imagePath = await generateImage(testData, testImagePath);
        const image = fs.readFileSync(imagePath);

        expect(image).toMatchImageSnapshot();
    });
});