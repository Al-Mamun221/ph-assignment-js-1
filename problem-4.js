/** Problem 04 - (Delete / Store) */
var fileName= "result.pdf";
//write your code here

if(fileName[0]==='#' || fileName.endsWith('.pdf') || fileName.endsWith('.docx')){
    console.log("Store")
}else{
    console.log("Delete")
}