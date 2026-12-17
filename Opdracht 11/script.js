let product = 60
let budget = 100

function check() {
   if (budget >= product){
      document.getElementById("text").innerText = "You can buy this product!"
     
      document.getElementById("text").style.color = "green"
   }
   else{
      document.getElementById("text").innerText = "You cannot buy this product..."
   document.getElementById("text").style.color = "red"}
}


