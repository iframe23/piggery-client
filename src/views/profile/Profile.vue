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
                    <input ref="profilePicBtn" class="d-none" @change="handleFileUpload('profile_pic')" type="file" name="" id="">
                    <div @mouseenter="hovered = true" @mouseleave="hovered = false" class="position-relative">
                        <img v-if="loggedUser.profile_pic != ''" class="profile-pix rounded-circle border border-primary" :src="this.$api_url+'images/profile_pics/'+loggedUser.profile_pic" />
                        <img v-else class="profile-pix rounded-circle border border-primary"  :src="this.$base_url+'img/profile.jpg'" />
                        <div v-if="hovered==true">
                            <div @click="profilePicBtnClick()" class="profile-pic-upload-btn d-flex align-items-center justify-content-center text-primary fs-2">
                                <a type="button" class="pl-1 pr-1 d-inline-block"><span class="fa fa-camera mr-2"></span><span class="d-none d-lg-inline"> Upload Photo</span></a>
                            </div>
                        </div>
                    </div>
                    <div class="mt-3">
                      <h4>{{loggedUser.firstname}} {{loggedUser.lastname}}</h4>
                      <p class="text-muted font-size-sm">{{loggedUserAddress}}</p>
                      <button class="btn btn-outline-primary">Pig Grower Account</button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card mt-3">
                <ul class="list-group list-group-flush box-shadow2 rounded">
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-globe mr-2 icon-inline"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>Website</h6>
                    <span class="text-muted">{{loggedUser.website}}<span v-if="loggedUser.website == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-twitter mr-2 icon-inline text-info"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>Twitter</h6>
                    <span class="text-muted">{{loggedUser.twitter}}<span v-if="loggedUser.twitter == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-instagram mr-2 icon-inline text-danger"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>Instagram</h6>
                    <span class="text-muted">{{loggedUser.instagram}}<span v-if="loggedUser.instagram == ''">N/A</span></span>
                  </li>
                  <li class="list-group-item d-flex justify-content-between align-items-center flex-wrap">
                    <h6 class="mb-0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-facebook mr-2 icon-inline text-primary"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>Facebook</h6>
                    <span class="text-muted">{{loggedUser.facebook}}<span v-if="loggedUser.facebook == ''">N/A</span></span>
                  </li>
                </ul>
              </div>
              <div class="card mt-3">
                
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
                      {{loggedUser.firstname+' '+loggedUser.middlename+' '+loggedUser.lastname}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Gender</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{loggedUser.gender}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Birthdate</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{loggedUser.birthdate}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Email</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{loggedUser.email}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Phone</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{loggedUser.contact_number}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-3">
                      <h6 class="mb-0">Address</h6>
                    </div>
                    <div class="col-sm-9 text-muted">
                      {{loggedUserAddress}}
                    </div>
                  </div>
                  <hr>
                  <div class="row">
                    <div class="col-sm-12">
                      <button class="btn btn-info" @click="openInfoModal()">Edit</button>
                     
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
      :title="'Upload a Certificate'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="certificationModal" 
      @ok="certificationModal = false"
      :hide-footer= true
    >
      <form @submit.prevent="handleCertificationUpload('certification')">
        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-4">
              <label>Certificate Name</label>		
            </div>

            <div class="col-6">
              <input type="text" v-model="certification.certification_name" class="form-control" required>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-4">
              <label>Certificate Description</label>		
            </div>

            <div class="col-6">
              <input type="text" v-model="certification.certification_description" class="form-control" required>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-4">
              <label>Date Acquired</label>		
            </div>

            <div class="col-6">
              <input type="date" v-model="certification.date_acquired" class="form-control" required>
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-4">
              <label>Image</label>		
            </div>

            <div class="col-6">
               <input ref="certificationBtn" class="form-control" type="file" name="" id="">
            </div>
          </div>
        </div>

        <div class="form-group">
          <div class="row align-items-center">
            <div class="col-4">
            </div>

            <div class="col-6">
               <button type="submit" class="btn btn-primary">Submit Certification</button>
            </div>
          </div>
        </div>
      </form>
    </b-modal>


    <b-modal
      :title="'Edit information'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="xl"
      v-model="infoModal" 
      @ok="infoModal = false"
      :hide-footer= true
    >
      <form @submit.prevent="submitEdit()">
        <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-12">
            <div class="">
              <div class="">                
                  <div class="row">
                    <div class="form-group col-12 col-4 col-md-4">
                      <label for="user" class="label">First Name</label>
                      <input v-model="userData.firstname" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-4 col-md-4">
                      <label for="user" class="label">Middle Name</label>
                      <input v-model="userData.middlename" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-md-4">
                      <label for="user" class="label">Last Name</label>
                      <input v-model="userData.lastname" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-4 col-md-4">
                      <label for="user" class="label">Email</label>
                      <input v-model="userData.email" id="user" type="email" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-4 col-md-4">
                      <label for="user" class="label">Birthdate</label>
                      <input v-model="userData.birthdate" id="user" type="date" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-4 col-md-4">
                      <label for="user" class="label">Contact Number</label>
                      <input v-model="userData.contact_number" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="form-group col-12 col-8 col-md-8">
                      <div for="user" class="label mr-2 mb-3">Gender</div>
                      <div class="form-check form-check-inline">
                        <label class="form-check-label">
                          <input v-model="userData.gender" class="form-check-input" type="radio" id="inlineRadio1" value="Male" required> Male
                        </label>
                      </div>
                      <div class="form-check form-check-inline">
                        <label class="form-check-label">
                          <input v-model="userData.gender" class="form-check-input" type="radio" id="inlineRadio2" value="Female" required> Female
                        </label>
                      </div>
                    </div>
                  </div>

                  <hr class="bg-secondary">

                  <div class="row">
                    <div class="form-group col-12 col-3 col-md-3">
                      <label for="user" class="label">Website Link</label>
                      <input v-model="userData.website" id="user" type="text" class="input form-control">
                    </div>
                    <div class="form-group col-12 col-3 col-md-3">
                      <label for="user" class="label">Facebook Link</label>
                      <input v-model="userData.facebook" id="user" type="text" class="input form-control">
                    </div>
                    <div class="form-group col-12 col-3 col-md-3">
                      <label for="user" class="label">Instagram Link</label>
                      <input v-model="userData.instagram" id="user" type="text" class="input form-control">
                    </div>
                    <div class="form-group col-12 col-3 col-md-3">
                      <label for="user" class="label">Twitter Link</label>
                      <input v-model="userData.twitter" id="user" type="email" class="input form-control">
                    </div>
                  </div>
                  

                  <div class="group">
                    <input type="submit" class="btn btn-primary" value="Confirm Edit">
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
      certificationModal: false,
      infoModal: false,
      certification: {
        certification_name: '',
        certification_description: '',
        date_acquired: ''
      },
      userData: {
        user_id:'',
        firstname: '',
        middlename: '',
        lastname: '',
        email: '',
        birthdate: '',
        contact_number: '',
        gender: '',
        facebook:'',
        website:'',
        instagram:'',
        twitter:''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      loggedUserAddress: '',
      hovered: false
    }
  },
  methods: {
    ...mapActions(['applyForApproval', 'fetchLoggedUser', 'fetchCertifications', 'submitFile', 'submitCertification', 'editUser','editUserStatus', 'fetchAverageRating','fetchAverageRating2']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    openInfoModal(){
        this.userData.firstname = this.loggedUser.firstname
        this.userData.middlename = this.loggedUser.middlename
        this.userData.lastname = this.loggedUser.lastname
        this.userData.email=this.loggedUser.email
        this.userData.birthdate=this.loggedUser.birthdate
        this.userData.contact_number=this.loggedUser.contact_number
        this.userData.gender=this.loggedUser.gender
        this.userData.facebook=this.loggedUser.facebook
        this.userData.website=this.loggedUser.website
        this.userData.instagram=this.loggedUser.instagram
        this.userData.twitter=this.loggedUser.twitter
        console.log(this.userData)
        this.infoModal=true
    },
    async submitApply(){
      let response = await this.applyForApproval({user_id:this.loggedUser.user_id})
      await this.fetchLoggedUser()
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
    },
    async reApply(){
      let response = await this.editUserStatus({user_id:this.loggedUser.user_id, user_status:'Pending'})
      await this.fetchLoggedUser()
      response.dismissCountDown = 25;
      response.message = 'Successfully submitted Re-application'
      bus.$emit('alert_push', response);
    },
    async submitEdit(){
      this.userData.user_id = this.loggedUser.user_id
      let response = await this.editUser(this.userData)
      await this.fetchLoggedUser()
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      this.infoModal=false
    },
    profilePicBtnClick(){
        this.$refs.profilePicBtn.click()
    },
    validIDBtnClick(){
        this.$refs.validIDBtn.click()
    },
    async handleFileUpload(destination){
        let formData = new FormData();

        if(destination == 'profile_pic'){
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

        formData.append('user_id', this.loggedUser.user_id);
        formData.append('destination', destination);

        console.log(this.file)
        let response = await this.submitFile(formData)

        if(response.result == 'Success'){
            response.dismissCountDown = 10
            bus.$emit('alert_push', response)
            await this.fetchLoggedUser()
        }
    },
    async handleCertificationUpload(destination){
        let formData = new FormData();

        if(destination == 'profile_pic'){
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

        formData.append('user_id', this.loggedUser.user_id);
        formData.append('certification_name', this.certification.certification_name);
        formData.append('certification_description', this.certification.certification_description);
        formData.append('date_acquired', this.certification.date_acquired);
        formData.append('destination', destination);

        console.log(this.file)
        let response = await this.submitCertification(formData)

        if(response.result == 'Success'){
            response.dismissCountDown = 10
            bus.$emit('alert_push', response)
            await this.fetchCertifications({user_id: this.loggedUser.user_id})
            this.certificationModal = false
        }
    },
    async updateLocation(position){
      let data = {
        user_id: this.loggedUser.user_id,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      }
      
      let response = await this.editUser(data)

      if(response.result == 'Success'){
          response.dismissCountDown = 10
          response.message = "Successfully updated your location."
          bus.$emit('alert_push', response)
          await this.fetchLoggedUser({user_id: this.loggedUser.user_id})
      }
    },
    getLocation() {   
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(this.updateLocation);
      } else { 
        x.innerHTML = "Geolocation is not supported by this browser.";
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'certifications', 'averageRating', 'averageRating2'])
  },
  async created(){
    console.log(this.loggedUser)
    await this.fetchCertifications({user_id: this.loggedUser.user_id})  
    await this.fetchAverageRating({service_worker_id: this.loggedUser.user_id, job_status: 'Completed'})
    await this.fetchAverageRating2({service_seeker_id: this.loggedUser.user_id, payment_status: 'Paid'})
    this.loggedUserAddress = this.titleCase(this.loggedUser.province+', '+this.loggedUser.municipality+', '+this.loggedUser.barangay+', '+this.loggedUser.street)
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