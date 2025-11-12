<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Your requested Jobs</h5><hr>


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

export default {
  name: 'Landing',
  components:{
    Navbar
  },
  data(){
    return{
      primaryModal: false,
      courses: [],
      tableData: [],
        columns: ['firstname', 'lastname', 'gender', 'email', 'contact_number','occupation', 'actions' ],
      options: {
          headings: {
              prospectus_id: 'Prospectus ID',
              prospectus_name: 'Prospectus Name',
              prospectus_course: 'Prospectus Course',
              prospectus_status: 'Prospectus Status',
              usage_status: 'Usage Status',
          },
          sortable: ['firstname', 'lastname', 'gender', 'email', 'contact_number','occupation'],
          filterable: ['firstname', 'lastname', 'gender', 'email', 'contact_number','occupation'],
          skin: 'table table-hover table-dafault table-light table-striped',
      },
      jobData: {
        service_seeker_id: '',
        service_worker_id: '',
        job_title: '',
        job_description: '',
        compensation: '',
        job_status: 'Pending'
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      loggedUserAddress: ''
    }
  },
  methods: {
    ...mapActions(['fetchWorkers', 'fetchCertifications','fetchUser', 'addJobData', 'fetchRequestedJobs']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    async submitJobData(){
      this.jobData.service_seeker_id = this.loggedUser.user_id
      this.jobData.service_worker_id = this.user.user_id

      let response = await this.addJobData(this.jobData)

      console.log(response)
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      
      if(response.result == 'Success'){
        
        this.$router.push('/login');
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'user', 'requestedJobs'])
  },
  async created(){
    await this.fetchRequestedJobs({service_seeker_id:this.loggedUser.user_id})
    await this.fetchUser({user_id: this.$route.params.user_id})
    console.log(this.user)  
    this.loggedUserAddress = this.titleCase(this.user.province+', '+this.user.municipality+', '+this.user.barangay+', '+this.user.street)
  }
}
</script>

<style>

.main-body {
    padding: 15px;
}
.profile-pix{
  object-fit: cover;
  width:180px;
  height:180px;
}

.profile-pic-upload-btn{
    height: 50px;
    margin-top: -50px;
    z-index: 1000;
    background-color: black;
    opacity: .5;
    display: none;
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