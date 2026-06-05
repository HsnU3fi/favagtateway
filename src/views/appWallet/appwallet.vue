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
          ">کیف پول برنامه ها</b3>
      </v-row>
      <v-row
        align="center"
        justify="center"
      >
        <v-col class="text-center">
          <v-data-table
            :headers="headers"
            :items="appwallet"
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
                small
                class="mr-2"
                @click="editItem(item)"
              >
                mdi-pencil
              </v-icon>
              <!--                            <v-icon-->
              <!--                                small-->
              <!--                                @click="deleteItem(item)"-->
              <!--                            >-->
              <!--                                mdi-delete-->
              <!--                            </v-icon>-->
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
        appwallet: [],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          { text: 'ویرایش', value: 'actions', sortable: false },
          {text: 'وضعیت', value: 'is_active'},
          {
            text: 'نام سرویس',
            align: 'start',
            value: 'Services.title',
          },
          {text: 'شماره همراه ادمین کیف پول', value: 'wallet_admin_phone_number'},
          {text: 'کارت توکن کیف پول ', value: 'wallet_card_token'},
          {text: 'شناسه کیف پول', value: 'wallet_id'},
          {text: 'نام برنامه', value: 'Apps.title'},
          {text: 'تاریخ ساخت', value: 'created_at'},
          {text: 'شناسه', value: 'id'},

        ],
      }
    },
    methods: {
      async appwallets() {
        const url = 'https://favagateway.ir/new/v1/wallet/app'+'?page='+this.page;
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.appwallet = res.data.result
          this.loading = false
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
        if (value===true) return 'green'
        else if (value===false) return 'red'
      },
      persianDate(value){
        let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formattedDate
      },
      editItem(item) {
        this.$router.push('/UpdateAppWallet/'+item.id)
      },
      onPageChange() {
        this.appwallets();
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.appwallets()
      this.logout()
    },
  }
</script>

<style scoped>

</style>