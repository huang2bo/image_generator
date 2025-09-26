# 批量宣传素材生成脚本开发行动计划 (cc-runner.md)

> **🎯 任务目标**: 根据 `guide.md` 的要求，开发一个使用 Playwright 的自动化脚本，用于批量生成宣传图片。
> **🤖 执行指令**: `Gemini CLI，请严格按照本计划的步骤顺序执行，并遵循 gemini.md 的行为准z则。在每一步执行后，将操作记录追加到 dev_log.md。`

---

## Phase 1: 项目初始化与分析 (Setup & Analysis)

1.  **初始化 Git 仓库**:
    -   执行 `git init` 初始化本地仓库。
    -   创建 `.gitignore` 文件，并添加 `node_modules` 和 `output/` 等忽略项。

2.  **创建项目基础结构**:
    -   创建主目录结构和所有必需的文档文件，为后续开发做准备。
    -   `touch index.html style.css generate.js test.js manual.md experience.md dev_log.md rules.md`

3.  **分析参考图片**:
    -   *AI分析*: 我将基于 `refer_images` 目录中的图片名称，推断其内容和排版风格。我的初步假设是：图片包含一个主标题和一个副标题，居中对齐，背景为纯色或渐变色。我将基于此假设进行初步的CSS样式设计。
    -   *记录要点*: 将分析出的设计要点（字体、颜色、布局等）记录到 `rules.md` 中，作为TDD测试的基准。

## Phase 2: 核心功能开发 (TDD Cycle: Red -> Green)

4.  **安装依赖**:
    -   执行 `npm init -y` 初始化 Node.js 项目。
    -   安装 Playwright 用于浏览器自动化，Jest 和 pixelmatch 用于图片对比测试：
        -   `npm install playwright jest jest-image-snapshot pixelmatch pngjs`

5.  **创建HTML模板 (`index.html` & `style.css`)**:
    -   编写 `index.html`，包含用于填充文本的占位符（如 `{{title}}` 和 `{{subtitle}}`）。
    -   编写 `style.css`，根据在 `rules.md` 中记录的设计要点，实现基础的排版样式。

6.  **创建失败的测试 (RED)**:
    -   编写 `test.js` (使用 Jest)。
    -   该测试会：
        1.  调用生成脚本（`generate.js`）来创建一张图片（例如 `output/test_image.png`）。
        2.  将生成的图片与 `refer_images/rednote0.jpg` 进行像素级对比。
        3.  由于生成脚本尚未完成，此测试预期会失败，从而满足TDD的“红”环节要求。

7.  **编写初步生成脚本 (GREEN)**:
    -   编写 `generate.js`。
    -   该脚本会：
        1.  接收文本参数。
        2.  读取 `index.html` 模板。
        3.  将文本替换到模板占位符中。
        4.  使用 Playwright 启动浏览器，加载更新后的HTML内容。
        5.  对页面进行截图，并保存到 `output/` 目录。
    -   **目标**: 编写最少的代码，使 `test.js` 测试通过。这可能需要多次微调 `style.css`。

## Phase 3: 迭代与重构 (Refactor)

8.  **代码重构与优化**:
    -   在测试通过（Green）后，重构 `generate.js` 和 `style.css`。
    -   改进点：
        -   封装可重用函数。
        -   优化CSS选择器和样式。
        -   增加错误处理机制。
    -   确保每次重构后，所有测试依然通过。

9.  **实现批量生成功能**:
    -   修改 `generate.js` 以支持接收一个文本列表，并为每个文本生成一张图片，文件名可按顺序编号（如 `promo_01.png`, `promo_02.png`）。

## Phase 4: 文档与交付 (Documentation & Delivery)

10. **完善文档**:
    -   **`manual.md`**: 撰写详细的用户手册，说明如何安装依赖、如何运行脚本生成单张或多张图片。
    -   **`experience.md`**: 记录整个开发过程的思考、遇到的挑战以及解决方案，特别是关于如何利用TDD和Playwright解决问题的经验。
    -   **`dev_log.md`**: 确保所有步骤、命令和思考都已完整记录。

11. **最终验证**:
    -   再次运行完整的测试套件，确保所有功能正常，测试覆盖率达标。
    -   手动运行一次脚本，检查输出的图片质量和文件包。

12. **提交到 Git**:
    -   执行 `git add .` 将所有文件添加到暂存区。
    -   执行 `git commit -m "feat: complete image generation script and documentation"` 提交代码。
    -   （模拟）执行 `git remote add origin https://github.com/huang2bo/image_generator.git` 和 `git push -u origin main` 将代码推送到远程仓库。

---
**计划制定完毕。等待您的审核和批准。**
