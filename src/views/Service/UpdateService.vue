<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ویرایش سرویس</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>

            <v-card-text>
            <v-form dir="rtl">
              <v-text-field
                v-model="item.title"
                type="text"
                placeholder="عنوان سرویس"
                required
              />
            </v-form>
          </v-card-text>
            <v-card-text>
                <v-form dir="rtl">
                    <v-text-field
                            v-model="item.global_price"
                            type="number"
                            placeholder="مبلغ"
                            required
                    />
                </v-form>
            </v-card-text>
          <v-switch v-model="item.is_active" class="ma-4" label="فعال"></v-switch>
          <v-card-actions  dir="rtl">
            <v-spacer/>
            <v-btn
              color="indigo"
              class="mr-6"
              dark
              @click="alert,submit()"

            >
              ویرایش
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
          ویرایش با موفقیت انجام شد.
        </v-alert>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  export default {

    global_price:undefined,
    title:undefined,
    item:undefined,
    methods: {
      async submit() {
        const res= await this.axios.put('https://favagateway.ir/new/v1/service/'+ this.$route.params.id, {
          title: this.item.title,
          global_price:parseInt(this.item.global_price),
          is_active:this.item.is_active

        })
        if(res.status===200){
          this.alert=true
        }
        console.log(res)

        // }.catch(function (error) {
        //     this.errorMessage = error.response.data.message;
        //     this.alert = true;
        // });
      },
      async load() {
        const url = 'https://favagateway.ir/new/v1/service/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.item = res.data.result[0]
          // this.hsn = jwt_decode(res.data.result[0].encrypted_password)
          this.loading = false
        }
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    data: () => ({
      is_active: true,
      item:undefined,
      alert: false,
      title: null,
      errorMessage: null,
    }),
    created() {
      this.logout()
      this.load()
    }
  }
</script>

<style>
  #login_alert {
    direction: rtl;
    margin-top: 2%;
  }
</style>
