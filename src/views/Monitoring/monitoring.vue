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
          ">مانیتورینگ</b3>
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
                        <v-col class="text-center">

                            <v-autocomplete
                                    dir="rtl"
                                    :items="workers"
                                    solo
                                    item-text="text"
                                    item-value="value"
                                    v-model="worker_id"
                                    placeholder="ورکرها "
                                    required
                            >
                            </v-autocomplete>
                            <v-col class="text-center">
                                <v-btn
                                        color="indigo"
                                        dark
                                        rounded
                                        @click="submit"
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
                            dir="rtl"
                            style="font-weight: bold"
                            v-if="off"
                            :headers="headers"
                            :items="result"
                            hide-default-footer
                            items-per-page="14"
                            :loading="loading"
                            loading-text="... لطفا صبر کنید"
                            class="elevation-1"
                    >
                    </v-data-table>
                    <v-data-table
                            v-if="Pageworker"
                            :headers="header"
                            :items="DataWorker"
                            hide-default-footer
                            :loading="loading"
                            loading-text="... لطفا صبر کنید"
                            class="elevation-1"
                    >
                        <template v-slot:item.CreatedAt="{ item }">
                            {{ persianDate(item.CreatedAt) }}
                        </template>
                        <template v-slot:item.attendance_time="{ item }">
                            {{ persianDate(item.attendance_time) }}
                        </template>
                    </v-data-table>
                    <div class="text-center pt-2">
                        <v-pagination
                                v-if="Pageworker"
                                v-model="page"
                                :length="10"
                                @input="onPageChanges"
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
        Pageworker:false,
        dialog:false,
        Id:undefined,
        DataWorker:[],
        result: [],
        loading: true,
        off:true,
        worker_id:'',
        to_date:'1399/12/30',
        from_date:'1398/01/01',
        workers: [
          {
            text: 'Brad',
            value: 1
          },
          {
            text: 'Chelsea',
            value: 2
          },
          {
            text: 'Leon',
            value: 3
          },
          {
            text: 'Helen',
            value: 4
          },
          {
            text: 'Rocky',
            value: 5
          },
          {
            text: 'Zuma',
            value: 6
          },
          {
            text: 'Happy',
            value: 7
          },
          {
            text: 'Teddy',
            value: 8
          },
          {
            text: 'Rider',
            value: 9
          },
          {
            text: 'Scoobi',
            value: 10
          },
          {
            text: 'Chase',
            value: 11
          },
          {
            text: 'Sky',
            value: 12
          },
          {
            text: 'Marshal',
            value: 13
          },
          {
            text: 'Rubble',
            value: 14
          }
        ],
        headers: [
          {text: 'آیدی', value: 'Id',},
          {text: 'نام ورکر', value: 'name'},
        ],
        header: [

          {text: 'زمان حضور', value: 'attendance_time'},
          {text: 'نام ورکر', value: 'worker_title'},
          {text: 'worker prefix', value: 'worker_prefix'},
          {text: 'آیدی ورکر', value: 'worker_id'},
          {text: 'تاریخ ایجاد', value: 'CreatedAt'},
          {text: 'آیدی', value: 'ID'},
        ],
      }
    },
    methods: {
      async GetNameWorkers( ) {
        this.loading = true;
        const res = await this.$root.axios.get(`http://favagateway.ir/new/v1/workers`);
          if(res.status === 200){
            this.loading=false
            this.datas=res.data
            this.Id= Object.keys(this.datas)
            this.NameWorker=Object.values(this.datas)

            for (var value in this.Id){
              var obj = {
                Id: this.Id[parseInt(value)],
                name: this.NameWorker[parseInt(value)]
              }
              this.result.push(obj)
            }

          }

      },
      getColor (value) {
        if (value) return 'green';
      },
      async submit() {
        this.loading = true;
        let t = moment.from(this.to_date,'fa', 'YYYY/MM/DD');
        let to = t._i.substring(0, t._i.length - 3);
        let f = moment.from(this.from_date,'fa', 'YYYY/MM/DD');
        let from = f._i.substring(0, f._i.length - 3);
          const res = await this.$root.axios.get(`http://favagateway.ir/new/v1/announcement?worker_id=${this.worker_id}&from_date=${from}&to_date=${to}&page=${this.page}&per_page=25`);
          if (res.status === 200) {
            this.dialog=false;
            this.Pageworker=true;
            this.off=false;

            this.loading = false;
            if (res.data.result == null) {
              this.DataWorker = []
            } else {
              this.DataWorker = res.data.result;
            }

          }


      },

      onPageChanges() {
        this.submit();
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
      persianDate(value){
        let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formattedDate
      },
    },


    created() {
      this.GetNameWorkers();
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
    .boxs {
        height: 80px ;
        width: 80px;
    }
</style>