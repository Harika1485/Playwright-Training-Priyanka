let productInventory= ["Mobile","Laptop","Tablet","Camera"]
console.log(productInventory)
productInventory.splice(2,1)
console.log(productInventory)
productInventory.splice(2,0,"smartWatch")
console.log(productInventory)
let duplicatedCopy=productInventory.slice()
console.log(duplicatedCopy)
