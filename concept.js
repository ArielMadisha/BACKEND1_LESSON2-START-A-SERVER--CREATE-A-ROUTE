// console.log("Hello")


const fs = require('fs');

// OLD WAY OF READING FILES

// fs.readFile("sample.txt", 'utf8', (err, data) =>{
//      if(err){
//     console.error("Error reading file ", err)
//     }
//     else{
//         console.log("File contains :", data)
//     }

// });
   
// NEW WAY OF READING FILES

// try {
//     const data = fs.readFileSync ("sample.txt", 'utf8')
//     console.log(data)
    
// } catch (error) {
//     console.log(error)
    
// }

// BACKEND SESSION2

// const path = require('path');

// console.log(path.basename(__filename)) // Current file name
// console.log(path.dirname(__filename)) //Directory path

// INTERNAL LIBRARY, NB EXPRESS IS THE EXTERNAL LIBRARY, WE WONT BE USING IT TO CREATE A SERVER
