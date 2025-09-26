const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

/**
 * Generates an image from an HTML template with a title and subtitle.
 * @param {string} title - The main title text.
 * @param {string} subtitle - The subtitle text.
 * @param {string} [outputPath] - Optional. The path to save the generated image.
 * @returns {Promise<string>} The path to the generated image.
 */
async function generateImage(title, subtitle, outputPath) {
    const outputDir = path.join(__dirname, 'output');
    await fs.mkdir(outputDir, { recursive: true });

    const htmlTemplate = await fs.readFile(path.join(__dirname, 'index.html'), 'utf-8');

    const content = htmlTemplate
        .replace('{{title}}', title)
        .replace('{{subtitle}}', subtitle);

    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.setViewportSize({ width: 1080, height: 1920 });
    await page.setContent(content, { waitUntil: 'networkidle' });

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

        console.log(`Found ${items.length} items to generate.`);

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const outputPath = path.join(__dirname, 'output', `promo_${i + 1}.png`);
            console.log(`Generating image ${i + 1}/${items.length} for: ${item.title}`);
            await generateImage(item.title, item.subtitle, outputPath);
        }

        console.log('Batch generation complete! Images are in the output directory.');

    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error(`Error: Input file not found at ${inputPath}`);
            console.error('Please create an input.json file.');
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