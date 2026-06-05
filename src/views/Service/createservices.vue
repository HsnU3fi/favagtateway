<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ایجاد سرویس</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>
          <v-card-text>
            <v-form dir="rtl">
              <v-text-field
                v-model="title"
                type="text"
                placeholder="عنوان سرویس"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <v-form dir="rtl">
              <v-text-field
                v-model="global_price"
                type="number"
                placeholder="مبلغ"
                required
              />
            </v-form>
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
          ایجاد سرویس با موفقیت انجام شد.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  export default {

    data: () => ({
      is_active: true,
      alert: false,
      title: null,
      global_price: null,
      errorMessage: null,
    }),
    methods: {
     async submit() {
        const res=await this.axios.post('https://favagateway.ir/new/v1/service', {
          title: this.title,
          global_price:parseInt(this.global_price),
          is_active:this.is_active

        })
       if(res.status===204){
         this.alert=true
       }
        console.log(res)

        // }.catch(function (error) {
        //     this.errorMessage = error.response.data.message;
        //     this.alert = true;
        // });
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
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
