let counter = document.querySelectorAll('.counter');



let conutervalue = Array.from(counter)
conutervalue.map((item) =>{
    let count = 0;
     function display(){
        if(count<item.dataset.number){
              count++;
        item.innerHTML=count;
     
        } else{
              clearInterval(stop)
        }
     }
    

    let stop = setInterval(()=>{
       display()
    
    },item.dataset.speed)
})

