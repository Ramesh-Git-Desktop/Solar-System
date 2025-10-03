function createStar(){
    let container =document.querySelector("body")
    for(let i=0; i<1500;i++){
       let star = document.createElement("div")
           star.className="star"
           star.style.width=".px"
           star.style.height=".px"
           star.style.left=Math.random()*150+"%";
           container.appendChild(star);
    }
   
}
createStar();
