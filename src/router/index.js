import Vue from "vue";
import VueRouter from "vue-router";
import Login from "../views/Login/Login.vue";
import Home from "../views/home.vue";
import Apps from "../views/app/getApp.vue";
import Users from "../views/user/users.vue";
import Confirm from "../views/Login/confirm.vue";
import Services from "../views/Service/Services.vue";
import Appwallet from "../views/appWallet/appwallet.vue";
import Commission from "../views/appCommission/commission.vue";
import Createapp from "../views/app/createapp.vue";
import Createappwallet from "../views/appWallet/CreateAppWallet.vue";
import Createservices from "../views/Service/createservices.vue";
import Role from "../views/Role/role.vue";
import Createrole from "../views/Role/createrole.vue";
import Getroleid from "../views/Role/getroleid.vue";
import Getuserid from "../views/user/getuserid.vue";
import UpdateUsers from "../views/user/UpdateUsers.vue";
import Getappid from "../views/app/getappid.vue";
import GetServiceId from "../views/Service/getServiceId.vue";
import UpdateApp from "../views/app/UpdateApp.vue";
import UpdateService from "../views/Service/UpdateService.vue";
import CreateAppWallet from "../views/appWallet/CreateAppWallet.vue";
import UpdateAppWallet from "../views/appWallet/UpdateAppWallet.vue";
import CreateCommission from "../views/appCommission/CreateCommission.vue";
import UpdateCommission from "../views/appCommission/UpdateCommission.vue";
import GetProvider from "../views/serviceProvider/GetProvider.vue";
import CreateProvider from "../views/serviceProvider/CreateProvider.vue";
import UpdateProvider from "../views/serviceProvider/UpdateProvider.vue";
import GetOrder from "../views/order/GetOrder.vue";
import GetOrderId from "../views/order/GetOrderId.vue";
import GetOrderByAppId from "../views/order/GetOrderByAppId.vue";
import GetOrderByServiceId from "../views/order/GetOrderByServiceId.vue";
import TicketBulk from "../views/ticket/TicketBulk.vue";
import GetTicket from "../views/ticket/GetTicket.vue";
import GetTicketId from "../views/ticket/GetTicketId.vue";
import GetTicketByServiceId from "../views/ticket/GetTicketByServiceId.vue";
import AddToPool from "../views/ticket/AddToPool.vue";
import TicketsInPool from "../views/ticket/TicketsInPool.vue";
import Monitoring from "../views/Monitoring/monitoring";
import Inquiry from "../views/Monitoring/Inquiry";

Vue.use(VueRouter);

const routes = [
  {
    path: "/Login",
    name: "Login",
    component: Login
  },
  {
    path: "/",
    name: "home",
    component: Home
  },
  {
    path: "/users",
    name: "users",
    component: Users
  },
  {
    path: "/confirm",
    name: "confirm",
    component: Confirm
  },
  {
    path: "/getApp",
    name: "getApp",
    component: Apps
  },
  {
    path: "/services",
    name: "Services",
    component: Services
  },
  {
    path: "/appwallet",
    name: "appwallet",
    component: Appwallet
  },
  {
    path: "/commission",
    name: "commission",
    component: Commission
  },
  {
    path: "/createapp",
    name: "createapp",
    component: Createapp
  },
  {
    path: "/getappid/:id",
    name: "getappid",
    component: Getappid
  },
  {
    path: "/getServiceId/:id",
    name: "getServiceId",
    component: GetServiceId
  },
  {
    path: "/GetOrderId/:id",
    name: "GetOrderId",
    component: GetOrderId
  },
  {
    path: "/createservices",
    name: "createservices",
    component: Createservices
  },
  {
    path: "/createappwallet",
    name: "createappwallet",
    component: Createappwallet
  },
  {
    path: "/role",
    name: "role",
    component: Role
  },
  {
    path: "/createrole",
    name: "createrole",
    component: Createrole
  },
  {
    path: "/CreateAppWallet",
    name: "CreateAppWallet",
    component: CreateAppWallet
  },
  {
    path: "/getroleid/:id",
    name: "getroleid",
    component: Getroleid
  },
  {
    path: "/updateapp/:id",
    name: "updateapp",
    component: UpdateApp
  },
  {
    path: "/UpdateAppWallet/:id",
    name: "UpdateAppWallet",
    component: UpdateAppWallet
  },
  {
    path: "/UpdateProvider/:id",
    name: "UpdateProvider",
    component: UpdateProvider
  },
  {
    path: "/updateservice/:id",
    name: "updateservice",
    component: UpdateService
  },
  {
    path: "/getuserid/:id",
    name: "getuserid",
    component: Getuserid
  },
  {
    path: "/getticketid/:id",
    name: "getticketid",
    component: GetTicketId
  },
  {
    path: "/CreateCommission",
    name: "CreateCommission",
    component: CreateCommission
  },
  {
    path: "/UpdateCommission/:id",
    name: "UpdateCommission",
    component: UpdateCommission
  },
  {
    path: "/GetProvider",
    name: "GetProvider",
    component: GetProvider
  },
  {
    path: "/CreateProvider",
    name: "CreateProvider",
    component: CreateProvider
  },
  {
    path: "/GetOrder",
    name: "GetOrder",
    component: GetOrder
  },
  {
    path: "/GetOrderByServiceId",
    name: "GetOrderByServiceId",
    component: GetOrderByServiceId
  },
  {
    path: "/GetOrderByAppId",
    name: "GetOrderByAppId",
    component: GetOrderByAppId
  },
  {
    path: "/TicketBulk",
    name: "TicketBulk",
    component: TicketBulk
  },
  {
    path: "/GetTicket",
    name: "GetTicket",
    component: GetTicket
  },
  {
    path: "/GetTicketByServiceId",
    name: "GetTicketByServiceId",
    component: GetTicketByServiceId
  },
  {
    path: "/UpdateUsers/:id",
    name: "UpdateUsers",
    component: UpdateUsers
  },
  {
    path: "/AddToPool",
    name: "AddToPool",
    component: AddToPool
  },
  {
    path: "/TicketsInPool",
    name: "TicketsInPool",
    component: TicketsInPool
  },
  {
    path: "/monitoring",
    name: "monitoring",
    component: Monitoring
  },
  {
    path: "/inquiry",
    name: "inquiry",
    component: Inquiry

  },
  {
    path: "/about",
    name: "About",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/About.vue")
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
