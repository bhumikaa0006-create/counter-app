let increasebtn=document.querySelector(".incbtn")
let resetbtn=document.querySelector(".resetbtn")
let decreasebtn=document.querySelector(".decbtn")
let num=document.querySelector(".num")
let count=0;
increasebtn.onclick=function(){
    count++
    num.textContent=count
}
resetbtn.onclick=function(){
    count=0
    num.textContent=count
}
decreasebtn.onclick=function(){
    count--
    num.textContent=count
}
