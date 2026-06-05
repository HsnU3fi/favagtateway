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
          >  <template v-slot:item.actions="{ item }">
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
          {text: 'مشاهده', value: 'actions', sortable: false},
          {
            text: 'نوع دسترسی',
            align: 'start',
            value: 'title',
          },
          { text: 'تاریخ ساخت', value: 'created_at' },
          { text: 'شناسه', value: 'id'},
        ],
      }
    },
    methods:{
      async role(){
        const url='https://favagateway.ir/new/v1/role'+'?page='+this.page

        const res= await this.axios.get(url)
        if(res.status===200) {
          this.roles=res.data.result
          this.loading= false
        }
        console.log("hhhhh")
        console.log(res.data.result)
      },
      editItem(item) {
        this.$router.push('/getroleid/'+item.id)
      },
      onPageChange() {
        this.role();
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
      this.role()
      this.logout()
    },
  }
</script>

<style scoped>

</style>