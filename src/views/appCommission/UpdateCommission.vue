<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8">
        <v-card class="elevation-12">
          <v-toolbar color="indigo" dark flat dir="rtl">
            <v-toolbar-title>ویرایش کمیسیون</v-toolbar-title>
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
                placeholder="اپلیکیشن"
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
                placeholder="آیدی مخزن"
                required
              />
            </v-form>
          </v-card-text>

            <v-row>
                <v-col
                        cols="12"
                        md="4"
                >
                    <v-switch v-model="item.is_percentage" class="ma-4" label="درصدی"></v-switch>
                </v-col>
                <v-col
                        cols="12"
                        md="8"
                >
                    <v-card-text >
                        <v-form  lazy-validation dir="rtl">
                            <v-text-field
                                    v-model="item.value"
                                    type="text"
                                    placeholder="مقدار کمیسیون"
                                    required
                            />
                        </v-form>
                    </v-card-text>
                </v-col>

            </v-row>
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

          <v-card-actions dir="rtl">
            <v-spacer/>
            <v-btn
              color="indigo"
              class="mr-6"
              dark
              @click=" alert ,submit()"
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
  // import SelectUsers from "../../components/Selectusers";
  export default {
    // components:{SelectUsers},

    data: () => ({
      alert: false,
      app_id: null,
      wallet_id: null,
      service_id: null,
      services: [],
      apps: [],
      item: undefined,
      value: null,
      is_percentage: true
    }),
    methods: {
     async submit() {
        const res = await this.axios.put('https://favagateway.ir/new/v1/commission/' + this.$route.params.id, {
          app_id: this.item.app_id,
          wallet_id: this.item.wallet_id,
          service_id: this.item.service_id,
          is_percentage: this.item.is_percentage,
          value: parseFloat(this.item.value)
        })
        if (res.status === 200) {
          this.alert = true
        }
      },
      async load() {
        const url = 'https://favagateway.ir/new/v1/commission/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.item = res.data.result[0]
          this.loading = false

        }
        console.log(res.data.result)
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
      logout() {
        let token = JSON.parse(localStorage.getItem('userData'));
        if (token === null) {
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.service(),
        this.app(),
        this.load()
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
