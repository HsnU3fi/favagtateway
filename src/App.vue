<template>
  <v-app id="inspire" style="background:#f1f0f1">
    <Toolbar></Toolbar>
    <v-content>
      <router-view/>

    </v-content>
    <Footer> </Footer>
  </v-app>
</template>


<script>
  import './assets/css/materialdesignicons.min.css';
  // import './assets/font/iransans/IRANSansWeb_Light.eot'
  import Toolbar from "./components/Toolbar";
  import Footer from "./components/Footer";

  export default {
    props: {
      source: String,
    },
    components: {Toolbar, Footer}


  }
</script>


<style lang="scss">
    @import url('https://fonts.googleapis.com/css?family=Roboto+Condensed');

    html, body {
        font-family: 'Roboto Condensed', sans-serif;
    }

    #app {
        font-family: 'Roboto Condensed', sans-serif;
    }

  #nav {
    padding: 30px;

    a {
      font-weight: bold;
      color: #2c3e50;

      &.router-link-exact-active {
        color: #42b983;
      }
    }
  }
</style>
