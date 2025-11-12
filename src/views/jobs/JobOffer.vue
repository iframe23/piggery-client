<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Requested Job ID Number {{jobOffer.job_id}}</h5><hr>

      <div class="box-shadow2 rounded">
        <div class="card">
          <div class="card-header"><h5>{{jobOffer.job_title}}</h5>
            <h6 class="text-success mb-0"><strong>Compensation Price :</strong> Php {{jobOffer.compensation}} <span v-if="jobOffer.payment_status == 'Paid'">({{jobOffer.payment_status}})</span></h6>
          </div>
          <div class="card-body">
            <p><strong>Description :</strong> {{jobOffer.job_description}}</p>
            <p><strong>Date Requested :</strong> {{jobOffer.date_added}}</p>
            <p class=""><strong>Status :</strong> {{jobOffer.job_status}}</p>
            <p v-if="jobOffer.job_status == 'Cancelled'"><strong>Reason for Cancelling :</strong> {{jobOffer.cancel_reason}}</p><hr>
            <div class="row">
              <div class="col-12 col-md-2">
                <div><p v-if="jobOffer.job_status == 'Completed'"><strong>Rating and Comment :</strong> </p></div>
              </div>
              <div class="col-12 col-md-10">
                <div class="card comment" v-if="jobOffer.job_status == 'Completed'">
                  <div class="card-body rounded box-shadow1">
                        <div class="row">
                            <div class="col-3 col-md-2">
                                <!-- <img src="https://image.ibb.co/jw55Ex/def_face.jpg" class="img img-rounded img-fluid"/> -->
                                <img v-if="jobOffer.profile_pic != ''" class="img-rounded img-fluid rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+jobOffer.profile_pic" />
                                <img v-else class="img-rounded img-fluid rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                                <!-- <p class="text-secondary text-center">15 Minutes Ago</p> -->
                            </div>
                            <div class="col-9 col-md-10">

                              <a><strong>{{jobOffer.firstname}} {{jobOffer.lastname}}</strong></a>
                              <p><star-rating :inline="true" :star-size="20" :show-rating="false" :rating="jobOffer.rate" :read-only="true" :increment="0.01"></star-rating></p>

                              <div class="clearfix"></div>
                                <p>{{jobOffer.rate_comment}}</p>
                                <!-- <p>
                                    <a class="float-right btn btn-outline-primary ml-2"> <i class="fa fa-reply"></i> Reply</a>
                                    <a class="float-right btn text-white btn-danger"> <i class="fa fa-heart"></i> Like</a>
                              </p> -->
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card comment" v-if="jobOffer.payment_status == 'Paid'">
                  <div class="card-body rounded box-shadow3">
                        <div class="row">
                            <div class="col-3 col-md-2">
                                <!-- <img src="https://image.ibb.co/jw55Ex/def_face.jpg" class="img img-rounded img-fluid"/> -->
                                <img v-if="loggedUser.profile_pic != ''" class="img-rounded img-fluid rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+loggedUser.profile_pic" />
                                <img v-else class="img-rounded img-fluid rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                                <!-- <p class="text-secondary text-center">15 Minutes Ago</p> -->
                            </div>
                            <div class="col-9 col-md-10">
                              <a><strong>(Your Rating and Comment)</strong></a>
                              <p><star-rating :inline="true" :star-size="20" :show-rating="false" :rating="jobOffer.rate2" :read-only="true" :increment="0.01"></star-rating></p>

                                
                              <div class="clearfix"></div>
                                <p>{{jobOffer.rate_comment2}}</p>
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
            <button @click="submitAccept()" v-if="jobOffer.job_status == 'Pending'" class="btn btn-success">Accept Job</button>
            <button @click="submitReject()" v-if="jobOffer.job_status == 'Pending'" class="btn btn-danger ml-2">Reject</button>
            <button @click="primaryModal=true" v-if="jobOffer.job_status == 'Completed' && jobOffer.payment_status == ''" class="btn btn-primary">Confirm Receipt of Payment</button>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-md-4">
          <div>
            <div class="box-shadow2 rounded">
              <div class="card">
                 <div class="card-header text-center bg-success">Requested by</div>
                <div class="card-body">
                  <div></div>
                    <div class="d-flex flex-column align-items-center text-center">
                    <div class="position-relative">
                        <img v-if="jobOffer.profile_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+jobOffer.profile_pic" />
                        <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                    </div>
                    <div class="mt-3 text-left">
                      <h4 class="text-center">{{jobOffer.firstname}} {{jobOffer.lastname}}</h4><hr>
                      <p class=" mb-1">{{jobOffer.occupation}}</p>
                      <p class=" mb-1">Email: {{jobOffer.email}}</p>
                      <p class=" mb-1">Tel: {{jobOffer.contact_number}}</p>
                      <p class="text-muted font-size-sm mb-1">{{jobOffer.street}}, {{jobOffer.barangay}}, {{jobOffer.municipality}}, {{jobOffer.province}}</p>
                      <p class="">Average Rating :
                        <star-rating class="" :round-start-rating="false" :inline="true" :star-size="22"  :rating="averageRating2" :read-only="true" :increment="0.01"></star-rating>
                      </p>
                      <!-- <p class="">Average Rating</p> -->
                      <hr>
                      
                      <div class="text-center">
                        <router-link :to="'/user/'+jobOffer.user_id"><button class="btn btn-success btn-sm">View Profile</button></router-link>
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
                  <div class="card-header bg-success">Messages</div>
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



      <b-modal
        :title="'Confirm Receipt of Payment and Give Rating'"
        variant="primary"
        header-bg-variant="primary"
        content-class="border-primary"
        size="lg"
        v-model="primaryModal" 
        @ok="primaryModal = false"
        :hide-footer= true
      >
      <h5>How is {{jobOffer.firstname}} as your Job Recruiter?</h5><hr>
      
        <form @submit.prevent="makePay()">
          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-3">
                <label>Rating</label>		
              </div>

              <div class="col-9">
                <star-rating :star-size="30" v-model="rateData.rate2" required></star-rating>
              </div>
            </div>
          </div>


          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-3">
                <label>Comment</label>		
              </div>

              <div class="col-9">
                <textarea v-model="rateData.rate_comment2" class="input form-control" rows="5" required></textarea>
                <button type="submit" class="btn btn-primary mt-4">Confirm Receipt and Submit Rating</button>
              </div>
            </div>
          </div>
        </form>
      </b-modal>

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
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      loggedUserAddress: '',
      rateData: {
        job_id: '',
        rate2: 1,
        rate_comment2: '',
        payment_status: 'Paid'
      },
    }
  },
  methods: {
    ...mapActions(['accept','reject', 'fetchRequestedJob','fetchAverageRating2','fetchMessages', 'addMessage', 'fetchJobOffer', 'pay']),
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
      this.messageData.recipient_id = this.jobOffer.user_id
      this.messageData.job_id = this.jobOffer.job_id

      let response = await this.addMessage(this.messageData)

      console.log(response)
      response.dismissCountDown = 25;
      this.messageData.message = ''
      await this.fetchMessages({job_id:this.$route.params.job_id})
    },
    async submitAccept(){
      let response = await this.accept({job_id:this.$route.params.job_id})

      if(response.result == 'Success'){
          response.dismissCountDown = 10
          bus.$emit('alert_push', response)
          await this.fetchJobOffer({job_id:this.$route.params.job_id})
      } 
    },
    async submitReject(){
      let response = await this.reject({job_id:this.$route.params.job_id})

      if(response.result == 'Success'){
          response.dismissCountDown = 10
          bus.$emit('alert_push', response)
          await this.fetchJobOffer({job_id:this.$route.params.job_id})
      } 
    },
    async makePay(){
      this.rateData.job_id = this.$route.params.job_id

      let response = await this.pay(this.rateData)
    
      if(response.result == 'Success'){
          response.dismissCountDown = 10
          bus.$emit('alert_push', response)
          await this.fetchJobOffer({job_id:this.$route.params.job_id})
          this.primaryModal = false
      } 
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'user', 'jobOffer', 'messages', 'averageRating2'])
  },
  async created(){
    await this.fetchJobOffer({job_id:this.$route.params.job_id})
    await this.fetchMessages({job_id:this.$route.params.job_id})
    await this.fetchAverageRating2({service_seeker_id: this.jobOffer.user_id, payment_status:'Paid'})
    console.log(this.user)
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
    width:48px;
    height:48px;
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