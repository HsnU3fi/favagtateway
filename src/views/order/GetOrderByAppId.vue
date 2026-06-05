<template>

  <div>
    <v-container
      class="fill-height"
      fluid
    >
      <v-row
        align="end"
        justify="end"
      >
      </v-row>
      <v-row
        align="center"
        justify="center"
      >


        <v-col class="text-center">
            <v-autocomplete
              dir="rtl"
              v-model="SelectedApp"
              :items="apps"
              item-text="title"
              item-value="id"
              placeholder="اپلیکیشن "
              required
            >
            </v-autocomplete>
            <v-btn
                    color="indigo"
                    dark
                    @click="submit()"
            >
                جست و جو
            </v-btn>
            <div v-if="orders.length > 0">
                <v-data-table
                        :headers="headers"
                        :items="orders"
                        hide-default-footer
                        :loading="loading"
                        loading-text="... لظفا صبر کنید"
                        class="elevation-1"
                >
                    <template v-slot:item.actions="{ item }">
                        <v-icon
                                title="مشاهده"
                                small
                                class="mr-2"
                                @click="editItem(item)"
                        >
                            mdi-eye
                        </v-icon>
                    </template>
                </v-data-table>
          <div class="text-center pt-2">
            <v-pagination
              v-model="page"
              :length="10"
              :total-visible="7"
              @input="onPageChange"
              circle
            ></v-pagination>
          </div>
            </div>
        </v-col>
          <div class="text-center ma-2">
              <v-snackbar
                      v-model="eror"
              >
                  {{ text }}
                  <v-btn
                          color="pink"
                          text
                          @click="eror = false"
                  >
                      Close
                  </v-btn>
              </v-snackbar>
          </div>
      </v-row>
    </v-container>
  </div>

</template>

<script>


  export default {
    name: "users",
    data() {
      return {
        page: 1,
        orders: [],
        eror:false,
        text:'سفارشی موجود نیست',
        apps:[],
        SelectedApp:undefined,
        mobile_phone:[
        ],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          // {
          //   text: 'حالت',
          //   align: 'start',
          //   value: 'state',
          // },
          {text: 'مشاهده', value: 'actions', sortable: false},

          { text: 'شناسه فاکتور', value: 'external_invoice_id' },
          { text: 'آیدی سرویس', value: 'service_id' },
          { text: 'مبلغ(ریال)', value: 'amount' },
          { text: 'آیدی اپلیکیشن', value: 'app_id' },
        ],
      }
    },
    methods: {
      async app() {
        const url = 'https://favagateway.ir/new/v1/app'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.apps = res.data.result
        }
      },
      async submit() {
          console.log(this.SelectedApp)
        const url = 'https://favagateway.ir/new/v1/order?app_id=' + this.SelectedApp
        console.log(url)
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.orders = res.data.result
          this.loading=false
        }
        if(this.orders.length===0){
          this.eror=true
        }
      },
      onPageChange() {
        this.app();
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
      editItem(item) {
        this.$router.push('/GetOrderId/' + item.id)
      },
    },
    created() {
      this.app();
      this.logout()
    },
  }
</script>

<style scoped>

</style>