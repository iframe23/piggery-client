<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Your are about to hire {{user.firstname}} {{user.lastname}}</h5><hr>

      <div class="row gutters-sm">
        <div class="col-md-4 mb-3">
          <div class="card">
            <div class="card-body">
              <div class="d-flex flex-column align-items-center text-center">
                <div class="position-relative">
                    <img v-if="user.profile_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+user.profile_pic" />
                    <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                </div>
                <div class="mt-3">
                  <h4>{{user.firstname}} {{user.lastname}}</h4>
                  <p class=" mb-1">{{user.occupation}}</p>
                  <p class="text-muted font-size-sm">{{loggedUserAddress}}</p>
                  <button v-if="user.role_id == 2" class="btn btn-outline-primary">{{user.role_name}} Account</button>
                  <button v-else class="btn btn-outline-success">{{user.role_name}} Account</button>
                  <p class="mt-2 mb-1">Average Rating</p>
                </div>
              </div>
            </div>
          </div>
          <div class="card mt-3">
            
          </div>
        </div>
        <div class="col-md-8">
          <div class="card mb-3">
            <div class="card-body">
              <form @submit.prevent="submitJobData()">
                <div class="group">
                  <label for="user" class="label">Job Title</label>
                  <input v-model="jobData.job_title" type="text" class="input form-control" required>
                </div><p></p>
                <div class="group">
                  <label for="user" class="label">Job Type</label>
                  <select v-model="jobData.job_type_id" type="text" class="input form-control" required>
                    <option></option>
                    <option v-for="job in job_types" :value="job.job_type_id" :key="job.job_type_id">{{job.job_type_name}}</option>

                  </select>
                </div><p></p>
                <div class="group">
                  <label for="user" class="label">Job Description</label>
                  <textarea v-model="jobData.job_description" class="input form-control" rows="5" required></textarea>
                </div><p></p>
                <div class="group">
                  <label for="user" class="label">Compensation Price</label>
                  <input v-model="jobData.compensation" type="number" class="input form-control" required>
                </div><p></p>

                <button type="submit" class="btn btn-primary">Confirm and Hire</button>
              </form>
            </div>
          </div>



        </div>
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
        job_type_id: '',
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
    ...mapActions(['fetchWorkers', 'fetchCertifications','fetchUser', 'fetchJobTypes','addJobData']),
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
        
        this.$router.push('/requested_jobs');
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'user', 'job_types'])
  },
  async created(){
    await this.fetchWorkers()
    await this.fetchUser({user_id: this.$route.params.user_id})
    await this.fetchJobTypes()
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