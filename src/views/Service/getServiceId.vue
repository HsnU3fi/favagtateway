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
                small
                class="mr-2"
                @click="editItem(item)"
              >
                mdi-pencil
              </v-icon>
            </template>
              <template v-slot:item.times>
                  <v-card-text
                  >
                      {{todayJalali}}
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
        users: [],
        seleced: [],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {text: 'ویرایش', value: 'actions', sortable: false},
          {
            text: 'مبلغ پیش فرض',
            align: 'start',
            value: 'global_price',
          },
          {text: 'تاریخ ساخت', value: 'times', sortable: false},
          {text: 'عنوان', value: 'title'},
          {text: 'شناسه', value: 'id'},

        ],
      }
    },
    methods: {
      async serviceid() {
        const url = 'https://favagateway.ir/new/v1/service/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.users = res.data.result
          this.loading = false
          this.time = res.data.result[0].created_at
          this.todayJalali = moment(this.time).format('jYYYY/jM/jD')
        }
        console.log("hhhhh")
        console.log(res.data.result)
      },
      editItem(item) {
        this.$router.push('/UpdateService/' + item.id)
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },

    },
    created() {
      this.serviceid()
      this.logout()
    }
  }
</script>

<style scoped>

</style>