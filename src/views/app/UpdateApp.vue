<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ویرایش اپلیکیشن</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>
          <v-card-text>
            <v-form   lazy-validation dir="rtl">
              <v-text-field
                v-model="item.title"
                type="text"
                placeholder="عنوان"
                required
              />
            </v-form>
          </v-card-text>

          <v-card-text>
            <v-form  lazy-validation dir="rtl">
              <v-text-field
                v-model="item.ip"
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
                placeholder="کاربر"
                required
              >
              </v-autocomplete>
            </div>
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

    data: () => ({
      alert:false,
      title:null,
      ip:null,
      admin:undefined,
      item:undefined,
      users:[],
      itemphone:[],
      is_active: true
    }),
    methods: {
     async submit() {
        const res=await this.axios.put('https://favagateway.ir/new/v1/app/'+ this.$route.params.id, {
          title: this.item.title,
          ip:this.item.ip,
          users:[{
            id:this.admin
          }],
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
        const url = 'https://favagateway.ir/new/v1/app/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.item = res.data.result[0]
          this.admin=this.item.users[0].id
          console.log("fnmvjkf;vm")
          console.log(this.item.users[0].id)
          this.loading=false

        }
      },
      async user() {
        const url = 'https://favagateway.ir/new/v1/user'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          console.log("sdfghjkjhgfdsdfghj")
          this.itemphone = res.data.result
          console.log(this.itemphone)
          this.hsn = res.data.result.map(app => {
            return {
              value: app.id,
              text: app.name,
              // app.phone_number
              // text: app.phone_number
            }
          })
          console.log(this.hsn)
        }
      }
    },
    created() {
      this.user()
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
