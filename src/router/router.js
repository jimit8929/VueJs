import { createRouter, createWebHistory } from "vue-router";

import ItemsList from "@/Pages/ItemsList.vue";
import ItemDetails from "@/Pages/ItemDetails.vue";
import ChartPage from "@/Pages/ChartPage.vue";


const routes = [
    {
        path:"/",
        component:ItemsList
    },
    {
        path:"/items/:id",
        component:ItemDetails,
        props:true
    },
    {
        path:"/chart",
        component:ChartPage
    }
]


export const router = createRouter({
    history:createWebHistory(),
    routes
})