<template>
  <div class="container">
    <div class="main-body">
          <!-- Breadcrumb -->
          <nav aria-label="breadcrumb" class="main-breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a href="index.html">Home</a></li>
              <li class="breadcrumb-item"><a href="javascript:void(0)">User</a></li>
              <li class="breadcrumb-item active" aria-current="page">User Profile</li>
            </ol>
          </nav>
          <!-- /Breadcrumb -->
    
          <div class="row gutters-sm">
            <div class="col-md-4 mb-3">
              <div class="card">
                <div class="card-body box-shadow2 rounded">
                  <div class="d-flex flex-column align-items-center text-center">

                    <div @mouseenter="hovered = true" @mouseleave="hovered = false" class="position-relative">
                        <img v-if="user.profile_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+user.profile_pic" />
                        <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                    </div>
                    <div class="mt-3">
                      <h4>{{user.firstname}} {{user.lastname}}</h4>
                      <p class=" mb-1">{{user.occupation}}</p>
                      <p class="text-muted font-size-sm">{{userAddress}}</p>
                      <button v-if="user.role_id == 2" class="btn btn-outline-primary">{{user.role_name}} Account</button>
                      <button v-else class="btn btn-outline-success">{{user.role_name}} Account</button>
                      <p class="mt-4 mb-1 " v-if="user.role_id == 2">Average Rating :
                        <star-rating class="" :round-start-rating="false" :inline="true" :star-size="22"  :rating="averageRating" :read-only="true" :increment="0.01"></star-rating>
                      </p>
                      <p class="mt-4 mb-1 " v-if="user.role_id == 3">Average Rating :
                        <star-rating class="" :round-start-rating="false" :inline="true" :star-size="22"  :rating="averageRating2" :read-only="true" :increment="0.01"></star-rating>
                      </p>
                      <ul class="list-group list-group-flush rounded" v-if="loggedUser.role_id == 3">
                        <li class="list-group-item d-flex justify-content-center align-items-center flex-wrap">
                          <button v-if="loggedUser.user_status == 'Active'" class="btn btn-lg btn-primary text-center"><router-link class="text-light" :to="'/hire/'+user.user_id">Hire this Worker</router-link></button>
                          <button v-else class="btn btn-lg btn-primary text-center">Hire this Worker</button>
                          <span class="text-danger text-center mt-1 font-italic" v-if="loggedUser.user_status != 'Active'">You need to be an active user first before you can Hire</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card mt-3">
                <ul class="list-group list-group-flush box-shadow2 rounded">
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-globe mr-2 icon-inline"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>Website</h6>
                    <span class="text-muted">{{user.website}}<span v-if="user.website == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-twitter mr-2 icon-inline text-info"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>Twitter</h6>
                    <span class="text-muted">{{user.twitter}}<span v-if="user.twitter == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-instagram mr-2 icon-inline text-danger"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>Instagram</h6>
                    <span class="text-muted">{{user.instagram}}<span v-if="user.instagram == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-facebook mr-2 icon-inline text-primary"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</h6>
                    <span class="text-muted">{{user.facebook}}<span v-if="user.facebook == ''">N/A</span></span>
                  </li>
                </ul>
              </div>

              <div class="card mt-3">
                <div class="card-body text-center">
                  <h5 class="text-center">{{user.firstname}}'s Geolocation</h5><hr>
                  <!-- latitude is 3d (written first)
                  longitude is 2d (written second) -->
                  <iframe v-if="user.latitude != 0 && user.longitude != 0" :src="'https://www.google.com/maps/embed?pb=!1m21!1m12!1m3!1d126942.06647933007!2d'+user.longitude+'!3d'+user.latitude+'!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m6!3e6!4m0!4m3!3m2!1d'+user.latitude+'!2d'+user.longitude+'!5e0!3m2!1sen!2sph!4v1649063085111!5m2!1sen!2sph'" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                  <a v-if="user.latitude != 0 && user.longitude != 0" target="_blank" :href="'https://www.google.com/maps/dir//'+user.latitude+','+user.longitude+'/@'+user.latitude+','+user.longitude+',11z/data=!5m1!1e1'">View more on google maps</a>
                  <p class="text-left" v-if="user.latitude == 0 && user.longitude == 0">Your Location is not yet set. Click get Location.</p>
                  <p class="text-left text-primary font-italic" v-if="user.latitude == 0 && user.longitude == 0">Why I need to provide this?</p>
                  <p class="text-left" v-if="user.latitude == 0 && user.longitude == 0"> - Location is a crucial component mainly for the interaction between the Service Workers and Service Finders, for them 
                      to easily find and get in touch with each other.</p>
                  <p class="text-left" v-if="user.latitude == 0 && user.longitude == 0"> - Note that your location estimate can be generated more accurately if you use your phone.</p>
                  <div></div>
                </div>
              </div>
            </div>
            <div class="col-md-8">
              <div class="card mb-3">
                <div class="card-body box-shadow2 rounded">
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Full Name</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{user.firstname+' '+user.middlename+' '+user.lastname}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Gender</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{user.gender}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Birthdate</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{user.birthdate}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Email</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{user.email}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Phone</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{user.contact_number}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Address</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{userAddress}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">User Status</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      <span class="text-danger" v-if="user.user_status == ''">Inactive</span>
                      <span class="text-warning" v-else-if="user.user_status == 'Pending'">Pending for Approval</span>
                      <span class="text-danger" v-else-if="user.user_status == 'Disapproved'">{{user.user_status}} Account</span>
                      <span v-else>{{user.user_status}}</span>
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-12">
                      <button v-if="user.user_status == 'Pending' && user.role_id == 1" @click="changeUserStatus('Active')" class="btn btn-primary">Approve this User</button>
                      <button v-if="user.user_status == 'Pending' && user.role_id == 1" @click="changeUserStatus('Disapproved')" class="ml-2 btn btn-danger">Disapprove this User</button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="box-shadow2 rounded">
                <b-tabs content-class="">
                  <b-tab title="Valid ID" active>
                    <div class="row gutters-sm">
                      <div class="col-sm-12 mb-3">
                        <div class=" h-100">
                          <div class="">
                            <h6 class="d-flex align-items-center mb-3"><i class="material-icons text-info mr-2">
                              (Photo for)</i>Identification Card (ID)
                            </h6>

                            <div class="card pl-5 mr-5 pr-5 ml-5">
                              <img v-if="user.valid_id != ''" class="rounded border border-primary" :src="this.$api_url+'images/valid_ids/'+user.valid_id" />
                              <img v-else class="rounded border border-primary"  :src="this.$base_url+'img/id.png'" />
                            </div>   
                          </div>
                        </div>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab title="Certifications" v-if="user.role_id != 3">
                    <div class="row gutters-sm" v-if="user.role_id != 3">
                      <div class="col-sm-12 mb-3">
                        <div class="h-100">
                          <div class="">
                            <h6 class="d-flex align-items-center mb-3"><i class="material-icons text-info mr-2">
                              (images of)</i>Certifications
                            </h6>
                            <div class="card" v-for="(certificate, index) in certifications" v-bind:key="index">
                              <div class="card-header">
                                <h5>{{index+1}}.{{certificate.certification_name}}</h5>
                              </div>
                              <div class="card-body">
                                <p class="card-text">{{certificate.certification_description}}</p>
                                <p class="card-text">Acquired on {{certificate.date_acquired}}</p>
                                <img class="border rounded border-primary" width="100%" :src="$api_url+'images/certifications/'+certificate.certification_path" />
                              </div>
                            </div><hr>
                          </div>
                        </div>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab title="Portfolio" v-if="user.role_id != 3">
                    <p>*Jobs Completed and Ratings*</p><hr>
                    <p class="font-italic" v-if="jobOffers.length == 0">No Completed Jobs Yet.</p>
                    <div class="card comment" v-for="job in jobOffers" :key="job.job_id">
                      <div class="card-body rounded box-shadow1">
                          <div class="row">
                              <div class="col-md-2">
                                  <!-- <img src="https://image.ibb.co/jw55Ex/def_face.jpg" class="img img-rounded img-fluid"/> -->
                                  <img v-if="job.profile_pic != ''" class="img-rounded img-fluid rounded-circle border border-primary" :src="$api_url+'images/profile_pics/'+job.profile_pic" />
                                  <img v-else class="img-rounded img-fluid rounded-circle border border-primary"  :src="$base_url+'img/profile.jpg'" />
                                  <!-- <p class="text-secondary text-center">15 Minutes Ago</p> -->
                              </div>
                              <div class="col-md-10">
                                  <p>
                                      <a><strong>Requested by : {{job.firstname}} {{job.lastname}}</strong></a><star-rating class="float-right" :inline="true" :star-size="20" :show-rating="false" :rating="job.rate" :read-only="true" :increment="0.01"></star-rating>
                                      <p><strong>Job Title : </strong> {{job.job_title}}</p>
                                      

                                </p>
                                <div class="clearfix"></div>
                                  <p class="mb-1">{{job.rate_comment}}</p>
                                  <!-- <p>
                                      <a class="float-right btn btn-outline-primary ml-2"> <i class="fa fa-reply"></i> Reply</a>
                                      <a class="float-right btn text-white btn-danger"> <i class="fa fa-heart"></i> Like</a>
                                </p> -->
                              </div>
                          </div>
                      </div>
                    </div>
                  </b-tab>
                </b-tabs>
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
import StarRating from 'vue-star-rating'

