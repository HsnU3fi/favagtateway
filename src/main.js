import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import vuetify from "./plugins/vuetify";
import axios from "axios";
import VueAxios from "vue-axios";
import VuePersianDatetimePicker from 'vue-persian-datetime-picker';
Vue.config.productionTip = false;
let token = JSON.parse(localStorage.getItem('userData'));
if (token === null) {
  router.push("/login")
}else {
axios.defaults.headers.common['Authorization'] = "bearer " + token.token;
}
Vue.component('date-picker', VuePersianDatetimePicker);
Vue.use(VueAxios, axios)
new Vue({
  router,
  vuetify,
  render: h => h(App)
}).$mount("#app");
