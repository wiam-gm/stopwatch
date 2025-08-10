
let starttime=0;
let running=false;
let timer=null;

function start(){
    if(!running){
        running=true;
        starttime=Date.now();

        timer=setInterval(()=>{
            let elapsed=(Date.now() - starttime);
            let hours=Math.floor(elapsed/3600000);
            let minutes=Math.floor((elapsed % 3600000)/60000);
            let seconds=Math.floor((elapsed%60000)/1000);
            let milliseconds=Math.floor((elapsed%1000)/10);
            let displaytime=
            (hours<10 ? "0"+hours:hours)+":"+
            (minutes<10 ? "0"+minutes:minutes)+":"+
            (seconds<10 ? "0"+seconds:seconds)+":"+
            (milliseconds<10 ? "0"+milliseconds:milliseconds);
            document.getElementById("h12").textContent=displaytime;
        },10);
    }
}

function stop(){
    if(running){
        clearInterval(timer);
        running=false;
    }
}

function reset(){
    clearInterval(timer);
    running=false;
    starttime=0;
    document.getElementById("h12").textContent="00:00:00:00";
}