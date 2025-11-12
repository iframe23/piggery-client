<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Search for a Skilled Worker Now</h5><hr>
      <v-client-table 
          :data="workersData"
          :columns="columns" 
          :options="options">
          <span slot="fullname" slot-scope="props">
            <span>{{props.row.firstname}} {{props.row.lastname}}</span>
          </span>
          <span slot="address" slot-scope="props">
            {{titleCase(props.row.barangay)}}, {{titleCase(props.row.municipality)}}, {{titleCase(props.row.province)}}
            <a v-if="props.row.latitude != 0 && props.row.longitude != 0" target="_blank" :href="'https://www.google.com/maps/dir//'+props.row.latitude+','+props.row.longitude+'/@'+props.row.latitude+','+props.row.longitude+',11z/data=!5m1!1e1'">
              <span>(Approx. {{props.row.approx}} km. away)</span>
            </a>
          </span>
          <span slot="average_rate" slot-scope="props">
            <star-rating class="" :round-start-rating="false" :inline="true" :star-size="22"  :rating="props.row.average" :read-only="true" :increment="0.01"></star-rating>
          </span>
          <span slot="experience_points" slot-scope="props">
            <span v-if="props.row.experience_points <= 50 && props.row.experience_points > 0">Rookie - ({{props.row.experience_points}} pts.)</span>
            <span v-else-if="props.row.experience_points <= 100 && props.row.experience_points > 50">Intermediate - ({{props.row.experience_points}} pts.)</span>
            <span v-else-if="props.row.experience_points <= 200 && props.row.experience_points > 100">Expert - ({{props.row.experience_points}} pts.)</span>
            <span v-else-if="props.row.experience_points <= 400 && props.row.experience_points > 200">Master - ({{props.row.experience_points}} pts.)</span>
            <span v-else-if="props.row.experience_points <= 700 && props.row.experience_points > 400">Grandmaster - ({{props.row.experience_points}} pts.)</span>
            <span v-else-if="props.row.experience_points <= 1000 && props.row.experience_points > 700">Mythical - ({{props.row.experience_points}} pts.)</span>
            <span v-else>No points yet</span>
          </span>
          <span slot="actions" slot-scope="props" >
              <router-link :to="'/user/'+props.row.user_id">
              <button class="action-btn btn btn-info mr-2"><span class="fa fa-angle-double-right"></span> View Profile</button>
              </router-link> 
              <!-- <button class="action-btn btn btn-primary mr-2" @click="editProspectus(props.index)"><span class="fa fa-edit"></span></button>
              <button class="action-btn btn btn-danger" v-on:click="deleteProspectus(props.row.prospectus_id)"><span class="fa fa-trash"></span></button> -->
          </span>
          <!-- <a slot="actions" slot-scope="props" class="fa fa-edit" v-on:click="edit(props.index)"></a> -->
      </v-client-table>     

      <div>
        {{pos}}
      </div>
    </div>   
  </div>
</template>

<script>
import {checkLogin} from '../../shared/auth';
//import Alert from '../../components/Alert'
import {auth_api} from '../../shared/auth'
import {bus} from '../../main'
import Navbar from '../../containers/Navbar'
import { mapActions, mapGetters } from 'vuex';
import StarRating from 'vue-star-rating'

export default {
  name: 'Landing',
  components:{
    Navbar,
    StarRating
  },
  data(){
    return{
      primaryModal: false,
      courses: [],
      tableData: [],
        columns: ['fullname', 'gender', 'email', 'contact_number','occupation', 'address', 'average_rate', 'experience_points', 'actions' ],
      options: {
          headings: {
              prospectus_id: 'Prospectus ID',
              prospectus_name: 'Prospectus Name',
              prospectus_course: 'Prospectus Course',
              prospectus_status: 'Prospectus Status',
              usage_status: 'Usage Status',
          },
          sortable: ['fullname', 'gender', 'email', 'contact_number','occupation','address','average_rate'],
          filterable: ['fullname', 'gender', 'email', 'contact_number','occupation','address','average_rate'],
          skin: 'table table-hover table-dafault table-light table-striped',
      },
      loginData: {
        username: '',
        password: ''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      loggedUserAddress: '',
      markers: [{
          position: {
              lat: 1,
              lng: .14,
          },
          label: {
              text: 'unknown',
              color: "white",
              fontWeight: "normal",
              fontSize: "14px"
          }
      }],
      pos:'',
      workersData:[]
    }
  },
  methods: {
    ...mapActions(['fetchWorkers']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
      var R = 6371; // Radius of the earth in km
      var dLat = this.deg2rad(lat2-lat1);  // deg2rad below
      var dLon = this.deg2rad(lon2-lon1); 
      var a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) * 
        Math.sin(dLon/2) * Math.sin(dLon/2)
        ; 
      var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
      var d = R * c; // Distance in km
      return d;
    },
    deg2rad(deg) {
      return deg * (Math.PI/180)
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers'])
  },
  async created(){
    await this.fetchWorkers({user_status: 'Active', role_id:2})
    console.log(this.loggedUser)  
    this.loggedUserAddress = this.titleCase(this.loggedUser.province+', '+this.loggedUser.municipality+', '+this.loggedUser.barangay+', '+this.loggedUser.street)
    
    this.workersData = this.workers
    for (let i = 0; i < this.workersData.length; i++) {
      if(this.workersData[i].latitude == 0 && this.workersData[i].longitude ==0){
        this.workersData[i].approx = 0
      } else {
        this.workersData[i].approx = Math.round(this.getDistanceFromLatLonInKm(this.workersData[i].latitude, this.workersData[i].longitude, this.loggedUser.latitude, this.loggedUser.longitude))
      }
    }
    
    this.workersData.sort(function(a, b){return a.average - b.average});
    this.workersData.sort(function(a, b){return a.approx - b.approx});
    this.workersData.reverse()
  }
}
</script>

<style>

.main-body {
    padding: 15px;
}
.card {
    box-shadow: 0 1px 3px 0 rgba(0,0,0,.1), 0 1px 2px 0 rgba(0,0,0,.06);
}

.card {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    word-wrap: break-word;
    background-color: #fff;
    background-clip: border-box;
    border: 0 solid rgba(0,0,0,.125);
    border-radius: .25rem;
}

.card-body {
    flex: 1 1 auto;
    min-height: 1px;
    padding: 1rem;
}

.gutters-sm {
    margin-right: -8px;
    margin-left: -8px;
}

.gutters-sm>.col, .gutters-sm>[class*=col-] {
    padding-right: 8px;
    padding-left: 8px;
}
.mb-3, .my-3 {
    margin-bottom: 1rem!important;
}

.bg-gray-300 {
    background-color: #e2e8f0;
}
.h-100 {
    height: 100%!important;
}
.shadow-none {
    box-shadow: none!important;
}
</style>