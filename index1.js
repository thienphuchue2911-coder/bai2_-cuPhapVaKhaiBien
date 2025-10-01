let globalVar = "Tôi là biến toàn cục";
let name = "Nguyễn Văn A", score = 85, isActive = true;
console.log(name + " có điểm: " + score);
function sayHello() {
  console.log(globalVar);  
}

sayHello();
console.log(globalVar);   
{
  let blockVar = "Tôi là biến block";
  console.log(blockVar); 
}

console.log(blockVar); 

{
  var a = 1;
  let b = 2;
}

console.log(a); 
console.log(b); 
noKeyword = "Global ngầm";  // Tự động global, dễ gây lỗi
console.log(noKeyword);     // Output: Global ngầm
