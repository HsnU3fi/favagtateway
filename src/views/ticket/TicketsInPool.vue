<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
    <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
            <v-col cols="12" sm="8" md="4">
                <v-card class="elevation-12">
                    <v-toolbar color="indigo" dark flat dir="rtl">
                        <v-toolbar-title> تعداد بلیت های موجود در مخزن </v-toolbar-title>
                        <v-spacer/>
                    </v-toolbar>
                    <v-card-text>
                        <div>
                            <v-autocomplete
                                    dir="rtl"
                                    :items="items"
                                    item-text="title"
                                    solo-inverted
                                    item-value="id"
                                    v-model="_id"
                                    placeholder="نوع بلیت"
                                    required
                            >
                            </v-autocomplete>
                        </div>
                    </v-card-text>
                    <v-card-text v-if="ticketbrt">
                        <div class="text-center">
                            <h1 style="font-size:5em" class="box">
                                {{this.brt}}
                            </h1>
                        </div>
                    </v-card-text>
                    <v-card-text v-if="ticketsubway">
                        <div class="text-center" >
                            <h1  style="font-size:5em">
                                {{this.subway}}
                            </h1>

                        </div>
                    </v-card-text>
                    <v-col class="text-center">
                        <v-btn
                                color="indigo"
                                dark
                                rounded
                                @click="GetTotal()"
                        >
                            نمایش
                        </v-btn>
                    </v-col>
                    <v-card-actions dir="rtl">
                        <v-spacer/>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
  export default {

    data: () => ({
      items: [
        {
          title: 'subway',
          id: 1
        },
        {
          title: 'Brt',
          id: 2
        },
      ],
      _id: undefined,
      brt:undefined,
      subway:undefined,
      ticketbrt:false,
      ticketsubway:false,
    }),
    methods: {
      async GetTotal() {
        if(this._id===1){
          const url = 'http://favagateway.ir/new/v1/population/ticket?with_subway='+this._id;

          const res = await this.axios.get(url)
          if (res.status === 200) {
            this.ticketsubway=true
            this.ticketbrt=false
            this.subway = res.data.subway_tickets
          }
        }
        if(this._id===2){
          const url = 'http://favagateway.ir/new/v1/population/ticket?&with_brt='+this._id;

          const res = await this.axios.get(url)
          if (res.status === 200) {
            this.ticketbrt=true
            this.ticketsubway=false
            this.brt = res.data.brt_tickets
          }
        }

      },
    },

  }
</script>

<style>
    #login_alert {
        direction: rtl;
        margin-top: 2%;
    }
</style>
