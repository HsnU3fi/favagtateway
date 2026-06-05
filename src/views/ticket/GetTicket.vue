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
                <v-card class="elevation-12">
                    <v-col class="text-center">
                        <date-picker
                                dir="rtl"
                                v-model="from_date"
                                title="از تاریخ"
                                :first-day-of-week="6"
                                placeholder="از تاریخ"
                                locale="fa">
                        </date-picker>
                        <date-picker
                                dir="rtl"
                                v-model="to_date"
                                title="تا تاریخ"
                                scrollable
                                placeholder="تا تاریخ"
                                :first-day-of-week="6"
                                locale="fa">
                        </date-picker>
                        <v-col
                                cols="12"
                                sm="12"
                                md="12"
                        >
                            <!--              <v-dialog v-model="dialog" fullscreen hide-overlay transition="dialog-bottom-transition">-->
                            <!--                  <template v-slot:activator="{ on, attrs }">-->
                            <v-btn
                                    class="mr-6"
                                    color="indigo"
                                    v-if="hsn"
                                    dark
                                    @click="ticket()"
                            >
                                دریافت بلیت
                            </v-btn>
                            <!--                </template>-->
                            <!--                <v-card>-->
                            <!--                  <v-toolbar dark color="indigo">-->
                            <!--                    <v-btn icon dark @click="dialog = false">-->
                            <!--                      <v-icon>mdi-close</v-icon>-->
                            <!--                    </v-btn>-->
                            <!--                    <v-toolbar-title>ticket</v-toolbar-title>-->
                            <!--                    <v-spacer></v-spacer>-->
                            <!--                    <v-toolbar-items>-->
                            <!--                    </v-toolbar-items>-->
                            <!--                  </v-toolbar>-->
                            <!--                  <v-list three-line subheader>-->


                            <!--                  </v-list>-->
                            <!--                  <v-list three-line subheader>-->
                            <!--                    <v-list-item>-->
                            <!--                      <v-list-item-content>-->
                            <!--                        <v-autocomplete-->
                            <!--                          dir="rtl"-->
                            <!--                          v-model="services"-->
                            <!--                          :items="services"-->
                            <!--                          item-text="title"-->
                            <!--                          item-value="id"-->
                            <!--                          placeholder="سرویس "-->
                            <!--                          required-->
                            <!--                        >-->
                            <!--                        </v-autocomplete>-->
                            <!--                        <v-btn-->
                            <!--                          color="indigo"-->
                            <!--                          class="mr-6"-->
                            <!--                          dark-->
                            <!--                          @click="tsubmit()"-->
                            <!--                        >-->
                            <!--                          جست و جو-->
                            <!--                        </v-btn>-->
                            <!--                        <v-btn-->
                            <!--                                color="indigo"-->
                            <!--                                class="mr-6"-->
                            <!--                                dark-->
                            <!--                                @click="addToPool()"-->
                            <!--                        >-->
                            <!--                          افزودن به مخزن-->
                            <!--                        </v-btn>-->
                            <!--                        <v-divider></v-divider>-->
                            <!--                      </v-list-item-content>-->
                            <!--                    </v-list-item>-->
                        </v-col>
                    </v-col>
                </v-card>
                <v-card v-if="next" class="text-center ma-6">
                    <v-list-item>
                        <v-list-item-content>
                            <v-data-table
                                    :headers="headers"
                                    :items="ooo"
                                    hide-default-footer
                                    :loading="loading"
                                    loading-text="... لظفا صبر کنید"
                                    class="elevation-1"

                            >
                                <template v-slot:item.pay.datetime="{ item }">
                                    {{ persianDate(item.pay.datetime) }}
                                </template>
                            </v-data-table>
                            <v-btn
                                    color="indigo"
                                    class="mr-6"
                                    dark
                                    @click="addToPool()"
                            >
                                افزودن به مخزن
                            </v-btn>
                            <div class="text-center pt-2">
                                <v-pagination
                                        v-model="page"
                                        :length="10"
                                        :total-visible="7"
                                        @input="onPageChange"
                                        circle
                                ></v-pagination>
                            </div>
                        </v-list-item-content>
                    </v-list-item>
                </v-card>

                <!--                  </v-list>-->
                <!--                  <v-divider></v-divider>-->
                <!--                </v-card>-->
                <!--              </v-dialog>-->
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
                <div class="text-center ma-2">
                    <v-snackbar
                            v-model="notif"
                    >
                        {{ textaddtopoll }}
                        <v-btn
                                color="pink"
                                text
                                @click="notif = false"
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
  import VuePersianDatetimePicker from 'vue-persian-datetime-picker'
  import * as moment from "jalali-moment";
  export default {
    name: "users",
    data() {
      return {
        components: {
          datePicker: VuePersianDatetimePicker
        },
        snackbar: false,
        notif: false,
        text: ' بلیت موجود نیست.',
        textaddtopoll: 'بلیت با موفقیت به مخزن اضافه شد.',
        next: false,
        orders: [],
        services: [],
        date: new Date().toISOString().substr(0, 10),
        menu1: false,
        menu: false,
        modal: false,
        menu2: false,
        hsn: true,
        page: 1,
        from_date: undefined,
        to_date: undefined,
        ooo: undefined,
        ddd: [],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'کیوآر', value: 'qr'},
          {text: 'سریال', value: 'serial'},
          {text: 'مبلغ(ریال)', value: 'pay.amount'},
          {text: 'RRN', value: 'pay.rrn'},
          {text: 'نتیجه کد', value: 'pay.resultcode'},
          {text: 'شماره ترمینال', value: 'pay.terminalNo'},
          {text: 'تاریخ ایجاد', value: 'pay.datetime'},
        ],
      }
    },


    methods:{
      async ticket(){
        const url='https://favagateway.ir/new/v1/ticket/brt/get'+'?from_date='+this.from_date.replace("/", "-").replace("/", "-")+'&to_date='+this.to_date.replace("/", "-").replace("/", "-");
        const res= await this.axios.get(url)
        if(res.status===200) {
          this.ooo=res.data;
          // console.log(this.ooo)
          // localStorage.removeItem('DataTicket')
          // localStorage.setItem('DataTicket', JSON.stringify(this.ooo))
          this.loading = false
        }
        if(this.ooo!==null){
          this.next=true
          // window.location.href = "/AddToPool"

        }
        if(this.ooo===null){
          this.hsn=false
          this.snackbar = true
        }
      },
      // async pullticket() {
      //   let dataticket = localStorage.getItem('DataTicket')
      //     // this.url = res.data.url
      //     await this.axios.post('http://favagateway.ir/new/v1/ticket/bulk', {
      //       dataticket
      //     });
      //   console.log(dataticket)
      // },
      async addToPool() {
        let dataticket = this.ooo
        const res = await this.axios.post('http://favagateway.ir/new/v1/ticket/brt',
          dataticket
        );
        if(res.status === 204) {
          this.notif = true
        }
      },
      async service() {
        const url = 'https://favagateway.ir/new/v1/service'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.services = res.data.result;
        }
      },
      async tsubmit() {
        const url = 'https://favagateway.ir/new/v1/app?service_id=' + this.services
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.orders = res.data.result
          this.loading = false

        }
      },
      persianDate(value){
        let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formattedDate
      },
      onPageChange() {
        this.user();
      },
      logout() {
        let token = JSON.parse(localStorage.getItem('userData'));
        if (token === null) {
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