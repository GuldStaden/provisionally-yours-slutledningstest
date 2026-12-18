/* content.json är redigerbar källa. Kör node build-content.cjs efter textändring. */
const fs=require('node:fs'),path=require('node:path');
const content=JSON.parse(fs.readFileSync(path.join(__dirname,'content.json'),'utf8'));
fs.writeFileSync(path.join(__dirname,'content.js'),'/* Genererad från content.json med node build-content.cjs. */\nconst CONTENT = '+JSON.stringify(content,null,2)+';\nif (typeof module !== "undefined") module.exports = CONTENT;\n');
