import event from "events";

const eventEmmiter = new event();

eventEmmiter.on("my function", ()=>{
    console.log("eevent module executed")
});


eventEmmiter.emit("my function");