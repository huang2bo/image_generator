# 文本分解与多模板图片生成项目行动计划 (cc-runner.md)

> **🎯 最终任务目标**: 开发一个带Web界面的应用。用户在界面输入一段长文本，应用会自动将文本分解，并连续生成3-4张图片。每张图片都精确复刻了`refer_images`中对应图片(`rednote0.jpg`, `rednote1.jpg`...)的版式和背景，并可自定义分辨率。

> **🤖 执行指令**: `Gemini CLI，请严格按照本计划的步骤顺序执行，并遵循 gemini.md 的行为准则。`

---

## Phase 1: 项目重构 - 搭建客户端/服务器架构

1.  **清理旧文件**: 删除之前单模板方案的`index.html`和`style.css`，为新架构做准备。

2.  **初始化服务器环境**:
    -   安装 Express (用于搭建Web服务) 和 a (用于处理跨域请求)。
    -   命令: `npm install express cors`

3.  **创建新项目结构**:
    -   创建 `server.js` 文件，作为后台服务器的入口。
    -   创建 `public/` 目录，用于存放所有前端UI文件。
    -   创建 `templates/` 目录，用于存放未来多个独立的图片模板。

4.  **搭建API基础**:
    -   在 `server.js` 中，编写一个基础的Express服务器，它能托管 `public` 目录下的静态文件，并创建一个 `/generate` 的API接口，用于接收前端发来的数据。

## Phase 2: 构建前端用户界面 (UI)

5.  **创建UI文件**: 在 `public/` 目录下创建 `index.html`, `ui.js`, 和 `main.css`。

6.  **编写HTML骨架 (`public/index.html`)**: 设计一个简单的页面，包含：
    -   一个标题
    -   一个大的文本输入框 `<textarea>`
    -   一个“生成图片”按钮 `<button>`
    -   一个用于显示生成结果的区域 `<div>`

7.  **编写前端交互逻辑 (`public/ui.js`)**:
    -   为“生成图片”按钮添加点击事件监听器。
    -   点击后，获取 `<textarea>` 中的文本内容。
    -   使用 `fetch` API，将文本以POST请求的方式发送到后台的 `/generate` 接口。
    -   接收后台返回的结果（生成的图片链接），并将其显示在结果区域。

## Phase 3: 设计多模板生成引擎与核心逻辑

8.  **创建多模板目录结构**: 在 `templates/` 目录下，为每一张参考图创建独立的子目录，例如：
    -   `templates/template0/index.html`
    -   `templates/template0/style.css`
    -   `templates/template1/index.html`
    -   `templates/template1/style.css`
    -   (以此类推)

9.  **重构图片生成脚本 (`generate.js`)**:
    -   将其改造为一个灵活的、可被调用的“库”函数。
    -   新的核心函数 `generateImage(templateId, textData, dimensions)` 将接收三个参数：模板ID（如 `template0`），要填充的文本数据对象，以及包含宽度和高度的尺寸对象。

10. **实现文本分解逻辑 (`server.js`)**:
    -   在 `server.js` 中，创建一个 `decomposeText(text)` 函数。
    -   **初步策略**: 先按换行符 `
` 来切分用户输入的长文本，得到一个段落数组。

11. **编排生成流程 (`server.js`)**:
    -   在 `/generate` 接口的逻辑中，按顺序执行以下操作：
        1.  接收前端传来的长文本。
        2.  调用 `decomposeText()` 函数将其分解成文本块。
        3.  根据分解出的文本块数量，决定需要生成几张图片。
        4.  **循环调用** `generateImage()` 函数，为每个模板分配对应的文本块，并依次生成所有图片。
        5.  将所有生成图片的路径返回给前端。

## Phase 4: 逐个复刻模板 (迭代开发与反馈)

12. **聚焦复刻 Template 0**: 
    -   **首要任务**: 集中所有精力，在 `templates/template0/` 中，使用HTML和CSS从零开始，精确复刻 `refer_images/rednote0.jpg` 的完整布局（包括背景色、窗口、线条、占位符等）。
    -   **生成第一版**: 完成初步复刻后，调用脚本生成第一版 `template0` 的图片。

13. **启动用户反馈循环**: 
    -   将生成的第一版图片呈现给您，并请求具体的、像素级的修改指令。
    -   根据您的指令，我将不断微调 `templates/template0/style.css` 中的代码。
    -   重复此循环，直到您确认第一张图的模板完全达标。

14. **复刻其余模板**: 在 `template0` 成功后，用完全相同的方法，依次进行 `template1`, `template2`, `template3` 的复刻工作。

## Phase 5: 最终化与交付

15. **更新测试**: 重写 `test.js`，使其能够适应新的多模板架构，并为每个模板的生成逻辑创建测试快照。

16. **完善文档**: 大幅更新 `manual.md` 和 `experience.md`，以反映全新的项目架构、使用方法和开发历程。

17. **最终推送**: 将最终完成的、功能完整的项目代码，提交并**真实推送**到您指定的GitHub仓库。

---
**新计划已制定完毕。等待您的批准后，我将从 Phase 1 的第一步开始执行。**