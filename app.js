const http =require("node:http")
const fs=require("node:fs")
const path=require("node:path")
const zlib = require("node:zlib");
const { pipeline } = require("node:stream");
// console.log("Part1")
// console.log("==========")
// console.log("1.Use a readable stream to read a file in chunks and log each chunk.")
// console.log("=================================================================")
// const filePath = path.join(__dirname, "bigTxt.txt");
// const streamData=fs.createReadStream(filePath,{
//     encoding:"utf-8",
//     highWaterMark:512
// })
// chunkNumber=1
// streamData.on("data",(chunk)=>{
// console.log("chunk Number"+chunkNumber)
// console.log("================")
// console.log(chunk)
// chunkNumber++
// })
// streamData.on("end", () => {
//   console.log("Finished reading file")
// });
// console.log("=================================================================")
// console.log("2.Use readable and writable streams to copy content from one file to another.")
// console.log("=================================================================")
// const readStream = fs.createReadStream(filePath, "utf8");
// const writeStream = fs.createWriteStream("./newTxt.txt");
// readStream.pipe(writeStream)
// writeStream.on("finish", () => {
//   console.log("File copied using streams")
// })
// console.log("=================================================================")
// console.log("3.Create a pipeline that reads a file, compresses it, and writes it to another file.")
// console.log("=================================================================")
// const destFile = "./data.txt.gz";
// pipeline(
//   fs.createReadStream(filePath), 
//   zlib.createGzip(),                  
//   fs.createWriteStream(destFile),     
//   (err) => {
//     if (err) {
//       console.error("Pipeline failed:", err)
//     } else {
//       console.log("File compressed successfully")
//     }
//   }
// )
console.log("=================================================================")
console.log("Part2")
console.log("=======")
pathData=path.resolve(__dirname,"./userData.json")
function writeData(filePath,data) {
  const obj = JSON.stringify(data, null, 2)
    fs.writeFile(filePath, obj, 'utf8', (err) => {
      if (err) {
        console.error("Error", err)
        return;
      }
      console.log("successfully")
    })
}
function readData(filePath) {
  const data = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(data)
}
const server=http.createServer((req,res)=>{
const urlParts = req.url.split("/");
let{url,method}=req
data=readData(pathData)
if(url=="/add-user"&&method=="POST"){
let newUser
req.on("data",(chunk)=>{
    newUser =JSON.parse(chunk)
})
req.on("end",()=>{
currentUser=data.find(user=>user.email==newUser.email)
if(currentUser){
    res.write("this email is exist")
    res.end()
    return
}
else{
    data.push(newUser)
    writeData(pathData,data,"utf-8")
    res.write("user added")
    res.end()
}
})
}else if(urlParts[1]=="update-user"&&method=="PATCH"){
userId=parseInt(urlParts[2])
let user;
if (!userId) {
    res.write("must send id in url");
    res.end();
    return;
  }
req.on("data",(chunk)=>{
         user=JSON.parse(chunk)
})
 req.on("end",()=>{
     userIndex=data.findIndex(x=>x.id==userId)
     if(userIndex==-1){
        res.write("user not found")
        res.end()
        return
     }else{
let {name,age,email}=user
data[userIndex].email = email || data[userIndex].email;
data[userIndex].name  = name  || data[userIndex].name;
data[userIndex].age   = age   || data[userIndex].age;
writeData(pathData,data)
res.write("updated successfully")
res.end()
     }
})
}else if(urlParts[1]=="delete-user"&&method=="DELETE"){
userId=parseInt(urlParts[2])
if (!userId) {
    res.write("must send id in url");
    res.end();
    return;
  }else{
    userIndex=data.findIndex(x=>x.id==userId)
     if(userIndex==-1){
        res.write("user not found")
        res.end()
        return
  }else{
    data.splice(userIndex,1)
    writeData(pathData,data)
    res.write("user deleted successfully")
    res.end()
  }
     }
    }else if(url=="/users"&&method=="GET"){
        res.write(JSON.stringify(data))
        res.end()
    }else if(urlParts[1]=="user-by-id"&&method=="GET"){
      userId=parseInt(urlParts[2])
      if(!userId){
        res.write("must send id in url")
        res.end()
        return
      }
userIndex=data.findIndex(user=>user.id==userId)
if(userIndex==-1){
    res.write("user with this id not exsist")
    res.end()
    return
}else{
    user=data[userIndex]
    res.write(JSON.stringify(user))
    res.end()
}
    }
})











server.listen(3000,()=>{
    console.log("connection")
})