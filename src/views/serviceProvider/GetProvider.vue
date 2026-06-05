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
          ">بهره بردار سرویس</b3>
      </v-row>
      <v-row
        align="center"
        justify="center"
      >
        <v-col class="text-center">
          <v-data-table
            :headers="headers"
            :items="provider"
            hide-default-footer
            :loading="loading"
            loading-text="... لظفا صبر کنید"
            class="elevation-1"
          >
              <template v-slot:item.created_at="{ item }">
                  {{ persianDate(item.created_at) }}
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
        provider: [],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'ویرایش', value: 'actions', sortable: false},
          {
            text: 'نام سرویس',
            align: 'start',
            value: 'Services.title',
          },
          {text: 'نام برنامه', value: 'Apps.title'},
          {text: 'آیدی کیف پول', value: 'wallet_id'},
          {text: 'تاریخ ساخت', value: 'created_at'},
          {text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods: {
      async providers() {
        const url = 'https://favagateway.ir/new/v1/provider/revenue';
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.provider = res.data.result;
          this.loading = false
        }

      },
      persianDate(value){
        let formattedDate = moment(value).format('jYYYY/jM/jD ساعت HH:mm');
        return formattedDate
      },
      onPageChange() {
        this.providers();
      },
      editItem(item) {
        this.$router.push('/UpdateProvider/' + item.id)
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    // onPageChange(){
    //     this.user()
    // },
    created() {
      this.providers()
      this.logout()
    },
  }
</script>

<style scoped>

</style>