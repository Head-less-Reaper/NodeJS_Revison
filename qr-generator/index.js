import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";


inquirer
  .prompt([
   {
    message:"Enter Your URL : ",
    name:"URL"
   }
  ])
  .then((answers) => {
    const url = answers.URL
    var qr_svg = qr.image(url);
    const fileName = `${Date.now()}_qr.png`;
    const source =`URL : ${url} 
    Saved File:${fileName} ; \n`
    qr_svg.pipe(fs.createWriteStream(fileName));
    console.log(`QR code saved as ${fileName}`);
    fs.appendFile("URL.txt",source,(err)=>{
      if(err) throw err;
      console.log("file saved successfully");
      
    })
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });