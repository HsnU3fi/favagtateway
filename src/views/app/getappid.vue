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
            :items="users"
            hide-default-footer
            :loading="loading"
            loading-text="... لظفا صبر کنید"
            class="elevation-1"
          >
            <template v-slot:item.actions="{ item }">
              <v-icon
                title="ویرایش"
                small
                class="mr-2"
                @click="editItem(item)"
              >
                mdi-pencil
              </v-icon>
            </template>
            <template v-slot:item.tok>
              <v-icon
                title="دریافت توکن"
                small
                class="mr-2"
                @click="dialog = true"
              >
                mdi-cloud-download
              </v-icon>
            </template>
              <template v-slot:item.exp>
                  <v-card-text
                  >
                      {{todayJalalii}}
                  </v-card-text>
              </template>
              <template v-slot:item.times>
                  <v-card-text
                  >
                      {{todayJalali}}
                  </v-card-text>
              </template>
          </v-data-table>
          <v-dialog
            v-model="dialog"
            max-width="290"
          >
            <v-card>
              <v-toolbar color="indigo" dark flat dir="rtl" >
                <v-toolbar-title>توکن اپلیکیشن</v-toolbar-title>
                <v-spacer/>
              </v-toolbar>
              <v-card-text>
                {{token}}
              </v-card-text>
            </v-card>
          </v-dialog>
        </v-col>
      </v-row>
    </v-container>
  </div>

</template>

<script>
  import * as moment from "jalali-moment";
  import jwt_decode from 'jwt-decode';


  export default {
    name: "users",
    data() {
      return {
        dialog: false,
        page: 1,
        users: [],
        token: undefined,
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'ویرایش', value: 'actions', sortable: false},
          {text: 'توکن اپلیکیشن', value: 'tok', sortable: false},
          {text: 'تاریخ انقضای توکن اپلیکیشن', value: 'exp', sortable: false},
          {
            text: 'نام ادمین',
            align: 'start',
            value: 'users[0].name',
          },
          {text: 'شماره موبایل ادمین', value: 'users[0].phone_number'},
          {text: 'آی پی', value: 'ip'},
          {text: 'عنوان', value: 'title'},
          {text: 'تاریخ ساخت', value: 'times', sortable: false},
          {text: 'شناسه', value: 'id'},

        ],
      }
    },
    methods: {
      async appid() {
        const url = 'https://favagateway.ir/new/v1/app/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.users = res.data.result
          this.loading=false
          this.time = res.data.result[0].created_at
          this.todayJalali = moment(this.time).format('jYYYY/jM/jD')

        }
        console.log(res.data.result)
      },
      async apptoken() {

        const res = await this.axios.post('https://favagateway.ir/new/v1/auth/app', {
          app_id: this.$route.params.id,
        })
        this.token=res.data.app_id
        var decoded = jwt_decode(this.token)
        this.todayJalalii = moment(decoded.exp).format('jYYYY/jM/jD')
      },



  editItem(item) {
        this.$router.push('/updateapp/' + item.id)
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },

    },
    created() {
      this.appid(),
        this.apptoken(),
      this.logout()
    }
  }
</script>

<style scoped>

</style>