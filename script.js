function login() 
{
    let email = document.getElementById('email').value;//admin@1234
    let password= document.getElementById('password').value;//1234
    let error= document.getElementById('error');

    if(email==="admin@1234" && password==="1234")
    {
        localStorage.setItem("isLoggedIn",true);
        localStorage.setItem("user",email);

        window.location.href="home.html";
    } 
    else
    {
        
        error.innerHTML="Invalid email or password";
    }
}

function toggle_password(){
    let password_input = document.getElementById('password');

    if(password_input.type==='password'){
        password_input.type='text';
    }else{
        password_input.type='password';
    }
}

function confirm_password(){
    let con_password = document.getElementById('con_password');

    if(con_password.type==='password'){
        con_password.type='text';
    }else{
        con_password.type='password';
    }
}

function toggle_Menu()
{
    let menu=document.getElementById("nav_menu");
    let icon=document.getElementById("menu_icon");
    menu.classList.toggle("show");
    if(menu.classList.contains("show"))
    {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }
    else{
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}