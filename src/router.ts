import { createWebHistory, createRouter } from "vue-router";
import { RouteRecordRaw } from "vue-router";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "inicio",
        component: () => import("./components/Inicio.vue"),
    },
    {
        path: "/cursos",
        name: "cursos",
        component: () => import("./components/Curso.vue"),
    },
    {
        path: "/quienes-somos",
        name: "quienes-somos",
        component: () => import("./components/QuienesSomos.vue"),
    },
    {
        path: "/contacto",
        name: "contacto",
        component: () => import("./components/Contacto.vue"),
    },
    {
        path: "/registro",
        name: "registro",
        component: () => import("./components/Registro.vue"),
    },


//   {
//     path: "/",
//     alias: "/tutorials",
//     name: "tutorials",
//     component: () => import("./components/TutorialsList.vue"),
//   },
//   {
//     path: "/tutorials/:id",
//     name: "tutorial-details",
//     component: () => import("./components/TutorialDetails.vue"),
//   },
//   {
//     path: "/add",
//     name: "add",
//     component: () => import("./components/AddTutorial.vue"),
//   },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;