var email= document.querySelector('.email')
var message= document.querySelector('#message')
function val(){
if (email.value.length==0){
    message.innerHTML='please enter valid email'
    email.style.backgroundColor='red'
    email.focus()
}else if(!email.value.includes('@')){
    message.innerHTML='invalid format'
    email.style.backgroundColor='orange'
    email.style.color="white"
}else if(!email.value.endsWith('.com')&&!email.value.endsWith('.org')){
    email.style.backgroundColor='pink'
     message.innerHTML='email must end with .com /.org'
}else{
    message.innerHTML=""

}setTimeout(function(){
    email.value=''
    message.innerHTML=''
    email.style.backgroundColor=''
},3000)
}
var pass=document.getElementById('pass')
var icon=document.getElementById('icon')
function togglepass(){
    if(pass.type==='password'){
        pass.type='text'
        icon.classList.remove('fa-eye-slash')
        icon.classList.add('fa-eye')
    }    
else{
    pass.type='password'
    icon.classList.remove('fa-eye')
    icon.classList.add('fa-eye-slash')
}
}
var strengthMessage=document.querySelector('#strengthMess')
pass.addEventListener('input',function(){
    var val=pass.value
    var strength=0

    if(val.length>=8)strength++ 
    if(/[A-Z]/.test(val)) strength++
    if(/[0-9]/.test(val)) strength++
    if(/[\W]/.test(val))strength++

    if(strength===0){
        strengthMessage.textContent=''
    }else if(strength<=1){
        strengthMessage.textContent='Weak'
        strengthMessage.style.color='red'
    }else if(strength<=3){
        strengthMessage.textContent='Medium'
        strengthMessage.style.color='orange'
    }else{
        strengthMessage.textContent='Strong'
        strengthMessage.style.color='green'
    }

})
var logBtn=document.querySelector('#log')
function log(){
    Swal.fire({
  title: "Successfully logged in to your account    ",
   icon: "success", 
  showClass: {
    popup: `
      animate__animated
      animate__fadeInUp
      animate__faster
    `
  },
  hideClass: {
    popup: `
      animate__animated
      animate__fadeOutDown
      animate__faster
    `
  }
});
    
}