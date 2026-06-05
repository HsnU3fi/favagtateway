<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" >
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl" >
            <v-toolbar-title>ایجاد کیف پول</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>

          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="selectedapps"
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
                <div>
                    <v-autocomplete
                            dir="rtl"
                            v-model="selectedservices"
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
            <v-form   lazy-validation dir="rtl">
              <v-text-field
                v-model="wallet_id"
                type="text"
                placeholder="آیدی مخزن"
                required
              />
            </v-form>
          </v-card-text>

          <v-card-text>
            <v-form  lazy-validation dir="rtl">
              <v-text-field
                v-model="wallet_card_token"
                type="text"
                placeholder="کارت توکن کیف پول "
                required
              />
            </v-form>
          </v-card-text>
            <v-card-text>
                <div>
                    <v-autocomplete
                            dir="rtl"
                            v-model="wallet_admin_phone_number"
                            :items="itemphone"
                            item-text="phone_number"
                            item-value="phone_number"
                            placeholder="شماره موبایل ادمین کیف پول"
                            required
                    >
                    </v-autocomplete>
                </div>
            </v-card-text>

          <v-card-text>
            <v-form  lazy-validation dir="rtl">
              <v-text-field
                v-model="minimum_balance"
                type="number"
                placeholder="حداقل موجودی(ریال)"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <v-form  lazy-validation dir="rtl">
              <v-text-field
                v-model="encrypted_password"
                :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                :type="show1 ? 'number' : 'password'"
                @keypress="isNumber($event)"
                name="input-10-1"
                placeholder="رمز"
                counter
                @click:append="show1 = !show1"
              ></v-text-field>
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
          ایجاد کیف پول با موفقیت انجام شد.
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
      selectedservices:undefined,
      selectedapps:undefined,
      wallet_card_token:null,
      itemphone:[],
      wallet_admin_phone_number:null,
      service_id:null,
      minimum_balance:null,
      encrypted_password:null,
      services:[],
      apps:[],
      is_active: true,

    }),
    methods: {
     async submit() {
        const res=await this.axios.post('https://favagateway.ir/new/v1/wallet/app', {
          app_id: this.selectedapps,
          wallet_id:this.wallet_id,
          wallet_card_token:this.wallet_card_token,
          wallet_admin_phone_number:this.wallet_admin_phone_number,
          service_id:this.selectedservices,
          minimum_balance:parseFloat(this.minimum_balance),
          encrypted_password:this.encrypted_password,
          is_active:this.is_active
        })
       if(res.status===204){
         this.alert=true
       }
        console.log(res)
      },
      isNumber: function(evt) {
        evt = (evt) ? evt : window.event;
        var charCode = (evt.which) ? evt.which : evt.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57) && (charCode !== 9)) {
          evt.preventDefault();
        } else {
          return true;
        }
        `enter code here`
      },

      async user() {
        const url = 'https://favagateway.ir/new/v1/user?page=1&per_page=9999999'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.itemphone = res.data.result
          // this.hsn = res.data.result.map(app => {
          //   return {
          //     value: app.phone_number,
          //     text: app.id
          //   }
          // })
          console.log(this.hsn)
        }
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
          // this.apps = res.data.result.map(app => {
          //   return {
          //     text: app.title,
          //     value: app.id
          //   }
          // })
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
      // this.service(),
        this.app()
      this.service()
      this.logout()
      this.user()
    }
  }
</script>

<style>
  #login_alert {
    direction: rtl;
    margin-top: 2%;
  }
</style>
