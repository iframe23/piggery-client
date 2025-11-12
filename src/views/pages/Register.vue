<template>
   <div>
     <Navbar/>
  <!-- ======= Hero Section ======= -->
    <section id="hero" class="d-flex flex-column justify-content-center">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-12">
            <div class="login-wrap register-wrap">
              <div class="login-html">
                <input id="tab-1" type="radio" name="tab" class="sign-in" checked><label for="tab-1" class="tab">Register</label>                
                <form class="login-form" @submit.prevent="submitRegistration()">
                  <h5 class="text-left text-secondary">Personal Information</h5><hr class="bg-secondary">
                  <div class="row">
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">First Name</label>
                      <input v-model="userData.firstname" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Middle Name</label>
                      <input v-model="userData.middlename" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-md-4">
                      <label for="user" class="label">Last Name</label>
                      <input v-model="userData.lastname" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Email</label>
                      <input v-model="userData.email" id="user" type="email" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Birthdate</label>
                      <input v-model="userData.birthdate" id="user" type="date" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Contact Number</label>
                      <input v-model="userData.contact_number" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Gender</label>
                      <div class="form-check form-check-inline">
                        <label class="form-check-label text-secondary">
                          <input v-model="userData.gender" class="form-check-input" type="radio" id="inlineRadio1" value="Male" required> Male
                        </label>
                      </div>
                      <div class="form-check form-check-inline">
                        <label class="form-check-label text-secondary">
                          <input v-model="userData.gender" class="form-check-input" type="radio" id="inlineRadio2" value="Female" required> Female
                        </label>
                      </div>
                    </div>
                    
                    
                  </div>

                  <h5 class="text-left text-secondary">Address</h5><hr class="bg-secondary">
                  <div class="row">
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Region</label>
                      <select @change="getProvinces(selectedRegionKey)" v-model="selectedRegionKey" class="form-control input" required>
                        <option></option>
                        <option v-for="(address, index) in addresses" v-bind:key="index" :value="index">{{address.region_name}}</option>
                      </select>	
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Province</label>
                      <select @change="getMunicipalities(selectedProvinceKey)" v-model="selectedProvinceKey" class="form-control input" required>
                        <option></option>
                        <option v-for="(province, index) in generatedProvinces" v-bind:key="index" :value="province">{{province}}</option>
                      </select>	
                    </div>
                    <div class="group col-12 col-md-4">
                      <label for="user" class="label">Municipality</label>
                      <select @change="getBarangays(selectedMunicipalityKey)" v-model="selectedMunicipalityKey" class="form-control input" required>
                        <option></option>
                        <option v-for="(municipality, index) in generatedMunicipalities" v-bind:key="index" :value="municipality">{{municipality}}</option>
                      </select>	
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Barangay</label>
                      <select @change="getBarangay()" v-model="selectedBarangayKey" class="form-control input" required>
                        <option></option>
                        <option v-for="(barangay, index) in generatedBarangays" v-bind:key="index" :value="barangay">{{barangay}}</option>
                      </select>	
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Street / Subdivision</label>
                      <input v-model="userData.street" id="user" type="text" class="input form-control">
                    </div>   
                  </div>

                  <h5 class="text-left text-secondary">Account Credentials</h5><hr class="bg-secondary">
                  <div class="row">
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Username</label>
                      <input v-model="userData.username" id="user" type="text" class="input input form-control" required>
                    </div>
                    <div class="group col-12 col-4 col-md-4">
                      <label for="user" class="label">Password</label>
                      <input v-model="userData.password" id="user" type="password" class="input input form-control" required>
                    </div>
                    <!-- <div class="group col-12 col-md-4">
                      <label for="user" class="label">Confirm Password</label>
                      <input v-model="confirmpass" id="user" type="text" class="input input form-control" required>
                    </div> -->
                  </div>
                  <hr class="bg-secondary">
                  <div class="group">
                    <input type="submit" class="button btn-lg text-secondary" value="Submit Sign-up">
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section><!-- End Hero -->
  </div>
</template>

<script>
import Navbar from '../../containers/Navbar.vue'
import phil from '../../shared/phil.json'
import { mapActions, mapGetters, mapMutations } from 'vuex';
import {bus} from '../../main'

export default {
  name: 'Register',
  components : {
    Navbar
  },
  data(){
    return{
      userData: {
        username: '',
        password: '',
        role_id:2,
        firstname: '',
        middlename: '',
        lastname: '',
        email: '',
        birthdate: '',
        contact_number: '',
        gender: '',
        region:'',
        province: '',
        municipality: '',
        barangay: '',
        street: ''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      addresses:{},
      selectedRegionKey:'',
      generatedProvinces: '',
      selectedProvinceKey:'',
      generatedMunicipalities: '',
      selectedMunicipalityKey:'',
      generatedBarangays: '',
      selectedBarangayKey: ''
    }
  },
  methods: {
    ...mapActions(['addUser']),
    async getProvinces(index){
      var keys = Object.keys(this.addresses[this.selectedRegionKey].province_list)
      
      this.generatedProvinces = keys
      this.userData.region = this.addresses[this.selectedRegionKey].region_name

      this.selectedMunicipalityKey = ''
      this.selectedBarangayKey = ''
    },
    async getMunicipalities(index){
      var keys = Object.keys(this.addresses[this.selectedRegionKey].province_list[this.selectedProvinceKey].municipality_list)
      this.userData.province = this.selectedProvinceKey

      this.generatedMunicipalities = keys
      this.selectedBarangayKey = ''
    },
    async getBarangays(index){
      this.generatedBarangays = this.addresses[this.selectedRegionKey].province_list[this.selectedProvinceKey].municipality_list[this.selectedMunicipalityKey].barangay_list
      this.userData.municipality = this.selectedMunicipalityKey
    },
    async getBarangay(){
      this.userData.barangay = this.selectedBarangayKey
      console.log(this.userData)
    },
    async submitRegistration(){
      console.log(this.userData)
      let response = await this.addUser(this.userData)

      console.log(response)
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      
      if(response.result == 'Success'){
        
        this.$router.push('/login');
      }
    }
  },
  computed: {
    ...mapGetters([]),
  },
  async created(){
    this.addresses = phil
  }
}
</script>
