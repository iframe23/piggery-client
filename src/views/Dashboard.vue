<template>
  <div>
    <admin-dashboard></admin-dashboard>
  </div>
</template>

<script>
import CardBarChartExample from './dashboard/CardBarChartExample';
import DoughnutExample from './dashboard/DoughnutExample';
import BarExample from './dashboard/BarExample';
import LineExample from './dashboard/LineExample';
import AdminDashboard from './dashboard/AdminDashboard';
import InstructorDashboard from './dashboard/InstructorDashboard';
import DeanDashboard from './dashboard/DeanDashboard';
import AccountantDashboard from './dashboard/AccountantDashboard';
import RegistrarDashboard from './dashboard/RegistrarDashboard';


import {mapActions, mapGetters} from 'vuex';

export default {
  name: 'dashboard',
  components:{
    CardBarChartExample,
    DoughnutExample,
    BarExample,
    LineExample,
    AdminDashboard,
    RegistrarDashboard,
    AccountantDashboard,
    DeanDashboard,
    InstructorDashboard
  },
  created(){
    console.log(this.$router.currentRoute)
  },
  methods:{
    ...mapActions(['fetchLoggedUser'])
  },
  computed: {
    ...mapGetters(['loggedUser'])
  }
}
</script>

<style>
  /* IE fix */
  #card-chart-01, #card-chart-02 {
    width: 100% !important;
  }
</style>
