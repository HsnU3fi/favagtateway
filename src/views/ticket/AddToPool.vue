<template>
    <div>
        <v-container
                class="fill-height"
                fluid
        >
            <v-row
                    align="center"
                    justify="center"
            >
                <b3 style="
          font-size: 20px;
          font-weight: bold;
          ">بلیت ها</b3>
            </v-row>
            <v-row
                    align="center"
                    justify="center"
            >
                <v-col class="text-center">
                    <v-list-item>
                        <v-list-item-content>
                            <v-autocomplete
                                    dir="rtl"
                                    v-model="selectservice"
                                    :items="services"
                                    item-text="title"
                                    item-value="id"
                                    placeholder="سرویس "
                                    required
                            >
                            </v-autocomplete>
                            <v-btn
                                    color="indigo"
                                    class="mr-6"
                                    dark
                                    @click="tsubmit()"
                            >
                                جست و جو
                            </v-btn>
                            <v-btn
                                    color="indigo"
                                    class="mr-6"
                                    dark
                                    @click="addToPool()"
                            >
                                افزودن به مخزن
                            </v-btn>
                            <v-divider></v-divider>
                        </v-list-item-content>
                    </v-list-item>
                    <v-list-item>
                        <v-list-item-content>
                            <div v-if="ooo.length > 0">

                            <v-data-table
                                    :headers="headers"
                                    :items="ooo"
                                    hide-default-footer
                                    :loading="loading"
                                    loading-text="... لظفا صبر کنید"
                                    class="elevation-1"

                            >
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
                        </v-list-item-content>
                    </v-list-item>
                    <div class="text-center ma-2">
                        <v-snackbar
                                v-model="snackbar"
                        >
                            {{ text }}
                            <v-btn
                                    color="pink"
                                    text
                                    @click="snackbar = false"
                            >
                                Close
                            </v-btn>
                        </v-snackbar>
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script>
  export default {
    name: "users",
    data(){
      return{
        snackbar: false,
        text: 'بلبت با موفقیت به مخزن اضافه شد.',
        dialog:false,
        orders: [],
        services: [],
        date: new Date().toISOString().substr(0, 10),
        menu1: false,
        menu: false,
        modal: false,
        menu2: false,
        page:1,
        from_date:undefined,
        to_date:undefined,
        ooo:[],
        ddd:[],
        ggg:"idvuubdfvb",
        selectservice:undefined,
        dataticket:{},
        sss:{},
        seleced:[],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'کیوآر', value: 'qr'},
          {text: 'سریال', value: 'serial'},
          {text: 'مبلغ(ریال)', value: 'pay.amount'},
          {text: 'rrn', value: 'pay.rrn'},
          {text: 'نتیجه کد', value: 'pay.resultcode'},
          {text: 'شماره ترمینال', value: 'pay.terminalNo'},
          {text: 'تاریخ ایجاد', value: 'pay.datetime'},
        ],
      }
    },


    methods:{
      addToPool() {
        let dataticket = localStorage.getItem('DataTicket')
        let data = JSON.parse(dataticket)
        const res =this.axios.post('http://favagateway.ir/new/v1/ticket/brt',
          data
        );
            if (res.status === 204) {
              this.snackbar=true
              // window.location.href = "/GetTicketByServiceId"
            }

      },
      async service() {
        const url = 'https://favagateway.ir/new/v1/service'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.services = res.data.result;

          console.log(this.hsn)
        }
      },
      async tsubmit() {
        const url = 'https://favagateway.ir/new/v1/app?service_id=' + this.services
        console.log(url)
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.orders = res.data.result
          this.loading = false
        }
      },
      onPageChange() {
        this.user();
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.service();
      // this.pullticket()
      this.logout()
    },
  }
</script>


<style scoped>

</style>