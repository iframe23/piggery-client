<template>
  <div>
    <div class="row">
      <div class="col-12">
        <div>
          <b-card header="Users Statistics Data">
            <div class="chart-wrapper">
              <bar-example bgcolor="#990099" height="150px" label="Number of Users by User Status" v-if="users_statistics.data != undefined" :labels="users_statistics.labels" :data="users_statistics.data" chartId="chart-line-01"/>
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
    await this.fetchRolesStatistics()
    await this.fetchCommonJobs()
  },
  methods:{
    ...mapActions(['fetchUsersStatistics','fetchRolesStatistics', 'fetchCommonJobs'])
  },
  computed: {
    ...mapGetters(['users_statistics','roles_statistics', 'common_jobs' ])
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
