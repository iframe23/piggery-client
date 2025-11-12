<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Nutritional Management</h5><hr>

      <div class="row">
        <div class="col-md-5">
          <div class="box-shadow2 rounded">
            <form @submit.prevent="submitNutritional()" class="p-4">
              <div>
                <div class="">
                  <div class="group">
                    <label class="label">Feed Brand</label>
                    <select v-model="nutritional.feed_id" class="form-control input mb-3" required>
                      <option></option>
                      <option v-for="feed in feeds" v-bind:key="feed.feed_id" :value="feed.feed_id">{{feed.feed_brand}}</option>
                    </select>	
                  </div>
                  <div class="group">
                    <label class="label">Feed Type</label>
                    <select v-model="nutritional.feed_type_id" class="form-control input mb-3" required>
                      <option></option>
                      <option v-for="feed in feedTypes" v-bind:key="feed.feed_type_id" :value="feed.feed_type_id">{{feed.feed_type_name}}</option>
                    </select>	
                  </div>
                  <div class="group">
                    <label class="label">Nutritional Content</label>
                    <textarea v-model="nutritional.nutritional_content" class="input form-control mb-3" rows="3" required></textarea>
                  </div>
                  <div class="group">
                    <label class="label">Pig's Age (in days)</label>
                    <input type="number" v-model="nutritional.age" class="input form-control mb-3" required>
                  </div>
                  <div class="group">
                    <label class="label">Pig's Weight (kgs)</label>
                    <input type="number" v-model="nutritional.weight" class="input form-control mb-3" required>
                  </div>
                  <hr > 
                  <div class="group">
                    <input type="submit" class="btn btn-primary" value="Submit Query">
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div class="col-md-7">
          <div class="box-shadow2 rounded">
            <div class="content">
              <div>
                <div class="card">
                  <div class="card-header bg-success">Nutritional Management Logs</div>
                  <div class="card-body height3 chat-container">
                    <ul class="chat-list">
                      <li v-for="log in nutritionalLogs" :key="log.message_id" >
                        <div class="in" v-if="log.sender_id != 0">
                          <div class="chat-img">
                            
                            <img class="rounded-circle border border-primary"  :src="$base_url+'img/profile.jpg'" />
                          </div>
                          <div class="chat-body">
                            <div class="chat-message">
                              <h5>You</h5>
                              <p class="mb-2" v-html="log.message"></p>
                              <i>Sent: {{log.time_stamp}}</i>
                            </div>
                          </div>
                        </div>

                        <div class="out" v-else>
                          <div class="chat-img">
                            
                            <img class="rounded-circle border border-success"  :src="$base_url+'img/chat-avatar.jpg'" />
                          </div>
                          <div class="chat-body">
                            <div class="chat-message">
                              <h5>System Bot</h5>
                              <p class="mb-2 text-left" v-html="log.message"></p>
                              <i>Sent: {{log.time_stamp}}</i>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div class="flex-grow-0 py-3 px-4 border-top">
                    </div>
                  </div>  
                </div>
              </div>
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
  name: 'Requested Jobs',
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
      loggedUserAddress: '',
      nutritional: {
        feed_id:'',
        feed_type_id:'',
        user_id:'',
        nutritional_content:'',
        age:'',
        weight: '',
        result:'',
        right: false
      }
    }
  },
  methods: {
    ...mapActions(['fetchWorkers', 'fetchFeedTypes','fetchUser', 'addFeedQuality','addNutritional', 'fetchNutritionalLogs', 'fetchRequestedJobs', 'fetchFeeds']),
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
    async submitNutritional(){
      this.nutritional.user_id = this.loggedUser.user_id
      this.nutritional.result = this.getFeedTypeRecommendation()
      
      let response = await this.addNutritional(this.nutritional)

      console.log(response)
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      
      if(response.result == 'Success'){
        
        await this.fetchNutritionalLogs({user_id: this.loggedUser.user_id})
        this.nutritional.feed_id = ''
        this.nutritional.feed_type_id = ''
        this.nutritional.nutritional_content = ''
        this.nutritional.weight = ''
        this.nutritional.age = ''
      }
    },
    getFeedTypeRecommendation(){  
      let weeks = parseInt(this.nutritional.age) / 7
      let ideal_feed_type = 0

      if (weeks < 3 ){
        ideal_feed_type = 1
      }else if (weeks >= 3 && weeks < 10){
        ideal_feed_type = 2
      } else if (weeks >= 10 && weeks < 18){
        ideal_feed_type = 3
      } else if (weeks >= 18){
        ideal_feed_type = 4
      } 

      if (ideal_feed_type != this.nutritional.feed_type_id ){
        this.nutritional.right = false
        return "You are not feeding the appropriate Feed Type for this age of the pig. You should be using "+this.feedTypes[ideal_feed_type-1].feed_type_name+" Feeds."
      } else {
        this.nutritional.right = true
        return "You are using the right Feed Type for this age of the pig. Good Job!"
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'user', 'requestedJobs', 'feeds', 'feedTypes', 'nutritionalLogs'])
  },
  async created(){
    await this.fetchUser({user_id: this.$route.params.user_id})
    await this.fetchNutritionalLogs({user_id: this.loggedUser.user_id})
    await this.fetchFeeds()
    await this.fetchFeedTypes()
    console.log(this.user)  
    this.loggedUserAddress = this.titleCase(this.user.province+', '+this.user.municipality+', '+this.user.barangay+', '+this.user.street)
  }
}
</script>

<style>
.chat-container{
  max-height: 490px;
  overflow-y: scroll;
}

.chat-list {
    padding: 0;
    font-size: .8rem;
}

.chat-list li {
    margin-bottom: 10px;
    overflow: auto;
    color: #ffffff;
}

.chat-list .chat-img {
    float: left;
    width: 48px;
}

.chat-list .chat-img img {
    -webkit-border-radius: 50px;
    -moz-border-radius: 50px;
    border-radius: 50px;
    object-fit: cover;
    width:48px;
    height:48px;
}

.chat-list .chat-message {
    -webkit-border-radius: 30px;
    -moz-border-radius: 30px;
    border-radius: 30px;
    background: #5a99ee;
    display: inline-block;
    padding: 15px 30px;
    position: relative;
}

.chat-list .chat-message:before {
    content: "";
    position: absolute;
    top: 15px;
    width: 0;
    height: 0;
}

.chat-list .chat-message h5 {
    margin: 0 0 5px 0;
    font-weight: 600;
    line-height: 100%;
    font-size: .9rem;
}

.chat-list .chat-message p {
    line-height: 18px;
    margin: 0;
    padding: 0;
}

.chat-list .chat-body {
    margin-left: 20px;
    float: left;
    width: 70%;
}

.chat-list .in .chat-message:before {
    left: -12px;
    border-bottom: 20px solid transparent;
    border-right: 20px solid #5a99ee;
}

.chat-list .out .chat-img {
    float: right;
}

.chat-list .out .chat-body {
    float: right;
    margin-right: 20px;
    text-align: right;
}

.chat-list .out .chat-message {
    background: #afaeae;
}

.chat-list .out .chat-message:before {
    right: -12px;
    border-bottom: 20px solid transparent;
    border-left: 20px solid #afaeae;
}

.main-body {
    padding: 15px;
}
.profile-pix{
  object-fit: cover;
  width:180px;
  height:180px;
}

.profile-pix-sm{
  object-fit: cover;
  width:26px;
  height:26px;
  margin: 0 5px;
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