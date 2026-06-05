<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl">
            <v-toolbar-title>ویرایش کیف پول</v-toolbar-title>
            <v-spacer/>
          </v-toolbar>

          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="item.app_id"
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
                v-model="item.wallet_id"
                type="text"
                placeholder="آیدی کیف پول"
                required
              />
            </v-form>
          </v-card-text>

          <v-card-text>
            <v-form lazy-validation dir="rtl">
              <v-text-field
                v-model="item.wallet_card_token"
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
                            v-model="item.wallet_admin_phone_number"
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
            <v-form lazy-validation dir="rtl">
              <v-text-field
                v-model="item.minimum_balance"
                placeholder="حداقل موجودی(ریال)"
                type="text"
                required
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <v-form lazy-validation dir="rtl">
              <v-text-field
                      v-model="item.encrypted_password"
                      :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                      :type="show1 ? 'text' : 'password'"
                      name="input-10-1"
                      placeholder="رمز"
                      counter
                      @click:append="show1 = !show1"
              />
            </v-form>
          </v-card-text>
          <v-card-text>
            <div>
              <v-autocomplete
                dir="rtl"
                v-model="item.service_id"
                :items="services"
                item-text="title"
                item-value="id"
                placeholder="سرویس"
                required
              >
              </v-autocomplete>
            </div>
          </v-card-text>

          <v-switch v-model="item.is_active" class="ma-4" label="فعال"></v-switch>


          <v-card-actions dir="rtl">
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
          <v-alert
            dir="rtl"
            :value="alert"
            type="success"
            transition="scale-transition"
            dismissible
          >
            ویرایش با موفقیت انجام شد.
          </v-alert>
        </v-card>

      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  // import jwt_decode from 'jwt-decode';

  // import SelectUsers from "../../components/Selectusers";
  export default {
    // components:{SelectUsers},

    data: () => ({
      alert:false,
      show1:false,
      app_id: null,
      wallet_id: null,
      wallet_card_token: null,
      wallet_admin_phone_number: null,
      service_id: null,
      minimum_balance: null,
      encrypted_password: null,
      services: [],
      apps: [],
      itemphone:[],
      hsn: undefined,
      item: undefined,
      is_active: true
    }),
    methods: {
      async submit() {
        const res =await this.axios.put('https://favagateway.ir/new/v1/wallet/app/' + this.$route.params.id, {
          app_id: this.item.app_id,
          wallet_id: this.item.wallet_id,
          wallet_card_token: this.item.wallet_card_token,
          wallet_admin_phone_number: this.item.wallet_admin_phone_number,
          service_id: this.item.service_id,
          minimum_balance: parseInt(this.item.minimum_balance),
          encrypted_password: this.item.encrypted_password,
          is_active: this.item.is_active,
        })
        if (res.status===200){
          this.alert=true
        }

        console.log(res)
      },
      async user() {
        const url = 'https://favagateway.ir/new/v1/user'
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
      async load() {
        const url = 'https://favagateway.ir/new/v1/wallet/app/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.item = res.data.result[0]
          // this.hsn = jwt_decode(res.data.result[0].encrypted_password)
          this.loading = false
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
          console.log("ertfyuioiuygfdy")
          console.log(this.hsn)
        }
      },
      logout() {
        let token = JSON.parse(localStorage.getItem('userData'));
        if (token === null) {
          window.location.href = "/login"
        }
      },
    },
    created() {
      // this.service(),
      this.app()
      this.service()
      this.logout()
      this.load(),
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
