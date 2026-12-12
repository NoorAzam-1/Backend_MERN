const { URL } = require("node:url");

// Creating a URL object
const myUrl = new URL(
  "http://example.com:3000/products/abc?id=101&category=mobile" 
);

// Accessing URL properties
console.log("href:", myUrl.href);
console.log("origin:", myUrl.origin);
console.log("protocol:", myUrl.protocol);
console.log("hostname:", myUrl.hostname);
console.log("host:", myUrl.host);
console.log("port:", myUrl.port);
console.log("pathname:", myUrl.pathname);
console.log("search:", myUrl.search);

// Getting query parameter values
console.log("Product ID:", myUrl.searchParams.get("id"));
console.log("Category:", myUrl.searchParams.get("category"));

// Updating an existing query parameter
myUrl.searchParams.set("id", "202");
myUrl.searchParams.set("category", "laptop");
console.log("Updated URL:", myUrl.href);

// Adding a new query parameter
myUrl.searchParams.append("brand", "Samsung");
console.log("Query String:", myUrl.searchParams.toString());