<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Requested Job ID Number {{requestedJob.job_id}}</h5><hr>

      <div class="box-shadow2 rounded">
        <div class="card">
          <div class="card-header"><h5>{{requestedJob.job_title}}</h5>
            <h6 class="text-success mb-0"><strong>Compensation Price :</strong> Php {{requestedJob.compensation}} <span v-if="requestedJob.payment_status == 'Paid'">({{requestedJob.payment_status}})</span></h6>
          </div>
          <div class="card-body">
            <p><strong>Description :</strong> {{requestedJob.job_description}}</p>
            <p><strong>Date Requested :</strong> {{requestedJob.date_added}}</p>
            <p><strong>Status :</strong> {{requestedJob.job_status}}</p>
            <p v-if="requestedJob.job_status == 'Cancelled'"><strong>Reason for Cancelling :</strong> {{requestedJob.cancel_reason}}</p><hr>
            <div class="row">
              <div class="col-12 col-md-2">
                <div><p v-if="requestedJob.job_status == 'Completed'"><strong>Rating and Comment :</strong> </p></div>
              </div>
              <div class="col-12 col-md-10">
                <div class="card comment" v-if="requestedJob.job_status == 'Completed'">
                  <div class="card-body rounded box-shadow1">
                        <div class="row">
                            <div class="col-3 col-md-2">
                                <!-- <img src="https://image.ibb.co/jw55Ex/def_face.jpg" class="img img-rounded img-fluid"/> -->
                                <img v-if="loggedUser.profile_pic != ''" class="img-rounded img-fluid rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+loggedUser.profile_pic" />
                                <img v-else class="img-rounded img-fluid rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                                <!-- <p class="text-secondary text-center">15 Minutes Ago</p> -->
                            </div>
                            <div class="col-9 col-md-10">
                              <a><strong>(Your comment)</strong></a>
                              <p><star-rating :inline="true" :star-size="20" :show-rating="false" :rating="requestedJob.rate" :read-only="true" :increment="0.01"></star-rating></p>

                              <div class="clearfix"></div>
                                <p>{{requestedJob.rate_comment}}</p>
                                <!-- <p>
                                    <a class="float-right btn btn-outline-primary ml-2"> <i class="fa fa-reply"></i> Reply</a>
                                    <a class="float-right btn text-white btn-danger"> <i class="fa fa-heart"></i> Like</a>
                              </p> -->
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card comment" v-if="requestedJob.payment_status == 'Paid'">
                  <div class="card-body rounded box-shadow3">
                        <div class="row">
                            <div class="col-3 col-md-2">
                                <!-- <img src="https://image.ibb.co/jw55Ex/def_face.jpg" class="img img-rounded img-fluid"/> -->
                                <img v-if="requestedJob.profile_pic != ''" class="img-rounded img-fluid rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+requestedJob.profile_pic" />
                                <img v-else class="img-rounded img-fluid rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                                <!-- <p class="text-secondary text-center">15 Minutes Ago</p> -->
                            </div>
                            <div class="col-9 col-md-10">
                              <a><strong>{{requestedJob.firstname}} {{requestedJob.lastname}}</strong></a>
                              <p><star-rating :inline="true" :star-size="20" :show-rating="false" :rating="requestedJob.rate2" :read-only="true" :increment="0.01"></star-rating></p>

                              <div class="clearfix"></div>
                                <p>{{requestedJob.rate_comment2}}</p>
                                <!-- <p>
                                    <a class="float-right btn btn-outline-primary ml-2"> <i class="fa fa-reply"></i> Reply</a>
                                    <a class="float-right btn text-white btn-danger"> <i class="fa fa-heart"></i> Like</a>
                              </p> -->
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
    
            
            
            <button @click="primaryModal = true" v-if="requestedJob.job_status == 'On-going'" class="btn btn-primary">Mark as Complete</button>
            <button class="btn btn-primary" @click="openJobEdit" v-if="requestedJob.job_status == 'Pending'">Edit Job Request</button>
            <button class="btn btn-danger ml-2" @click="cancelModal = true" v-if="requestedJob.job_status == 'Pending'">Cancel Request</button>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-md-4">
          <div>
            <div class="box-shadow2 rounded">
              <div class="card">
                 <div class="card-header text-center bg-info">Hired Service Worker</div>
                <div class="card-body">
                  <div class="d-flex flex-column align-items-center text-center">
                    <div class="position-relative">
                        <img v-if="requestedJob.profile_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+requestedJob.profile_pic" />
                        <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                    </div>
                    <div class="mt-3 text-left">
                      <h4 class="text-center">{{requestedJob.firstname}} {{requestedJob.lastname}}</h4><hr>
                      <p class=" mb-1">{{requestedJob.occupation}}</p>
                      <p class=" mb-1">Email: {{requestedJob.email}}</p>
                      <p class=" mb-1">Tel: {{requestedJob.contact_number}}</p>
                      <p class="text-muted font-size-sm mb-1">{{requestedJob.street}}, {{requestedJob.barangay}}, {{requestedJob.municipality}}, {{requestedJob.province}}</p>
                      <p class="">Average Rating :
                        <star-rating class="" :round-start-rating="false" :inline="true" :star-size="22"  :rating="averageRating" :read-only="true" :increment="0.01"></star-rating>
                      </p><hr>
                      
                      <div class="text-center">
                        <router-link :to="'/user/'+requestedJob.user_id"><button class="btn btn-primary btn-sm">View Profile</button></router-link>
                      </div> 
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-8">
          <div class="box-shadow2 rounded">
            <div class="content">
              <div>
                <div class="card">
                  <div class="card-header bg-info">Messages</div>
                  <div class="card-body height3 chat-container">
                    <ul class="chat-list">
                      <li v-for="message in messages" :key="message.message_id" >
                        <div class="in" v-if="message.sender.user_id == loggedUser.user_id">
                          <div class="chat-img">
                            <!-- <img alt="Avtar" src="https://bootdey.com/img/Content/avatar/avatar1.png"> -->
                            <img v-if="message.sender.profile_pic != ''" class="rounded-circle border border-primary" :src="$api_url+'images/profile_pics/'+message.sender.profile_pic" />
                            <img v-else class="rounded-circle border border-primary"  :src="$base_url+'img/profile.jpg'" />
                          </div>
                          <div class="chat-body">
                            <div class="chat-message">
                              <h5>You</h5>
                              <p>{{message.message}}</p>
                            </div>
                          </div>
                        </div>

                        <div class="out" v-else>
                          <div class="chat-img">
                            <!-- <img alt="Avtar" src="https://bootdey.com/img/Content/avatar/avatar1.png"> -->
                            <img v-if="message.sender.profile_pic != ''" class="rounded-circle border border-success" :src="$api_url+'images/profile_pics/'+message.sender.profile_pic" />
                            <img v-else class="rounded-circle border border-success"  :src="$base_url+'img/profile.jpg'" />
                          </div>
                          <div class="chat-body">
                            <div class="chat-message">
                              <h5>{{message.sender.firstname}} {{message.sender.lastname}}</h5>
                              <p>{{message.message}}</p>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <div class="flex-grow-0 py-3 px-4 border-top">
                      <form class="input-group" @submit.prevent="sendMessage()">
                        <input v-model="messageData.message" type="text" class="form-control" placeholder="Type your message">
                        <button type="submit" class="btn btn-primary">Send</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>   

    <b-modal
      :title="'Mark as Complete'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="primaryModal" 
      @ok="primaryModal = false"
      :hide-footer= true
    >
    <h5>Give {{requestedJob.firstname}}'s rendered job a rating</h5><hr>
    
      <form @submit.prevent="submitRate()">
        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Rating</label>		
            </div>

            <div class="col-9">
              <star-rating :star-size="30" v-model="rateData.rate"></star-rating>
            </div>
          </div>
        </div>


        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Comment</label>		
            </div>

            <div class="col-9">
              <textarea v-model="rateData.rate_comment" class="input form-control" rows="5" required></textarea>
              <button type="submit" class="btn btn-primary mt-4">Submit Rating</button>
              <p class="font-italic">Marking as complete and submitting a rating means payment has also already been made.</p>
            </div>
          </div>
        </div>
      </form>
    </b-modal>



    <b-modal
      :title="'Cancel Job Request'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="cancelModal" 
      @ok="cancelModal = false"
      :hide-footer= true
    >
      <form @submit.prevent="submitCancellation()">
        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">
              <label>Reason for Cancelling</label>		
            </div>

            <div class="col-9">
              <textarea v-model="cancel.cancel_reason" class="input form-control" rows="5" required></textarea>
            </div>
          </div>
        </div>
        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-3">

            </div>

            <div class="col-9">
              <button type="submit" class="btn btn-primary mt-4">Confirm Cancellation</button>
            </div>
          </div>
        </div>
      </form>
    </b-modal>


    <b-modal
      :title="'Edit Job Request'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="editJobModal" 
      @ok="editJobModal = false"
      :hide-footer= true
    >
      <form @submit.prevent="editJobRequest()">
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

        <button type="submit" class="btn btn-primary">Confirm Job Edit</button>
      </form>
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
      cancelModal: false,
      editJobModal: false,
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
      messageData: {
        message: '',
        sender_id: '',
        recipient_id: '',
        job_id: '',
      },
      rateData: {
        job_id: '',
        rate: 1,
        rate_comment: '',
        job_status: 'Completed'
      },
      cancel:{
        job_id:'',
        job_status: '',
        cancel_reason:''
      },
      jobData: {
        job_id: '',
        job_title: '',
        job_type_id: '',
        job_description: '',
        compensation: '',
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
    ...mapActions(['fetchWorkers', 'fetchRequestedJob','fetchMessages', 'addMessage', 'fetchRequestedJobs', 'addRate', 'fetchAverageRating', 'editJob', 'fetchJobTypes']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    async sendMessage(){
      this.messageData.sender_id = this.loggedUser.user_id
      this.messageData.recipient_id = this.requestedJob.user_id
      this.messageData.job_id = this.requestedJob.job_id

      let response = await this.addMessage(this.messageData)

      console.log(response)
      response.dismissCountDown = 25;
      this.messageData.message = ''
      await this.fetchMessages({job_id:this.$route.params.job_id})
    },
    async submitRate(){
      this.rateData.job_id = this.requestedJob.job_id

      let response = await this.addRate(this.rateData)

      console.log(response)
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      
      if(response.result == 'Success'){
        await this.fetchRequestedJob({job_id:this.$route.params.job_id})
        this.primaryModal = false
      }
    },
    async submitCancellation(){
      this.cancel.job_id = this.requestedJob.job_id
      this.cancel.job_status = 'Cancelled'

      let response = await this.editJob(this.cancel)

      console.log(response)
      
      if(response.result == 'Success'){
        await this.fetchRequestedJob({job_id:this.$route.params.job_id})
        response.dismissCountDown = 25;
        response.message = 'You Have successfully cancelled this requested Job!'
        bus.$emit('alert_push', response);
        this.cancelModal = false
      }
    },
    async editJobRequest(){
      let response = await this.editJob(this.jobData)

      console.log(response)
      
      if(response.result == 'Success'){
        await this.fetchRequestedJob({job_id:this.$route.params.job_id})
        response.dismissCountDown = 25;
        response.message = 'You Have successfully edited this requested Job!'
        bus.$emit('alert_push', response);
        this.editJobModal = false
      }
    },
    async openJobEdit(){
      this.jobData.job_id = this.requestedJob.job_id
      this.jobData.job_title = this.requestedJob.job_title
      this.jobData.job_type_id = this.requestedJob.job_type_id
      this.jobData.job_description = this.requestedJob.job_description
      this.jobData.compensation = this.requestedJob.compensation

      this.editJobModal = true
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'user', 'requestedJob', 'messages', 'averageRating', 'job_types'])
  },
  async created(){
    await this.fetchRequestedJob({job_id:this.$route.params.job_id})
    await this.fetchMessages({job_id:this.$route.params.job_id})
    await this.fetchAverageRating({service_worker_id: this.requestedJob.user_id, job_status:'Completed'})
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



.chat-container{
  height: 490px;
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
    width:45px;
    height:45px;
}

.chat-list .chat-message {
    -webkit-border-radius: 50px;
    -moz-border-radius: 50px;
    border-radius: 50px;
    background: #5a99ee;
    display: inline-block;
    padding: 10px 20px;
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
</style>