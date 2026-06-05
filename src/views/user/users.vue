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
          ">کاربران</b3>
      </v-row>
      <v-row
        align="center"
        justify="center"
      >

        <v-col class="text-center">
          <v-card>
            <v-autocomplete
              dir="rtl"
              v-model="phone"
              :items="mobile_phone"
              dense
              filled
              placeholder="شماره تلفن همراه"
            ></v-autocomplete>
              <v-btn
                      color="indigo"
                      class="mr-6"
                      dark
                      @click="submit()"
              >
                  جست و جو
              </v-btn>
            <v-divider></v-divider>
            <v-data-table
              :headers="headers"
              :items="users"
              hide-default-footer
              :loading="loading"
              loading-text="... لظفا صبر کنید"
              class="elevation-1"
            >
                <template v-slot:item.created_at="{ item }">
                    {{ persianDate(item.created_at) }}
                </template>
                <template v-slot:item.is_active="{ item }">
                    <v-chip :color="getColor(item.is_active)" dark>{{ active(item.is_active)}}</v-chip>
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
          </v-card>
          <div class="text-center pt-2">
            <v-pagination
              v-model="page"
              :length="10"
              :total-visible="7"
              @input="onPageChange"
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
        watch:{

        },
        page: 1,
        pages:undefined,
        users: [],
        phone: [],
        mobile_phone: [],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'مشاهده', value: 'actions', sortable: false},
          {text: 'وضعیت', value: 'is_active'},
          {
            text: 'دسترسی',
            align: 'start',
            value: 'roles[0].title',
          },
          {text: 'تاریخ ساخت', value: 'created_at'},
          {text: 'شماره موبایل', value: 'phone_number'},
          {text: 'نام', value: 'name'},
          {text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods: {
      async user() {
        const url = 'https://favagateway.ir/new/v1/user' + '?page=' + this.page;
        const res = await this.axios.get(url);
        if (res.status === 200) {
          this.users = res.data.result;
          this.pages =res.data.paginate.next
          this.loading = false;
          this.mobile_phone = res.data.result.map(app => {
            return {
              value: app.phone_number,
              text: app.phone_number
            }
          })
        }
      },
      active(value){
        if(value===true){
          value='فعال'
        }
        if(value===false){
          value='غیرفعال'
        }
        return value
      },
      getColor (value) {
        if (value===true) return 'green';
        else if (value===false) return 'red'
      },
      editItem(item) {
        this.$router.push('/getuserid/' + item.id)
      },
      async submit() {
        const url = 'https://favagateway.ir/new/v1/user?phone_number=' + this.phone
        console.log(url)
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.users = res.data.result
        }
      },
      persianDate(value){
        let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formattedDate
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
      this.user();
      this.logout()
    },
  }
</script>

<style scoped>

</style>