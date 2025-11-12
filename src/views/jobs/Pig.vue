<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0"><router-link :to="'/growth'">Growth Monitoring </router-link> \ View Pig</h5><hr>

      <div class="">
        <div class="d-flex justify-content-left align-items-center">
          <p class="mb-0 mr-3">My Pig</p>
          <button @click="analyze()" class="btn btn-sm btn-primary mr-3">Analyze Growth</button>
          <button @click="predictModal = true" class="btn btn-sm btn-primary mr-3">Predict Growth</button>
          <button class="btn btn-sm btn-primary" @click="primaryModal = true">Edit Data</button>
        </div> <hr>
      </div>


      <div class="row gutters-sm">
        <div class="col-md-4 mb-3">
          <div class="card">
            <div class="card-body box-shadow2 rounded">
              <div class="d-flex flex-column align-items-center text-center">
                <input ref="profilePicBtn" class="d-none" @change="handleFileUpload('pig_pic')" type="file" name="" id="">
                <div @mouseenter="hovered = true" @mouseleave="hovered = false" class="position-relative">
                    <img v-if="pig.pig_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/pig_pics/'+pig.pig_pic" />
                    <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/pig-avatar.jpg'" />
                    <div v-if="hovered==true">
                        <div @click="profilePicBtnClick()" class="profile-pic-upload-btn d-flex align-items-center justify-content-center text-primary fs-2">
                            <a type="button" class="pl-1 pr-1 d-inline-block"><span class="fa fa-camera mr-2"></span><span class="d-none d-lg-inline"> Upload Photo</span></a>
                        </div>
                    </div>
                </div>
                <div class="mt-3">
                  <h4>{{pig.pig_name}}</h4><hr>
                  <button class="btn btn-outline-primary">Swine Profile Information</button>
                </div>
              </div>
            </div>
          </div>
          <div class="card mt-3">
            
          </div>
        </div>
        <div class="col-md-8">
          <div class="card mb-3">
            <div class="card-body box-shadow2 rounded">
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Pig Name</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.pig_name}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Pig Breed</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.pig_breed}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Gender</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.gender}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Birthdate</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{$moment(this.pig.birthdate).format("MMMM D, YYYY")}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Age</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{age}} days
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Weight</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.weight}} kgs
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Life Status</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.life_status}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Maternity Status</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  <span v-if="pig.maternity_status =''">Not Pregnant</span>
                  <span v-else>{{pig.maternity_status}}</span>
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-3">
                  <h6 class="mb-0">Purpose</h6>
                </div>
                <div class="col-sm-9 text-muted">
                  {{pig.purpose}}
                </div>
              </div>
              <hr>
              <div class="row">
                <div class="col-sm-12">
                  
                  
                </div>
              </div>
            </div>
          </div>

          <div class="row gutters-sm">
            <div class="col-sm-12 mb-3">

            </div>
          </div>

          <div class="row gutters-sm" v-if="loggedUser.role_id != 3">
            <div class="col-sm-12 mb-3">
            
            </div>
          </div>



        </div>
      </div>
    </div> 





    <b-modal
      :title="'Edit Pig Information'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="primaryModal" 
      @ok="primaryModal = false"
      :hide-footer= true
    >
    
      <form @submit.prevent="submitEditPig()">
        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Pig Name</label>		
            </div>

            <div class="col-9">
              <input v-model="pig.pig_name" type="text" class="input form-control" required>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Birthdate</label>		
            </div>

            <div class="col-9">
              <input v-model="pig.birthdate" type="date" class="input form-control" required>
            </div>
          </div>
        </div>
      

        <div class="form-group">
            <div class="row align-items-center">
              <div class="col-3">
                <label>Gender</label>		
              </div>

              <div class="col-9">
                <div class="form-check form-check-inline">
                  <label class="form-check-label text-secondary">
                    <input v-model="pig.gender" class="form-check-input" type="radio" id="inlineRadio1" value="Male" required> Male
                  </label>
                </div>
                <div class="form-check form-check-inline">
                  <label class="form-check-label text-secondary">
                    <input v-model="pig.gender" class="form-check-input" type="radio" id="inlineRadio2" value="Female" required> Female
                  </label>
                </div>
              </div>
          </div>
        </div>

        <div class="form-group">
            <div class="row align-items-center">
              <div class="col-3">
                <label>Weight (kgs)</label>		
              </div>

              <div class="col-9">
                <input v-model="pig.weight" type="number" class="input form-control" required>
              </div>
            </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Pig Breed</label>		
            </div>

            <div class="col-9">
              <select v-model="pig.pig_breed" class="input form-control" required>
                <option value=""></option>
                <option value="Large White">Large White</option>
                <option value="Land Race">Land Race</option>
                <option value="Duroc">Duroc</option>
                <option value="Yorkshire">Yorkshire</option>
                <option value="Berkshire">Berkshire</option>
                <option value="Hampshire">Hampshire</option>
                <option value="Native Pig">Native Pig</option>
                <option value="Pie Train">Pie Train</option>
                <option value="Crossbreed">Crossbreed</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Life Status</label>		
            </div>

            <div class="col-9">
              <select v-model="pig.life_status" class="input form-control" required>
                <option value=""></option>
                <option value="Alive">Alive</option>
                <option value="Deceased">Deceased</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-group" v-if="pig.gender = 'Female'">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Maternity Status</label>		
            </div>

            <div class="col-9">
              <select v-model="pig.maternity_status" class="input form-control" required>
                <option value=""></option>
                <option value="Pregnant">Pregnant</option>
                <option value="Not Pregnant">Not Pregnant</option>
              </select>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Purpose</label>		
            </div>

            <div class="col-9">
              <textarea v-model="pig.purpose" rows="3" class="input form-control" required></textarea>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">

            </div>

            <div class="col-9">
              <input type="submit" class="btn btn-primary" value="Confirm Edit Pig Info">
            </div>
          </div>
        </div>
      </form>
    </b-modal>  




    <b-modal
      :title="'Analyze Pig Growth - '+pig.pig_name"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="analyzeModal" 
      @ok="analyzeModal = false"
      :hide-footer= true
    >
       <div class="card-body height3 chat-container">
          <ul class="chat-list">
            <li>
              <div class="in">
                <div class="chat-img">
                  <!-- <img alt="Avtar" src="https://bootdey.com/img/Content/avatar/avatar1.png"> -->
                  <img class="rounded-circle border border-primary"  :src="$base_url+'img/chat-avatar.jpg'" />
                </div>
                <div class="chat-body">
                  <div class="chat-message">
                    <p>{{analyzeResult}}</p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div> 
      <hr>
      <p class="text-right"><i>*This module will analyze the pig's growth, whether it has the right weight according to it's age.</i></p>
    </b-modal>  




    <b-modal
      :title="'Predict Growth of - '+pig.pig_name"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="predictModal" 
      @ok="predictModal = false"
      :hide-footer= true
    >
      <div class="form-group">
        <div class="row align-items-center">
          <div class="col-2">
            <label>Input days</label>		
          </div>

          <div class="col-6">
            <input v-model="daysToPredict" type="number" class="input form-control" required>
          </div>
          <div class="col-3">
            <button class="btn btn-sm btn-primary" @click="predict()">Predict</button>
          </div>
        </div>
      </div><hr>

       <div class="card-body height3 chat-container">
          <ul class="chat-list">
            <li>
              <div class="in">
                <div class="chat-img">
                  <!-- <img alt="Avtar" src="https://bootdey.com/img/Content/avatar/avatar1.png"> -->
                  <img class="rounded-circle border border-primary"  :src="$base_url+'img/chat-avatar.jpg'" />
                </div>
                <div class="chat-body">
                  <div class="chat-message">
                    <p>{{predictResult}}</p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div> 
      <hr>
      <p class="text-right"><i>*This module will analyze the pig's growth, whether it has the right weight according to it's age.</i></p>
    </b-modal>  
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
      analyzeModal: false,
      predictModal: false,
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
      analyzeResult:'',
      predictResult:'',
      loggedUserAddress: '',
      hovered: false,
      age: 0,
      daysToPredict:0
    }
  },
  methods: {
    ...mapActions(['fetchWorkers', 'fetchCertifications', 'submitFile2','fetchPig','editPig', 'addJobData', 'fetchRequestedJobs']),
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
    },
    profilePicBtnClick(){
        this.$refs.profilePicBtn.click()
    },
    async handleFileUpload(destination){
        let formData = new FormData();

        if(destination == 'pig_pic'){
            formData.append('file', this.$refs.profilePicBtn.files[0]);
        } else if(destination == 'birth_cert'){
            formData.append('file', this.$refs.birthCertBtn.files[0]);
        } else if(destination == 'good_moral'){
            formData.append('file', this.$refs.goodMoralBtn.files[0]);
        } else if(destination == 'certification'){
            formData.append('file', this.$refs.certificationBtn.files[0]);
        } else if(destination == 'form_138'){
            formData.append('file', this.$refs.form138Btn.files[0]);
        } else if(destination == 'valid_id'){
            formData.append('file', this.$refs.validIDBtn.files[0]);
        }

        formData.append('pig_id', this.$route.params.pig_id);
        formData.append('destination', destination);

        console.log(this.file)
        let response = await this.submitFile2(formData)

        if(response.result == 'Success'){
            response.dismissCountDown = 10
            bus.$emit('alert_push', response)
            await this.fetchPig({pig_id: this.$route.params.pig_id})
        }
    },
    async submitEditPig(){
      let response = await this.editPig(this.pig)
      await this.fetchPig({pig_id: this.$route.params.pig_id})
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      this.primaryModal=false
    },
    async analyze(){  
      let weeks = this.age / 7
      let ideal_weight = 0
      let max_ideal_weight = 0
      let weight_difference = 0
      let result = ''

      if (weeks < 4 ){
        ideal_weight = 1
        max_ideal_weight = 6
      }else if (weeks >= 4 && weeks < 6){
        ideal_weight = 7
        max_ideal_weight = 11
      } else if (weeks >= 6 && weeks < 8){
        ideal_weight = 12
        max_ideal_weight = 20
      } else if (weeks >= 8 && weeks < 10){
        ideal_weight = 21
        max_ideal_weight = 29
      } else if (weeks >= 10 && weeks < 12){
        ideal_weight = 30
        max_ideal_weight = 39
      } else if (weeks >= 12 && weeks < 14){
        ideal_weight = 40
        max_ideal_weight = 50
      } else if (weeks >= 14 && weeks < 16){
        ideal_weight = 51
        max_ideal_weight = 64
      } else if (weeks >= 16 && weeks < 18){
        ideal_weight = 65
        max_ideal_weight = 79
      } else if (weeks >= 18 && weeks < 20){
        ideal_weight = 80
        max_ideal_weight = 94
      } else if (weeks >= 20 && weeks < 22){
        ideal_weight = 95
        max_ideal_weight = 109
      } else if (weeks >= 22){
        ideal_weight = 110
        max_ideal_weight = 115
      } 

      if(this.pig.weight >= ideal_weight && this.pig.weight <= max_ideal_weight){
        result = this.pig.pig_name+"'s actual weight is "+this.pig.weight+" kgs, therefore its weight is within the ideal weight, and we can conclude it is healthy, Good Job!"

      } else if(this.pig.weight < ideal_weight) {
        let difference = ideal_weight - this.pig.weight
        result = this.pig.pig_name+"'s actual weight is "+this.pig.weight+" kgs, therefore its weight is "+difference+" kg(s) lesser than the ideal weight, and we can conclude it might be malnourished."
      } else if(this.pig.weight > max_ideal_weight) {
        let difference = this.pig.weight - max_ideal_weight
        result = this.pig.pig_name+"'s actual weight is "+this.pig.weight+" kgs, therefore its weight is "+difference+" kg(s) heavier than the maximum ideal weight, and we can conclude it might be overweight."
      }

      this.analyzeResult = this.pig.pig_name+"'s age is "+this.age+" days. The minimum ideal weight for this age is supposed to be "+ideal_weight+
      " kgs, and the maximum ideal weight should be "+max_ideal_weight+" kgs. "+result

      this.analyzeModal = true
    },
    async predict(){  
      let weeks = (this.age + parseInt(this.daysToPredict)) / 7
      let ideal_weight = 0
      let max_ideal_weight = 0
      let result = ''
      console.log(weeks)
      if (weeks < 4 ){
        ideal_weight = 1
        max_ideal_weight = 6
      }else if (weeks >= 4 && weeks < 6){
        ideal_weight = 7
        max_ideal_weight = 11
      } else if (weeks >= 6 && weeks < 8){
        ideal_weight = 12
        max_ideal_weight = 20
      } else if (weeks >= 8 && weeks < 10){
        ideal_weight = 21
        max_ideal_weight = 29
      } else if (weeks >= 10 && weeks < 12){
        ideal_weight = 30
        max_ideal_weight = 39
      } else if (weeks >= 12 && weeks < 14){
        ideal_weight = 40
        max_ideal_weight = 50
      } else if (weeks >= 14 && weeks < 16){
        ideal_weight = 51
        max_ideal_weight = 64
      } else if (weeks >= 16 && weeks < 18){
        ideal_weight = 65
        max_ideal_weight = 79
      } else if (weeks >= 18 && weeks < 20){
        ideal_weight = 80
        max_ideal_weight = 94
      } else if (weeks >= 20 && weeks < 22){
        ideal_weight = 95
        max_ideal_weight = 109
      } else if (weeks >= 22){
        ideal_weight = 110
        max_ideal_weight = 115
      } 

      // if(this.pig.weight >= ideal_weight && this.pig.weight <= max_ideal_weight){
      //   result = "After "+this.daysToPredict+" days, "+this.pig.pig_name+"'s actual weight is expected to be "+ideal_weight+" - "+max_ideal_weight+" kgs, based on normal conditions and according to statistics."

      // } else if(this.pig.weight < ideal_weight) {
      //   let difference = ideal_weight - this.pig.weight
      //   result = this.pig.pig_name+"'s actual weight is "+this.pig.weight+" kgs, therefore its weight is "+difference+" kg(s) lesser than the ideal weight, and we can conclude it might be malnourished."
      // } else if(this.pig.weight > max_ideal_weight) {
      //   let difference = this.pig.weight - max_ideal_weight
      //   result = this.pig.pig_name+"'s actual weight is "+this.pig.weight+" kgs, therefore its weight is "+difference+" kg(s) heavier than the maximum ideal weight, and we can conclude it might be overweight."
      // }

      this.predictResult = "After "+this.daysToPredict+" days, "+this.pig.pig_name+"'s actual weight is expected to become "+ideal_weight+" - "+max_ideal_weight+" kgs, based on normal conditions and according to statistics in relevance to age to weight ratio."
    },
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'pig', 'requestedJobs'])
  },
  async created(){
    
    await this.fetchRequestedJobs({service_seeker_id:this.loggedUser.user_id})
    await this.fetchPig({pig_id: this.$route.params.pig_id})

    let end = this.$moment();
    let start = this.$moment(this.pig.birthdate).add(1, 'days');

    while (start.isBefore(end) == true) {
      this.age++  
      start = start.add(1, 'days')
    }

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