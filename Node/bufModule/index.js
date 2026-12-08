// Create a buffer from a string
const buf = Buffer.from('Hello, Node.js!');
console.log("buf",buf);

// Create a buffer of 10 bytes filled with zeros
const buffer1 = Buffer.alloc(10);
console.log("buf1",buffer1);
console.log("buf1 string",buffer1.toString());

// Buffers can be converted to strings
console.log(buf.toString()); // 'Hello, Node.js!'

// Access individual bytes
console.log(buf[0]); // 72 (ASCII for 'H')

// Buffers have a fixed length
console.log(buf.length); // 15