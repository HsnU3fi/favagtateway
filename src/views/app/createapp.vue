<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ایجاد اپلیکیشن</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>
          <v-card-text>
            <v-form   lazy-validation dir="rtl">
              <v-text-field
                v-model="title"
                type="text"
                placeholder="عنوان"
                required
              />
            </v-form>
          </v-card-text>

          <v-card-text>
            <v-form  lazy-validation dir="rtl">
              <v-text-field
                v-model="ip"
                type="text"
                placeholder="آی پی"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="admin"
                :items="itemphone"
                item-text="phone_number"
                item-value="id"
                placeholder="کاربر "
                required
              >
              </v-autocomplete>
            </div>
          </v-card-text>

          <v-switch v-model="is_active" class="ma-4" label="فعال"></v-switch>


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
          ایجاد اپلیکیشن با موفقیت انجام شد.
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
      title:null,
      ip:null,
      admin:undefined,
      users:[],
      itemphone:[],
      is_active: true
    }),
    methods: {
     async submit() {
        const res=await this.axios.post('https://favagateway.ir/new/v1/app', {
          title: this.title,
          ip:this.ip,
          users:[{
            id:this.admin
          }],
          is_active:this.is_active
        })
        if(res.status===204){
          this.alert=true
        }
      },
      async user() {
        const url = 'https://favagateway.ir/new/v1/user?page=1&per_page=9999999'
        const res = await this.axios.get(url)
        if (res.status === 200) {

          this.itemphone = res.data.result
          this.itemphone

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
      this.user()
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
