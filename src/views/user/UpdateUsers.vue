<template>
    <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
            <v-col cols="12" sm="8" md="4">
                <v-card class="elevation-12">
                    <v-toolbar color="indigo" dark flat dir="rtl">
                        <v-toolbar-title>ویرایش کاربر</v-toolbar-title>
                        <v-spacer/>
                    </v-toolbar>
                    <v-card-text>
                        <v-form dir="rtl">
                            <v-text-field
                                    v-model="item.name"
                                    type="text"
                                    placeholder="نام"
                            />
                            <v-text-field
                                    v-model="item.phone_number"
                                    type="text"
                                    placeholder="شماره تلفن همراه"
                            />
                            <v-card-text>
                                <div>
                                    <v-autocomplete
                                            dir="rtl"
                                            v-model="role"
                                            :items="roles"
                                            item-text="title"
                                            item-value="id"
                                            placeholder="دسترسی"
                                    >
                                    </v-autocomplete>
                                </div>
                            </v-card-text>
                        </v-form>
                    </v-card-text>
                    <v-switch v-model="item.is_active" class="ma-4" label="فعال"></v-switch>
                    <v-card-actions dir="rtl">
                        <v-spacer/>
                        <v-btn
                                color="indigo"
                                class="mr-6"
                                dark
                                @click="alert,submit()"

                        >
                            ویرایش
                        </v-btn>
                    </v-card-actions>
                </v-card>
                <v-alert
                        dir="rtl"
                        :value="alert"
                        type="success"
                        transition="scale-transition"
                        dismissible
                >
                    ویرایش با موفقیت انجام شد.
                </v-alert>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
  export default {

    data: () => ({
      alert: false,
      name: null,
      phone_number: null,
      is_active: true,
      roles:[],
      item: undefined,
      title: null,
      role: undefined

    }),

    methods: {
      async submit() {
        const res = await this.axios.put('https://favagateway.ir/new/v1/user/' + this.$route.params.id, {
          name: this.item.name,
          phone_number: this.item.phone_number,
          is_active: this.item.is_active,
          roles: [{
            id: this.role
          }]
        })
        if (res.status === 200) {
          this.alert = true
        }
      },
      async getroles() {
        const url = 'https://favagateway.ir/new/v1/role'

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.roles = res.data.result
        }
      },
      async load() {
        const url = 'https://favagateway.ir/new/v1/user/' + this.$route.params.id

        const res = await this.axios.get(url)
        if (res.status === 200) {
          this.item = res.data.result[0]
          console.log("kjhygthjkphf9yib")
          this.role = this.item.roles[0].id
          this.loading = false
        }
      },
      logout() {
        let token = JSON.parse(localStorage.getItem('userData'));
        if (token === null) {
          window.location.href = "/login"
        }
      },
    },

    created() {
      this.logout()
      this.load()
      this.getroles()
    }
  }
</script>
