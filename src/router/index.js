import { createRouter, createWebHistory } from 'vue-router';
import HelloWorld from '@/components/HelloWorld.vue';
import CandidateComp from '@/components/CandidateComp.vue';
import RhComp from '@/components/RhComp.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: HelloWorld
    },
    {
        path: '/candidate/:id',
        name: 'candidate',
        component: CandidateComp,
        props: true
    },
    {
        path: '/rh',
        name: 'rh',
        component: RhComp
    }
]


const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router