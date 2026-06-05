<template>
  <div>
    <v-autocomplete
      dir="rtl"
      :items="users"
      item-text="phone_number"
      item-value="id"
      placeholder="کاربر "
      required
    >
    </v-autocomplete>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        users:[],
        hsn:[]
      }
    },
    methods: {
      async user() {
        const url = 'https://favagateway.ir/new/v1/user'
        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.users = res.data.result
          // this.hsn = res.data.result.map(app => {
          //   return {
          //     value: app.phone_number,
          //     text: app.id
          //   }
          // })
          console.log(this.hsn)
        }
      }
    },
    created() {
      this.user()
    }
  }
</script>
