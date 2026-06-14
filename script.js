let btn=document.getElementById("themeBtn");
let status=document.getElementById("status");

btn.addEventListener("click",function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
status.innerHTML="Current Theme: Dark Mode";
btn.innerHTML="Light Mode";
}
else{
status.innerHTML="Current Theme: Light Mode";
btn.innerHTML="Dark Mode";
}

});