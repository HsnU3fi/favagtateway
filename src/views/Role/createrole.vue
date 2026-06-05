<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ایجاد دسترسی</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>
          <v-card-text>
            <v-form v-model="valid" lazy-validation dir="rtl">
              <v-text-field
                v-model="roles"
                type="text"
                placeholder="عنوان دسترسی"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-actions  dir="rtl">
            <v-spacer/>
            <v-btn
              :disabled="!valid"
              color="indigo"
              class="mr-6"
              dark
              @click="alert,submit()"
            >
              تایید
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
          ایجاد دسترسی با موفقیت انجام شد.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  export default {

    data: () => ({

      valid: true,
      alert: false,
      roles:undefined

    }),
    methods: {
      async submit() {
        const res= await this.axios.post('https://favagateway.ir/new/v1/role', {
          title: this.roles
        })
        console.log()
        if (res.status===204) {
          this.alert=true
        }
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
