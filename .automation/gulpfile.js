const fs = require("fs");
const gulp = require("gulp");
const jsdoc2md = require("jsdoc-to-markdown");
const path = require("path");
const through = require("through2").default;
const {ESLint} = require("eslint");

const descriptionsKo = JSON.parse(
    fs.readFileSync(path.join(__dirname, "descriptions-ko.json"), "utf8")
);

const categories = fs.readdirSync("../")
    .filter(name => {
        const fullPath = path.join("..", name);
        return fs.statSync(fullPath).isDirectory() &&
               name !== "automation" &&
               name !== ".git" &&
               !name.startsWith(".");
    });

const categoryEmojis = {
    "Compositions": "🎬",
    "Expressions": "🤖",
    "Keyframes": "💎",
    "Layers": "🥞",
    "Lottie": "🪶",
    "Markers": "🏷️",
    "Project": "🗄️",
    "Properties": "🎛️",
    "Render": "🚀",
    "Selection": "🎯",
    "Utilities": "🧰"
};

const categoryNamesKo = {
    "Compositions": "컴포지션",
    "Expressions": "표현식",
    "Keyframes": "키프레임",
    "Layers": "레이어",
    "Lottie": "Lottie",
    "Markers": "마커",
    "Project": "프로젝트",
    "Properties": "속성",
    "Render": "렌더",
    "Selection": "선택",
    "Utilities": "유틸리티"
};

gulp.task("build", async () => {
    const categoryTemplate = fs.readFileSync("template-category.hbs", "utf8");
    const rootTemplate = fs.readFileSync("template-root.hbs", "utf8");

    for (const category of categories) {
        const categoryPath = path.join("..", category);
        const files = path.join(categoryPath, "*.jsx");

        try {
            const customizedTemplate = categoryTemplate
                .replace(/{{categoryName}}/g, categoryNamesKo[category] || category)
                .replace(/{{categoryEmoji}}/g, categoryEmojis[category] || "");

            const output = await jsdoc2md.render({
                "template": customizedTemplate,
                "helper": "replace.js",
                "files": files
            });

            fs.writeFileSync(path.join(categoryPath, "README.md"), output);
            console.log(`Generated README for ${category}`);
        } catch (error) {
            console.error(`Error generating README for ${category}:`, error.message);
        }
    }

    const allScripts = categories.flatMap(cat =>
        fs.readdirSync(path.join("..", cat))
            .filter(file => file.endsWith(".jsx"))
            .map(file => path.join("..", cat, file))
    );

    try {
        const categoryList = categories
            .map(cat =>
                `- ${categoryEmojis[cat] || ""} [${categoryNamesKo[cat] || cat}](/${cat})`
            )
            .join("\n");
        const categoryListRegex = /{{#each categories}}[\s\S]*?{{\/each}}/g;
        const customizedTemplate = rootTemplate.replace(categoryListRegex, categoryList);

        const output = await jsdoc2md.render({
            "template": customizedTemplate,
            "helper": "replace.js",
            "files": allScripts
        });

        fs.writeFileSync("../README.md", output);
        console.log("Generated root README");
    } catch (error) {
        console.error("Error generating root README:", error.message);
    }
});

gulp.task("validate", () => {
    const nameRegex = /@name\s+(.+)/;
    const allScripts = categories.map(cat => path.join("..", cat, "*.jsx"));

    return gulp.src(allScripts)
        .pipe(
            through.obj(function (file, _, cb) {
                if (file.isBuffer()) {
                    const fileName = path.basename(file.path, ".jsx");
                    if (/\s/.test(fileName)) {
                        console.error(`File name contains spaces: ${fileName}`);
                    }
                    const fileNameStripped = fileName.replace(/_/g, " ");
                    const content = file.contents.toString();
                    const match = content.match(nameRegex);
                    if (match && match[1]) {
                        const docName = match[1].trim();
                        if (fileNameStripped !== docName) {
                            return cb(new Error(`Mismatch in ${fileName}.jsx`));
                        }
                        if (!Object.prototype.hasOwnProperty.call(descriptionsKo, docName) ||
                            !descriptionsKo[docName].trim()) {
                            return cb(new Error(`Missing Korean description for ${docName}`));
                        }
                    }
                }
                cb(null, file);
            })
        );
});

gulp.task("lint", async() => {
    const allScripts = categories.flatMap(cat => {
        const dir = path.join("..", cat);
        return fs.readdirSync(dir)
            .filter(file => file.endsWith(".jsx"))
            .map(file => path.join(dir, file));
    });

    const eslintInstance = new ESLint({
        "overrideConfigFile": "eslint.config.mjs",
        "allowInlineConfig": false
    });
    const results = await eslintInstance.lintFiles(allScripts, {"warnIgnored": false});

    const hasErrors = results.some(result => result.errorCount > 0);

    if (hasErrors) {
        const formatter = await eslintInstance.loadFormatter("stylish");
        const resultText = await formatter.format(results);
        console.log(resultText);
        throw new Error("ESLint errors found");
    }
});

gulp.task("default", gulp.series("lint", "validate", "build"));
