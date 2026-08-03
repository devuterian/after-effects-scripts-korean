var fs = require("fs");
var path = require("path");
var Handlebars = require("handlebars");
var descriptionsKo = JSON.parse(
    fs.readFileSync(path.join(__dirname, "descriptions-ko.json"), "utf8")
);

Handlebars.registerHelper("replace", function(find, replacement, options) {
    var string = options.fn(this);
    return string.replace(new RegExp(find, "g"), replacement);
});

Handlebars.registerHelper("koDescription", function(name, description) {
    var translated = descriptionsKo[name];
    var output = translated || String(description || "").replace(/"/g, "`");
    return new Handlebars.SafeString(output);
});
