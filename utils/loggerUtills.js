import fs from 'fs';

export function logger(message){
    fs.mkdirSync('loggers/logs',{recursive : true })  // creating logs folder recursive true has used to avoid conflicts
    const time = new Date().toLocaleString();
    const msg = `${time} -${message}`;
    console.log("logger" ,message);
    //fs - file system
    fs.appendFileSync('loggers/logs/execution.log',msg + '\n')
}