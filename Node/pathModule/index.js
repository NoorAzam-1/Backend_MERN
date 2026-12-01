const path = require("path");

const filePath = "C:/Users/Admin/Desktop/Noor_Dev/index.ts";

const a = "abc";
const b = "rahul";
const c = "tarun";

// console.log("Join === ", path.join(a,b,c));

// console.log("path",path);
// console.log("dirname console===", __dirname);
// console.log("baseName console===", __filename);

// index.js
console.log("baseName ===", path.basename(filePath));

// C:/Users/Admin/Desktop/Noor_Dev
console.log("dir ===", path.dirname(filePath));

// C:/Users/Admin/Desktop/Noor_Dev/index.js
console.log("Resolve===", path.resolve(filePath));

// .ts
console.log("extension ===", path.extname(filePath));

//   root: 'C:/',
//   dir: 'C:/Users/Admin/Desktop/Noor_Dev',
//   base: 'index.ts',
//   ext: '.ts',
//   name: 'index'

const data = path.parse(filePath);
console.log("Parse ===", data);

console.log("Root ===", data.root);
console.log("Directory ===", data.dir);
console.log("Base ===", data.base);
console.log("Extension ===", data.ext);
console.log("Name ===", data.name);


// /
// console.log("sep ===", path.sep);

