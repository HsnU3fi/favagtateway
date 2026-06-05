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
          ">سفارشات
                </b3>
            </v-row>
            <v-row
                    align="center"
                    justify="center"
            >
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
                                        solo
                                        placeholder="از تاریخ"
                                />

                                <date-picker
                                        v-model="from_date"
                                        element="FromDate"
                                />
                                </v-col>
                            <v-autocomplete
                                    dir="rtl"
                                    v-model="SelectedApp"
                                    :items="apps"
                                    item-text="title"
                                    item-value="id"
                                    placeholder="اپلیکیشن "
                                    solo
                                    required
                            >
                            </v-autocomplete>
                            <v-autocomplete
                                    dir="rtl"
                                    v-model="Selectedservice"
                                    :items="services"
                                    item-text="title"
                                    item-value="id"
                                    placeholder="سرویس "
                                    solo
                                    required
                            >
                            </v-autocomplete>
                                <v-btn

                                        color="indigo"
                                        dark
                                        rounded
                                        @click="GetOrders() ,dialog=false"
                                >
                                    جست و جو
                                </v-btn>
                            </v-col>
                        </v-card>
                    </v-dialog>
                    <v-card>

                    </v-card>
                    <v-col v-if="orders.length > 0" class="text-center ma-6">
                        <v-divider></v-divider>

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
                                    v-if="PageOrder"
                                    v-model="page"
                                    :length="10"
                                    :total-visible="7"
                                    @input="onPageChangeOrders"
                                    circle
                            ></v-pagination>
                            <v-pagination
                                    v-if="PageGetOrders"
                                    v-model="page"
                                    :length="10"
                                    :total-visible="7"
                                    @input="onPageChangeGetOrders"
                                    circle
                            ></v-pagination>
                        </div>
                    </v-col>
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
  import * as moment from 'jalali-moment';

  export default {
    name: "users",
    data() {
      return {
        PageGetOrders:false,
        PageOrder:true,
        page: 1,
        orders: [],
        dialog: false,
        to_date:undefined,
        from_date:undefined,
        text: 'سفارشی موجود نیست',
        Selectedservice: '',
        SelectedApp: '',
        seleced: [],
        services: [],
        apps: [],
        eror: false,
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'مشاهده', value: 'actions', sortable: false},
          {text: 'شناسه فاکتور', value: 'external_invoice_id'},
          {text: 'نام سرویس', value: 'Services.title'},
          {text: 'مبلغ(ریال)', value: 'amount'},
          {text: 'نام اپلیکیشن', value: 'Apps.title'},
        ],
      }
    },
    methods: {
      async order() {
        const url = 'https://favagateway.ir/new/v1/order' + '?page=' + this.page+'&from_date=0000-12-30'+'&to_date=9999-12-30';
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.orders = res.data.result;
          this.loading = false;
        }
        if (this.orders.length === 0) {
          this.eror = true
        }
      },
      async app() {
        const url = 'https://favagateway.ir/new/v1/app';
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.apps = res.data.result;

        }
      },
      async service() {
        const url = 'https://favagateway.ir/new/v1/service';
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.services = res.data.result;
        }
      },
      async GetOrders() {
        let t = moment.from(this.to_date,'fa', 'YYYY/MM/DD');
        let to = t._i.substring(0, t._i.length - 3);
        let f = moment.from(this.from_date,'fa', 'YYYY/MM/DD');
        let from = f._i.substring(0, f._i.length - 3);
        const url = 'https://favagateway.ir/new/v1/order?service_id=' + this.Selectedservice + '&app_id=' + this.SelectedApp+'&from_date='+from+'&to_date='+to+'&page='+this.page;
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.orders = res.data.result;
          this.loading = false;
          this.PageGetOrders=true
          this.PageOrder=false
        }
        if (this.orders.length === 0) {
          this.eror = true
        }
      },
      editItem(item) {
        this.$router.push('/GetOrderId/' + item.id)
      },
      onPageChangeOrders() {
        this.order();
      },
      onPageChangeGetOrders() {
        this.GetOrders();
      },
      logout() {
        let token = JSON.parse(localStorage.getItem('userData'));
        if (token === null) {
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.order();
      this.app();
        this.service();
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