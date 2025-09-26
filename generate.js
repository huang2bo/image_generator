const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

/**
 * Generates an image from an HTML template with multiple text blocks.
 * @param {object} textData - An object containing the text for each placeholder.
 * @param {string} [outputPath] - Optional. The path to save the generated image.
 * @returns {Promise<string>} The path to the generated image.
 */
async function generateImage(textData, outputPath) {
    const outputDir = path.join(__dirname, 'output');
    await fs.mkdir(outputDir, { recursive: true });

    // 1. Read HTML, CSS, and the image file
    const htmlTemplate = await fs.readFile(path.join(__dirname, 'index.html'), 'utf-8');
    const cssTemplate = await fs.readFile(path.join(__dirname, 'style.css'), 'utf-8');
    const imageBuffer = await fs.readFile(path.join(__dirname, 'refer_images', 'rednote0.png'));

    // 2. Convert image to Base64 and create a Data URI
    const imageBase64 = imageBuffer.toString('base64');
    const imageUrl = `data:image/png;base64,${imageBase64}`;

    // 3. Replace the relative path in the CSS with the Data URI
    const finalCss = cssTemplate.replace("url('./refer_images/rednote0.png')", `url('${imageUrl}')`);

    // 4. Inject the final CSS into the HTML and replace text placeholders
    const finalHtml = htmlTemplate
        .replace('<link rel="stylesheet" href="style.css">', `<style>${finalCss}</style>`)
        .replace('{{top_text}}', textData.top_text)
        .replace('{{main_title}}', textData.main_title)
        .replace('{{slogan}}', textData.slogan)
        .replace('{{footer_highlight}}', textData.footer_highlight)
        .replace('{{footer_normal}}', textData.footer_normal);

    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.setViewportSize({ width: 1080, height: 1920 });
    await page.setContent(finalHtml, { waitUntil: 'load' });

    const finalPath = outputPath || path.join(outputDir, `promo_${new Date().getTime()}.png`);
    
    await page.screenshot({ path: finalPath });

    await browser.close();

    return finalPath;
}

/**
 * Main function to run the batch generation process.
 */
async function main() {
    const inputPath = path.join(__dirname, 'input.json');
    try {
        const inputData = await fs.readFile(inputPath, 'utf-8');
        const items = JSON.parse(inputData);

        console.log(`Found ${items.length} image(s) to generate.`);

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const outputPath = path.join(__dirname, 'output', `promo_${i + 1}.png`);
            console.log(`Generating image ${i + 1}/${items.length}...`);
            await generateImage(item, outputPath);
        }

        console.log('Batch generation complete! Images are in the output directory.');

    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error(`Error: Input file not found at ${inputPath}`);
        } else {
            console.error('An error occurred:', error);
        }
        process.exit(1);
    }
}

// If this script is run directly, execute the main function.
if (require.main === module) {
    main();
}

module.exports = { generateImage };
