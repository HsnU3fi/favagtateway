<template>
  <div>
    <v-navigation-drawer
      v-model="drawer"
      right
      v-if="islogin"
      dark
      color="indigo"
      app
    >

      <template v-slot:prepend>
        <v-list-item two-line link @click="goToUser()">
          <v-list-item-avatar>
            <img src="../img/mashhad.jpg">
          </v-list-item-avatar>

          <v-list-item-content>
            <v-list-item-title>{{username}}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </template>

      <v-divider></v-divider>
      <v-list-item-group>
        <v-list>
          <v-list-item link href="/users">
            <v-list-item-title dir="rtl">کاربران</v-list-item-title>
            <v-list-item-icon>
              <v-icon>mdi-view-dashboard</v-icon>
            </v-list-item-icon>
          </v-list-item>
          <v-divider></v-divider>


          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">برنامه ها</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in apps"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>

          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">کیف پول برنامه</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in appwallet"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>

          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">سرویس ها</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in services"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>

          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">کمیسیون</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in commission"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>

          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">  بهره بردار سرویس</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in porvider"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>

          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">دسترسی</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in role"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>

          <v-divider></v-divider>


          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl"> سفارشات</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in order"
              :key="i"
              :href="i.to"
            >
              <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>
          <v-list-group
            sub-group
            no-action
          >
            <template v-slot:activator>
              <v-list-item-content class="v-application">
                <v-list-item-title dir="rtl">بلیت</v-list-item-title>
              </v-list-item-content>
              <v-list-item-icon>
                <v-icon>mdi-view-dashboard</v-icon>
              </v-list-item-icon>
            </template>
            <v-list-item
              v-for="i in ticket"
              :key="i"
              :href="i.to"
            >

                <v-list-item-title dir="rtl"><h>{{i.text}}</h></v-list-item-title>
            </v-list-item>
          </v-list-group>
          <v-divider></v-divider>
                <v-list-item link href="/monitoring">
                    <v-list-item-title dir="rtl">مانیتورینگ</v-list-item-title>
                    <v-list-item-icon>
                        <v-icon>mdi-view-dashboard</v-icon>
                    </v-list-item-icon>
                </v-list-item>
                <v-divider></v-divider>
        </v-list>
      </v-list-item-group>
    </v-navigation-drawer>
    <v-app-bar
      dark
      color="indigo"
      height="74"
      app

    >
      <menu>
        <v-btn
          icon
          @click="logout()"
        >
          <v-icon>mdi-export</v-icon>
        </v-btn>
      </menu>

      <v-spacer></v-spacer>
      <v-toolbar-title>درگاه سرویس‌‌‌های شهر مشهد</v-toolbar-title>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
    </v-app-bar>
  </div>
</template>


<script>
  // import jwt_decode from 'jwt-decode';
    export default {
      props: {
        source: String,
      },
        data: () => ({
            islogin:false,
            drawer: true,
            username:undefined,
            user_url:"",

          apps: [
                {text: "اپلیکیشن ها", to: "/getApp "},
                {text: "ایجاد اپلیکیشن", to:"/createapp"},
            ],
            services: [
                {text: "سرویس ها", to: "/Services"},
                {text: "ایجاد سرویس", to: "/createservices"},
            ],
          appwallet: [
                {text: "کیف پول", to:"/appwallet"},
                {text: "ایجاد کیف پول", to:"/CreateAppWallet"},
            ],
          commission: [
                {text: "کمیسیون", to:"/commission"},
                {text: "ایجاد کمیسیون", to:"/CreateCommission"},
            ],
          porvider: [
                {text: " بهره بردار سرویس", to:"/GetProvider"},
                {text: "ایجاد  بهره بردار سرویس",to:"/CreateProvider"},
            ],
          role:[
            {text:" همه دسترسی ها",to:"/role"},
            {text:" ایجاد دسترسی",to:"/createrole"}
          ],
          order:[
            {text:"سفارشات",to:"/GetOrder"},
            {text:"سفارشات براساس سرویس ",to:"/GetOrderByServiceId"},
            {text:"سفارشات براساس اپلیکیشن",to:"/GetOrderByAppId"},
          ],
          ticket:[
            {text:"خرید بلیت",to:"/TicketBulk"},
            {text:"دریافت بلیت ",to:"/GetTicket"},
            {text:" تمام بلیت ها ",to:"/GetTicketByServiceId"},
            {text:"بلیت های موجود در مخزن ",to:"/TicketsInPool"},
          ]
        }),
        methods: {
            logout() {
                localStorage.removeItem('userData')
                window.location.href = "/login"
            },
          goToUser1(){
            let userData = JSON.parse(localStorage.getItem('userData'));
            this.user_url =  "/getuserid/" + userData.id
          },
          goToUser(){
            let userData = JSON.parse(localStorage.getItem('userData'));
            this.user_url =  "/getuserid/" + userData.id
            window.location.href = this.user_url
          },
            async submit(){
                let userData = JSON.parse(localStorage.getItem('userData'))
                if(userData!=null){
                  this.islogin=true
                }
                this.id=userData.id
                const url='https://favagateway.ir/new/v1/user/'+this.id
                const res = await this.axios.get(url)
                this.username=res.data.result[0].name
                if(this.username===""){
                    this.username="بی نام"
                }
            },
          async roles(){
            console.log("biya biya")
            let userData = JSON.parse(localStorage.getItem('userData'))
            console.log(userData)
            // var decoded = jwt_decode(userData.token);
            // console.log("boro boro")
            // console.log(decoded)
            },
        },
        created() {
          this.goToUser1()
          this.submit()
          // this.roles()
          }
        }

</script>
<style scoped>
    .v-application .primary--text {
        color: #ffffff !important;
        caret-color: #ffffff !important;
    }

</style>
