<template>
  <div class="top-margin thead-primary container">
    <div class="row">
      <div class="col-12">
        <div>
          <b-card header="Swines Data Visualization">
            <div class="chart-wrapper">
              <bar-example bgcolor="#990099" height="150px" label="Number of Swines according to Category" v-if="swines_statistics.data != undefined" :labels="swines_statistics.labels" :data="swines_statistics.data" chartId="chart-line-01"/>
            </div>
          </b-card>
        </div>
      </div>
      <!-- <div class="col-12">
        <div>
          <b-card header="Roles Statistics Data">
            <div class="chart-wrapper">
              <bar-example bgcolor="#00cc44" height="120px" label="Number of Users by Roles" v-if="roles_statistics.data != undefined" :labels="roles_statistics.labels" :data="roles_statistics.data" chartId="chart-line-02"/>
            </div>
          </b-card>
        </div>
      </div>
      <div class="col-12">
        <div>
          <b-card header="Common Jobs Statistics">
            <div class="chart-wrapper">
              <bar-example bgcolor="#008ae6" height="120px" label="Number of Jobs by Category" v-if="common_jobs.data != undefined" :labels="common_jobs.labels" :data="common_jobs.data" chartId="chart-line-03"/>
            </div>
          </b-card>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script>
import CardBarChartExample from './CardBarChartExample';
import DoughnutExample from './DoughnutExample';
import BarExample from './BarExample';
import LineExample from './LineExample';
import {mapGetters, mapActions} from 'vuex';

export default {
  name: 'AdminDashboard',
  components:{
    CardBarChartExample,
    DoughnutExample,
    BarExample,
    LineExample
  },
  async created(){
    console.log(this.$router.currentRoute)
    await this.fetchUsersStatistics()
    await this.fetchSwinesStatistics({user_id:this.loggedUser.user_id})
    await this.fetchCommonJobs()
  },
  methods:{
    ...mapActions(['fetchUsersStatistics','fetchSwinesStatistics','fetchRolesStatistics', 'fetchCommonJobs'])
  },
  computed: {
    ...mapGetters(['users_statistics','swines_statistics','roles_statistics', 'common_jobs', 'loggedUser' ])
  },
  async mounted(){

  }
}
</script>

<style>
  /* IE fix */
  #card-chart-01, #card-chart-02 {
    width: 100% !important;
  }
</style>
