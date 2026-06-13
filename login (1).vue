import { createRouter, createWebHistory } from 'vue-router'
import login from './views/login.vue'
import chats from './views/chats.vue'
import aboutUs from './views/aboutUs.vue'
import CreateAccount from './views/createAccount.vue'
export default createRouter({
    // История переходов сохраняется
    history: createWebHistory(),


    // Роуты и компоненты
    routes: [
        {   
            name:'chats',
            path: '/chats/:id',
            component:chats
        },
        {   
            name:'login',
            path: '/login',
            component:login
        },
        {
            name:"us",
            path:'/us',
            component:aboutUs
        },
        {
            path:'/',
            redirect:"/login"
        },
        {name:'create',
            path: '/create',
            component:CreateAccount
        },
    ]
})