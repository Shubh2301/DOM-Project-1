let h5=document.querySelector('h5')

var btn=document.querySelector('button')



let flag=0;

btn.addEventListener('click',()=>{
    btn.innerHTML='Loading...'
        setTimeout(()=>{
            if(flag==0){
            h5.style.color='green'
            flag=1;
            btn.innerHTML="Add Friend" 
            h5.innerHTML="Friends"  
        }else{
            h5.style.color='red'
            h5.innerHTML="Stranger" 
            btn.innerHTML="Remove Friend" 
            flag=0;    
        }
        },2000)
})

