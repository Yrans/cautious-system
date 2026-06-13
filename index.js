  <script>
import axios from "axios"
axios.defaults.baseURL = "http://localhost:3000";
export default {
	data() {
		return {
        type:"password",
        typeV2:"password",
        eyeparolV2:"src/assets/close_eye.png",
        eyeparol:"src/assets/close_eye.png",
        seeparolV2:false,
        seeparol:false,
        parol:"",
        parolV2:"",
        mail:"",
        name:"",
        surname:"",
        AccountCreate:false,
        err:false,
        errRespone:"",
        success:false,
        successText:""
		};
	},
	methods: {
INeedCreateAccount(){
this.$router.push({
  name:'create'
})
},
seepasword(whatPassword){
if(whatPassword == "V1"){
    if (this.seeparol) 
    this.eyeparol = "src/assets/close_eye.png",
    this.type = "password";
    else{
    this.eyeparol = "src/assets/open_eye.png",
    this.type = "text";
}
this.seeparol = !this.seeparol
}
else {
    if (this.seeparolV2) {
    this.eyeparolV2 = "src/assets/close_eye.png",
    this.typeV2 = "password";}
    else{
    this.eyeparolV2 = "src/assets/open_eye.png",
    this.typeV2  = "text";}
}
this.seeparolV2 = !this.seeparolV2
},
async createAccount(){
if(this.parol.length < 8){
this.err = true,
this.errRespone = "Пароль должен содержать больше 8 символов"
 return
}

if(this.parol === this.parol.toLowerCase()) { 
this.err = true,
this.errRespone = "Пароль должен содержать заглавные буквы"
 return
}// дипсик в простое не стоит
if((/[@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(this.parol))) { 
this.err = true,
this.errRespone = "Пароль не должен содержать спец. символы"
 return
}
if(this.parol != this.parolV2){
this.err = true,
this.errRespone = "Пароли не совпадают"
 return
}
if (!this.name) {
  this.err = true,
  this.errRespone = "Введите имя"
   return
}
if (!this.mail ) {
  this.err = true,
  this.errRespone = "Введите почту"
   return
}
if (!(this.mail.includes('.') && this.mail.includes('@'))) {
this.err = true,
this.errRespone = "Это не почта"
   return
}
let findAccount = await axios.get('/account/mail', {
  params:{
    mail:this.mail,
  }}
)
if(findAccount.data != ""){
this.err = true,
this.errRespone = "Почта занята"
return
}
this.success = true
this.successText = "Аккаунт создан"
this.err = false
this.errRespone = ""
let response = await axios.post('/accounts', {
 name:this.name,
 surname:this.surname,
 mail:this.mail,
 parol: this.parol,
})
},
async LogInAccount(){
let response = await axios.get('/accounts/inter', {
params:{
  mail:this.mail,
  parol:this.parol
}})

if(response.data != ""){
  this.success = true
  this.successText = "Выполняется вход"
  this.goProfile()
}
else{
  this.err = true
  this.errRespone = "Неправильный логин или пароль"
}
},
async goProfile() {
  let id = await axios.get('/account/mail', {
  params:{
    mail:this.mail,
  }}
)
  this.$router.push({
    name:'chats',
    params: {id:id.data._id}
  })  
}
}}
</script>

<template>
<div class="color">
<span @click="this.$router.push({name:'us'})" style="user-select: none;cursor: pointer;"><img src="../assets/logo.png" alt="" draggable="false"><span>Kilogramm</span></span>
 <!-- вход -->
  <div class="container col-4">
  <legend class="text-center myText inline">Войдите в аккаунт</legend> 
   <form>
    <div class="mb-3">
     <label for="exampleInputEmail1" class="form-label">Почта</label>
     <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" v-model="mail" placeholder="name@example.com">
    </div>

     <div class="mb-3">
      <label for="exampleInputPassword1" class="form-label">Пароль </label>
    <div class="input-with-icon">
  <input :type="type" class="form-control" id="exampleInputPassword1" v-model="parol" @keypress.enter="LogInAccount"> 
  <div class="justify-content-end" style="display: flex;">
  <img :src="eyeparol" class="eye" @click="seepasword('V1')" draggable="false">

</div>
  </div>
  </div>
  </form>
    <button type="submit" class="btn btn-primary" @click="LogInAccount()">Войти</button>
    <div class="create" @click="INeedCreateAccount()">Нет аккаунта, создайте!</div>
</div>
 <div class="alert alert-danger col-4 container" role="alert" v-if="err">
  <span class="">{{ errRespone }}</span>
</div>
<div class="alert alert-success col-4 container" role="alert" v-if="success">
  <span class="">{{ successText }}</span>
</div>
</div>
</template>

<style>
.myText{
    padding-top: 20%;
}
.color{
    color: aliceblue;
   background-color: #0e1621;
   height: 100vh;
}
.create {
  text-decoration: underline;
  cursor: pointer;
  color: #063298
}

.create:hover {
  color: -webkit-activelink; 
}

.eye{
    height: 25px;
    transform: translateX(-5px) translateY(-120%);
} 

</style>