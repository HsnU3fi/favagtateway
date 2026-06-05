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
              <template v-slot:item.state>
                  <v-card-text
                  >
                      {{states}}
                  </v-card-text>
              </template>
              <template v-slot:item.updated_at>
                  <v-card-text
                  >
                      {{todayJalali}}
                  </v-card-text>
              </template>
              <template v-slot:item.created_at>
                  <v-card-text
                  >
                      {{todayJalalii}}
                  </v-card-text>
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
        states:undefined,
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          // {
          //   text: 'حالت',
          //   align: 'start',
          //   value: 'state',
          // },
          {text: 'حالت', value: 'state', sortable: false},
          {text: 'شناسه فاکتور', value: 'external_invoice_id'},
          {text: 'آیدی سرویس', value: 'service_id'},
          {text: 'مبلغ(ریال)', value: 'amount'},
          {text: 'آیدی اپلیکیشن', value: 'app_id'},
          {text: 'تاریخ ویرایش', value: 'updated_at', sortable: false},
          {text: 'تاریخ ساخت', value: 'created_at', sortable: false},
          {text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods: {
      async TicketId() {
        const url = 'https://favagateway.ir/new/v1/order/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.orders = res.data.result
          this.states= res.data.result[0].state
          if(this.states===0){
            this.states="تازه تولید شده"
          }
          if(this.states===1){
            this.states="آماده پرداخت"
          }
          if(this.states===2){
            this.states="ساخته شد"
          }
          if(this.states===3){
            this.states="سفارش ساخته شد"
          }
          if(this.states===4){
            this.states="سفارش انجام شد"
          }
          this.timee = res.data.result[0].created_at
          this.todayJalalii = moment(this.timee).format('jYYYY/jM/jD')
          this.time = res.data.result[0].updated_at
          this.todayJalali = moment(this.time).format('jYYYY/jM/jD')
          console.log(this.state)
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

    created() {
      this.TicketId()
      this.logout()
    }
  }
</script>

<style scoped>

</style>