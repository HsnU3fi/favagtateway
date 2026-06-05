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
            :items="roles"
            hide-default-footer
            :loading="loading"
            loading-text="... لظفا صبر کنید"
            class="elevation-1"
          >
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
    data(){
      return{
        page:1,
        roles:[],
        seleced:[],
        pageCount: 0,
        loading: true,
        itemsPerPage: 10,
        headers: [
          {
            text: 'نوع دسترسی',
            align: 'start',
            value: 'title',
          },
          {text: 'تاریخ ساخت', value: 'times', sortable: false},
          { text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods: {
      async roleid() {
        const url = 'https://favagateway.ir/new/v1/role/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.roles = res.data.result
          this.loading=false
          this.time = res.data.result[0].created_at
          this.todayJalali = moment(this.time).format('jYYYY/jM/jD')
        }
        console.log("hhhhh")
        console.log(res.data.result)
      },
      logout(){
        let token = JSON.parse(localStorage.getItem('userData'));
        if(token===null){
          window.location.href = "/login"
        }
      },
    },
    created() {
      this.roleid()
      this.logout()
    }
  }
</script>

<style scoped>

</style>