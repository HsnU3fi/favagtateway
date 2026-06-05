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

          <v-data-table
            :headers="headers"
            :items="orders"
            hide-default-footer
            :loading="loading"
            loading-text="... لظفا صبر کنید"
            class="elevation-1"
          >
              <template v-slot:item.pay.created_at="{ item }">
                  {{ persianDate(item.created_at) }}
              </template>
              <template v-slot:item.pay.updated_at="{ item }">
                  {{ persianDate(item.updated_at) }}
              </template>
          </v-data-table>
        </v-col>
      </v-row>
    </v-container>
  </div>

</template>

<script>
  import * as moment from "jalali-moment";

  export default {
    name: "users",
    data() {
      return {
        page: 1,
        orders: [],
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
          {text: 'شناسه فاکتور', value: 'external_invoice_id'},
          {text: 'آیدی سرویس', value: 'service_id'},
          {text: 'مبلغ', value: 'amount'},
          {text: 'آیدی اپلیکیشن', value: 'app_id'},
          {text: 'تاریخ ویرایش', value: 'updated_at'},
          {text: 'تاریخ ساخت', value: 'created_at'},
          {text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods: {
      async Ticketid() {
        const url = 'https://favagateway.ir/new/v1/ticket/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.orders = res.data.result
          this.loading = false
        }

        console.log(res.data.result)
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },

    },
    persianDate(value){
      let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
      return formattedDate
    },
    created() {
      this.Ticketid ()
      this.logout()
    }
  }
</script>

<style scoped>

</style>