<template>
    <AppHeader fixed>
      <SidebarToggler class="d-lg-none" display="md" mobile />
      <div class="navbar-brand">
        <!-- <img class="navbar-brand-full" :src="this.$base_url+'img/dcit-symbol.png'" width="89" height="25" alt="DCIT Logo">
        <img class="navbar-brand-minimized" :src="this.$base_url+'img/dcit-logo.png'" width="30" height="30" alt="DCIT Logo"> -->
        <h4 class="mb-0"><router-link :to="'/'">Online Piggery</router-link></h4>
      </div>
      <SidebarToggler class="d-md-down-none" display="lg" :defaultOpen=true />
      <b-navbar-nav class="d-md-down-none">
        <!-- <b-nav-item class="px-3" to="/dashboard">Dashboard</b-nav-item>
        <b-nav-item class="px-3" to="/users" exact>Users</b-nav-item> -->
      </b-navbar-nav>
      <div class="text-blue"><p class="mb-0"><span class="text-blue fs-1"></span><span class="text-muted"></span></p></div>
      <b-navbar-nav class="ml-auto">
        <b-nav-item class="d-md-down-none">
          <span class="mb-0 mr-2"> {{loggedUser.firstname+' '+loggedUser.lastname}} </span>-
          <span class="mb-0 mr-3 ml-2"> {{loggedUser.role_name}} Account</span>
          <span v-if="loggedUser.role_id == 4 || loggedUser.role_id == 5" class="mb-0 mr-3"> ( {{loggedUser.department_name}} )</span>
        </b-nav-item>
        <!-- <b-nav-item class="d-md-down-none">
          <i class="icon-bell"></i>
          <b-badge pill variant="danger">5</b-badge>
        </b-nav-item>
        <b-nav-item class="d-md-down-none">
          <i class="icon-list"></i>
        </b-nav-item>
        <b-nav-item class="d-md-down-none">
          <i class="icon-location-pin"></i>
        </b-nav-item> -->
        <DefaultHeaderDropdownAccnt/>
      </b-navbar-nav>
      <!-- <AsideToggler class="d-none d-lg-block" /> -->
      <!--<AsideToggler class="d-lg-none" mobile />-->
    </AppHeader>
</template>
<script>
import { Header as AppHeader, SidebarToggler, AsideToggler } from '@coreui/vue'
import DefaultHeaderDropdownAccnt from './DefaultHeaderDropdownAccnt'
import {mapGetters, mapActions} from 'vuex'

export default {
  name: 'DefaultHeader',
  components: {
    AsideToggler,
    AppHeader,
    DefaultHeaderDropdownAccnt,
    SidebarToggler
  },
  data:() => {
    return {
      time: ''
    }
  },
  computed: {
    ...mapGetters(['currentSem', 'currentSY', 'loggedUser']),
  },
  methods: {
    ...mapActions(['fetchCurrentSem', 'fetchCurrentSY']),
  },
  async created(){
    this.fetchCurrentSem();
    this.fetchCurrentSY();
  }
}
</script>

<style scoped>
.navbar a{
  color: black;
  font-size: 18px;
}
</style>