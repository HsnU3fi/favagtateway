<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl">
            <v-toolbar-title>بلیت</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>
          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="SelectedService"
                :items="services"
                item-text="title"
                item-value="id"
                placeholder="سرویس"
                required
              >
              </v-autocomplete>
            </div>
          </v-card-text>
          <v-card-text>
            <v-form v-model="valid" lazy-validation dir="rtl">
              <v-text-field
                v-model="quantity"
                type="text"
                placeholder="تعداد"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-actions dir="rtl">
            <v-spacer/>
            <v-btn
              :disabled="!valid"
              color="indigo"
              dark
              class="mr-6"
              @click="submit()"
            >
              پرداخت
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  export default {

    data: () => ({
      valid: true,
      alert: false,
      services: [],
      SelectedService:undefined,
      url: undefined,
      quantity: undefined
    }),
    methods: {
      async submit() {
        const res = await this.axios.post('http://favagateway.ir/new/v1/ticket/bulk', {
          service_id: this.SelectedService,
          quantity: parseInt(this.quantity)
        })
        this.url = res.data.url
        window.open(this.url)
      },
    async service() {
      const url = 'https://favagateway.ir/new/v1/service'
      const res = await this.axios.get(url)
      if (res.status === 200) {
        this.services = res.data.result
      }
    },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
  }
  ,
  created() {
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
