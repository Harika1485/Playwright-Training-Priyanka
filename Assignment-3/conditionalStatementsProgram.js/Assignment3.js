let responseCode=200;
if(responseCode>=100 && responseCode<=199){
    console.log("Informational");
}else if(responseCode>=200 && responseCode<=299){
    console.log("Successful");
}else if(responseCode>=300 && responseCode<=399){
    console.log("Redirectional");
}else if(responseCode>=400 && responseCode<=499){
    console.log("client error");
}else if(responseCode>=500 && responseCode>=599){
    console.log("server error");
} else {
    console.log("Unknown status code");
}
