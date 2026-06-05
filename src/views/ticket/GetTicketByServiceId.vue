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

          <v-col class="text-center">
              <v-btn
                      color="indigo"
                      dark
                      rounded
                      @click.stop="dialog = true"
              >
                  جست و جو
              </v-btn>
              <v-dialog
              v-model="dialog"
              max-width="650px">

              <v-card class="box">
                  <v-col class="text-center">
                      <v-col class="form-inline">
                          <v-text-field
                                  dir="rtl"
                                  type="text"
                                  class="form-control form-control-lg"
                                  v-model="to_date"
                                  solo-inverted
                                  id="ToDate"
                                  placeholder="تا تاریخ"
                          />

                          <date-picker
                                  v-model="to_date"
                                  element="ToDate"
                          />
                          <v-text-field
                                  dir="rtl"
                                  type="text"
                                  class="form-control form-control-lg"
                                  v-model="from_date"
                                  solo-inverted
                                  id="FromDate"
                                  aria-required="true"
                                  placeholder="از تاریخ"
                          />

                          <date-picker
                                  v-model="from_date"
                                  element="FromDate"
                          />

                      </v-col>
                      <v-autocomplete
                              dir="rtl"
                              :items="services"
                              v-model="service_id"
                              solo
                              item-text="title"
                              item-value="id"
                              placeholder="سرویس "
                              required
                      >
                      </v-autocomplete>
                      <v-autocomplete
                              dir="rtl"
                              :items="apps"
                              v-model="app_id"
                              item-text="title"
                              solo
                              item-value="id"
                              placeholder="اپلیکیشن"
                              required
                      >
                      </v-autocomplete>
                      <v-autocomplete
                              dir="rtl"
                              :items="states"
                              item-text="title"
                              solo
                              item-value="id"
                              v-model="state_id"
                              placeholder="وضعیت "
                              required
                      >
                      </v-autocomplete>
                      <v-text-field
                              dir="rtl"
                              v-model="serial"
                              solo
                              placeholder="سریال"
                      />
                      <v-text-field
                              dir="rtl"
                              v-model="amount"
                              solo
                              placeholder="مبلغ"
                      />
                      <v-col class="text-center">
                          <v-btn
                                  color="indigo"
                                  dark
                                  rounded
                                  @click="GetTickets()"
                          >
                              جست و جو
                          </v-btn>
                      </v-col>
                  </v-col>
              </v-card>
              </v-dialog>
          </v-col>
        <v-row
                align="center"
                justify="center"
        >
          <v-col class="text-center">
          <v-data-table
            :headers="headers"
            :items="tickets"
            hide-default-footer
            :loading="loading"
            loading-text="... لظفا صبر کنید"
            class="elevation-1"
          >
              <template v-slot:item.created_at="{ item }">
                  {{ persianDate(item.created_at) }}
              </template>
              <template v-slot:item.originally_expire_at="{ item }">
                  {{ persianDate(item.originally_expire_at) }}
              </template>
              <template v-slot:item.bulk_purchased_at="{ item }">
                  {{ persianDate(item.bulk_purchased_at) }}
              </template>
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
                    v-if="PageTickets"
              v-model="page"
              :length="10"
              @input="onPageChangeTickets"
              :total-visible="7"
              circle
            ></v-pagination>
              <v-pagination
                      v-if="PageGetTickets"
                      v-model="page"
                      :length="10"
                      @input="onPageChangeGetTickets"
                      :total-visible="7"
                      circle
              ></v-pagination>
          </div>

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
        PageTickets:true,
        PageGetTickets:false,
        tickets: [],
        services:undefined,
        dialog:false,
        seleced: [],
        state_id:'',
        amount:'',
        serial:'',
        service_id:'',
        apps:'',
        app_id:'',
        from_date:undefined,
        to_date:undefined,
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        states: [
          {
            title: 'بلیت ایجاد شد',
            id: 1
          },
          {
            title: 'بلبت فروخته شد',
            id: 2
          },
          {
            title: 'بلیت استفاده شد',
            id: 3
          },
          {
            title: 'بلیت منقضی شد',
            id: 4
          },
          {
            title: 'بلیت غیرفعال',
            id: 5
          },
        ],
        headers: [
          {text: 'مبلغ(ریال)', value: 'amount'},
          {text: 'سریال', value: 'serial'},
          {text: 'کیوآر', value: 'qr'},
          {text: 'سرویس', value: 'service_id'},
          {text: 'خریداری RRN', value: 'bulk_purchased_rrn'},
          {text: 'تاریخ انقضا', value: 'originally_expire_at'},
          {text: ' تاریخ خرید', value: 'bulk_purchased_at'},
          {text: 'مکان استفاده', value: 'used_place'},
          {text: 'تاریخ ایجاد', value: 'created_at'},

          {text: 'آیدی', value: '_id'},
        ],
      }
    },
    methods: {
      async ticket() {
        const url = 'https://favagateway.ir/new/v1/ticket/brt' + '?page=' + this.page;
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.tickets = res.data.result;
          this.loading = false
        }
      },
      async GetTickets() {
        let t = moment.from(this.to_date,'fa', 'YYYY/MM/DD');
        let to = t._i.substring(0, t._i.length - 3);
        let f = moment.from(this.from_date,'fa', 'YYYY/MM/DD');
        let from = f._i.substring(0, f._i.length - 3);
        const url = 'https://favagateway.ir/new/v1/ticket/brt'+'?app_id='+this.app_id+'&service_id='+this.service_id+
          '&serial='+this.serial+'&amount='+this.amount+'&state_id='+this.state_id+'&from_date='+from+'%2000:00:00&to_date='+to+'%2000:00:00&page='+this.page;
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.tickets = res.data.result;
          this.dialog=false;
          this.loading = false
          this.PageTickets=false
          this.PageGetTickets=true
        }
      },
      persianDate(value){
        let formatedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formatedDate
      },
      editItem(item) {
        this.$router.push('/GetTicketId/' + item.id)
      },
      async service() {
        const url = 'https://favagateway.ir/new/v1/service';
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.services = res.data.result;
        }
      },
      async app() {
        const url = 'https://favagateway.ir/new/v1/app';
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.apps = res.data.result;
        }
      },
      onPageChangeTickets() {
        this.ticket();
      },
      onPageChangeGetTickets() {
        this.GetTickets();
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.app();
      this.service();
      this.ticket();
      this.logout()
    },
  }
</script>

<style scoped>

    .form-inline {
        display: flex;
        flex-flow: row wrap;
        align-items: center;
    }
    .box {
        border: 3px solid #3333FF ;
        width: 650px;
    }
</style>