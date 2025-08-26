const hourEl = document.getElementById("hour");
const minEl = document.getElementById("minutes");
const secEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");

function updateClock(){
    let h = new Date().getHours();
    // console.log(h);
    let m = new Date().getMinutes();
    // console.log(m);
    let s = new Date().getSeconds();
    // console.log(s);
    let ampm = "Am";

    if(h>12){
        h = h - 12
        ampm = "Pm"
    }
    h = h<10 ? "0" + h : h ;
    m = m<10 ? "0" + m : m;
    s= s<10 ? "0" + s : s;

    hourEl.innerText = h;
    minEl.innerText = m;
    secEl.innerText = s;
    ampmEl.innerText = ampm;
    setTimeout(() => {
        updateClock()
    }, 1000);
}

updateClock()