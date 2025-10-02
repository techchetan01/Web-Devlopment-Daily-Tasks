let id=document.getElementById("TestId");
let classT=document.getElementsByClassName("TestClass");
let get=document.getElementsByTagName("div"); 
let btn=document.getElementById("btn");
let tag=document.getElementsByClassName("IsTag");
let Istoggle=true;
let body=document.getElementsByTagName("body");




btn.addEventListener("click",(event)=>{
    if(Istoggle){
         body[0].setAttribute("class","dark");
         Istoggle=false;
    }
    else{
        body[0].classList.remove("dark");
         Istoggle=true;
    }
   
    l

    
    // let span=document.createElement("span");
    // span.innerHTML="hellow";
    // classT[0].append(span);
    // classT[0].prepend(span);
    // classT[0].before(span);
    // classT[0].after(span);
    // console.log("okk" + s.innerHtML);

// console.log(id.innerText);
// console.log(classT[0].innerHTML);
// console.log(get[0].innerText);
// // console.log("ok");classT[0].setAttribute("style"," background-color:red");
// // id.style.color="red";

});




