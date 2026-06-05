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
          ">برنامه ها</b3>
      </v-row>
      <v-row
        align="center"
        justify="center"
      >
        <v-col class="text-center" >
          <v-data-table
            :headers="headers"
            :items="apps"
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
          <div class="text-center pt-2">
            <v-pagination
              v-model="page"
              :length="10"
              @input="onPageChange"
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
  import * as moment from 'jalali-moment';

    export default {
        name: "users",
        data(){
            return{
                page:1,
                apps:[],
                seleced:[],
                pageCount: 0,
                loading: true,
                itemsPerPage: 10,
                headers: [
                  {text: 'مشاهده', value: 'actions', sortable: true},
                  {text: 'وضعیت', value: 'is_active'},

                  {
                        text: 'نام ادمین',
                        align: 'start',
                        value: 'users[0].name',
                    },
                    { text: 'شماره موبایل ادمین', value: 'users[0].phone_number' },
                    { text: 'آی پی', value: 'ip' },
                    { text: 'عنوان', value: 'title' },
                    { text: 'تاریخ ساخت', value: 'created_at'},
                    { text: 'شناسه', value: 'id'  },
                ],
            }
        },
        methods:{
            async app(){
                const url='https://favagateway.ir/new/v1/app'+'?page='+this.page

                const res= await this.axios.get(url)
                if(res.status===200) {
                    this.apps=res.data.result
                    this.loading = false;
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
            this.$router.push('/getappid/'+item.id)
          },
          onPageChange() {
            this.app();
          },
          logout(){
            let token = JSON.parse(localStorage.getItem('userData'));
            if(token===null){
              window.location.href = "/login"
            }
          },
        },

        created() {
            this.app()
            this.logout()
        },
    }
</script>

<style scoped>

</style>