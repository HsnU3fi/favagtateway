<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" >
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ایجاد  بهره بردار سرویس </v-toolbar-title>
            <v-spacer/>
          </v-toolbar>

          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="apps"
                :items="apps"
                item-text="title"
                item-value="id"
                placeholder="اپلیکیشن "
                required
              >
              </v-autocomplete>
            </div>
          </v-card-text>

          <v-card-text>
            <v-form lazy-validation dir="rtl">
              <v-text-field
                v-model="wallet_id"
                type="text"
                placeholder="آیدی کیف پول"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="services"
                :items="services"
                item-text="title"
                item-value="id"
                placeholder="سرویس"
                required
              >
              </v-autocomplete>
            </div>
          </v-card-text>
          <v-card-actions  dir="rtl">
            <v-spacer/>
            <v-btn
              color="indigo"
              class="mr-6"
              dark
              @click="alert,submit()"
            >
              ایجاد
            </v-btn>
          </v-card-actions>
        </v-card>
        <v-alert
          dir="rtl"
          :value="alert"
          type="success"
          transition="scale-transition"
          dismissible
        >
          ایجاد  بهره بردار سرویس با موفقیت انجام شد.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  // import SelectUsers from "../../components/Selectusers";
  export default {
    // components:{SelectUsers},

    data: () => ({
      alert:false,
      show1:false,
      app_id:null,
      wallet_id:null,
      service_id:null,
      services:[],
      apps:[],
    }),
    methods: {
      async submit() {
        const res=await this.axios.post('https://favagateway.ir/new/v1/provider/revenue', {
          app_id: this.apps,
          wallet_id:this.wallet_id,
          service_id:this.services,
        })
        if(res.status===204){
          this.alert=true
        }
        console.log(res)
      },
      async service() {
        const url = 'https://favagateway.ir/new/v1/service'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.services = res.data.result
          console.log(this.hsn)
        }
      },
      async app() {
        const url = 'https://favagateway.ir/new/v1/app'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.apps = res.data.result
          console.log(this.hsn)
        }
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.app()
      this.service()
      this.logout()
    }
  }
</script>

<style>
  #login_alert {
    direction: rtl;
    margin-top: 2%;
  }
</style>
