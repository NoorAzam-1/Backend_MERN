const os = require("os");
// console.log("object")


// console.log("Computer Architecture",os.arch())
// console.log("Uptime ",os.uptime())
// console.log("Free memory",os.freemem())
// console.log("total memory",os.totalmem())
// console.log("CPUS",os.cpus())
// console.log("Platform",os.platform())
// console.log("HostName",os.hostname())
// console.log("User Info",os.userInfo())
// console.log("Home dir",os.homedir())
// console.log("Network Interface",os.networkInterfaces())
// console.log("temp dir",os.tmpdir())
// console.log("Version",os.version())
console.log("Type",os.type())
console.log("Release version",os.release())
console.log("Machine",os.machine())

os.setPriority(11);
console.log("priority", os.getPriority());
