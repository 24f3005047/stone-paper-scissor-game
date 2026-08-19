let img=document.querySelectorAll('img');
let btn=document.querySelectorAll('button');
let plyr=document.querySelector('#player');
let comp=document.querySelector('#computer');
let draw=document.querySelector('#report');

let uwin=0;
let cwin=0;

const play=(id)=>{
    const opt=['a','b','c'];
    let random=Math.floor(Math.random()*3);
    let cc=opt[random];
    if(id==='a' && cc==='b'){
        cwin++;
        report.innerText='Computer won';
    }else if(id==='b' && cc==='c'){
        cwin++;
        report.innerText='Computer won';
    }else if(id==='c' && cc==='a'){
        cwin++;
        report.innerText='Computer won';
    }else if(id==='b' && cc==='a'){
        uwin++;
        report.innerText='You won';
    }else if(id==='c' && cc==='b'){
        uwin++;
        report.innerText='You won';
    }else if(id==='a' && cc==='c'){
        uwin++;
        report.innerText='You won';
    }else if(id===cc){
        console.log('draw');
        report.innerText='It was A draw';
    }
    plyr.innerHTML='You = '+uwin;
    comp.innerHTML='Computer = '+cwin;
}

img.forEach(i=>{
    i.addEventListener('click',()=>{
        report.innerText='';
        let id=i.id;
        play(id);
    });
});

btn.forEach(b=>{
    b.addEventListener("click",()=>{
        location.reload();
    });
});