export default {
  name: 'Landing',
  components:{
    Navbar,
    StarRating
  },
  data(){
    return{
      certificationModal: false,
      certification: {
        certification_name: '',
        certification_description: '',
        date_acquired: ''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      userAddress: '',
      hovered: false
    }
  },
  methods: {
    ...mapActions(['fetchUser', 'fetchLoggedUser', 'fetchCertifications', 'editUserStatus', 'fetchAverageRating','fetchAverageRating2', 'fetchJobOffers']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    async changeUserStatus(status){
      let response = await this.editUserStatus({user_id:this.user.user_id,user_status:status})

      if(response.result == 'Success'){
          response.dismissCountDown = 10
          bus.$emit('alert_push', response)
          await this.fetchUser({user_id: this.$route.params.user_id})  
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'certifications', 'user', 'averageRating', 'averageRating2', 'jobOffers'])
  },
  async created(){
    console.log(this.loggedUser)
    await this.fetchCertifications({user_id: this.$route.params.user_id})
    await this.fetchUser({user_id: this.$route.params.user_id})  
    await this.fetchAverageRating({service_worker_id: this.$route.params.user_id, job_status:'Completed'})
    await this.fetchAverageRating2({service_seeker_id: this.$route.params.user_id, payment_status:'Paid'})
    await this.fetchJobOffers({service_worker_id:this.$route.params.user_id, job_status: 'Completed'})
    this.userAddress = this.titleCase(this.user.province+', '+this.user.municipality+', '+this.user.barangay+', '+this.user.street)
  }
}
</script>

<style>
.document-empty{
    height: 200px;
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