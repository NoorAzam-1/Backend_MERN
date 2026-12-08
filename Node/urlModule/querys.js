const queryString =  require("querystring");

const data = queryString.parse("name=noor&age=23")

console.log("object",data);
console.log("name",data.name);
console.log("age",data.age);


const es = queryString.escape("hello world");
console.log("object",es)

const us = queryString.unescape("hello%20world");
console.log("object",us)



