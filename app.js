
let imgBox = document.getElementById("imgBox")
let qrimg = document.getElementById("qrImg")
let inp = document.getElementById("inp")
let btn = document.getElementById("btn")

function genQR(){
    if(inp.value.length > 0){
    qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + inp.value;
    imgBox.classList.add("show-img");
    }else{
        inp.classList.add('error');
        setTimeout(()=> {
            inp.classList.remove('error');
        },1000);
    }
}

btn.addEventListener("click", genQR);