<template>
  <div class="container">
    <div class="top-margin thead-primary">
      <h5 class="mb-0">Growth Monitoring</h5><hr>

      <div class="">
        <div class="d-flex justify-content-left align-items-center">
          <p v-if="cancelled.length == 0 && rejected.length == 0" class="mb-0 mr-3">My Pigs</p>
          <button @click="primaryModal = true" class="btn btn-sm btn-primary">Add Pig</button>
        </div> <hr>

        <v-client-table 
          :data="pigs"
          :columns="columns" 
          :options="options">

          <span slot="pig_name" slot-scope="props">
            <img v-if="props.row.pig_pic != ''" class="profile-pix-sm rounded-circle border border-primary" :src="$api_url+'images/pig_pics/'+props.row.pig_pic" />
            <img v-else class="profile-pix-sm rounded-circle border border-primary"  :src="$base_url+'img/pig-avatar.jpg'" />
            <span>{{props.row.pig_name}}</span>
          </span>
          <span slot="actions" slot-scope="props" >
              <router-link :to="'growth/pig/'+props.row.pig_id">
              <button class="action-btn btn btn-info mr-2">View Pig</button>
              </router-link> 
              <!-- <button class="action-btn btn btn-primary mr-2" @click="editProspectus(props.index)"><span class="fa fa-edit"></span></button>
              <button class="action-btn btn btn-danger" v-on:click="deleteProspectus(props.row.prospectus_id)"><span class="fa fa-trash"></span></button> -->
          </span>
          <!-- <a slot="actions" slot-scope="props" class="fa fa-edit" v-on:click="edit(props.index)"></a> -->
      </v-client-table>  
      </div>




    <b-modal
      :title="'Add Pig'"
      variant="primary"
      header-bg-variant="primary"
      content-class="border-primary"
      size="lg"
      v-model="primaryModal" 
      @ok="primaryModal = false"
      :hide-footer= true
    >
    
      <form @submit.prevent="submitPig()">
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
              <input type="submit" class="btn btn-primary" value="Confirm Add New Pig">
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


export default {
  name: 'Job Offers',
  components:{
    Navbar
  },
  data(){
    return{
      primaryModal: false,
      courses: [],
      tableData: [],
        columns: ['pig_id','pig_name', 'gender', 'pig_breed', 'birthdate', 'weight', 'actions' ],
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
      pig: {
        user_id:'',
        pig_name: '',
        pig_breed: '',
        birthdate: '',
        purpose: '',
        gender: '',
        life_status: 'Alive',
        maternity_status: '',
        weight: '',
        feed_brand: ''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      loggedUserAddress: '',
      cancelled: [],
      rejected: []
    }
  },
  methods: {
    ...mapActions(['fetchWorkers', 'fetchCertifications','fetchUser', 'addPig', 'fetchPigs']),
    titleCase(str) {
      return str.replace(
        /\w\S*/g,
        function(txt) {
          return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
        }
      );
    },
    async submitPig(){
      this.pig.user_id = this.loggedUser.user_id

      let response = await this.addPig(this.pig)

      console.log(response)
      response.dismissCountDown = 25;
      bus.$emit('alert_push', response);
      
      if(response.result == 'Success'){
        await this.fetchPigs({user_id:this.loggedUser.user_id})
        this.primaryModal = false
      }
    }
  },
  computed: {
    ...mapGetters(['loggedUser', 'workers', 'pigs', 'user', 'jobOffers'])
  },
  async created(){
    await this.fetchPigs({user_id:this.loggedUser.user_id})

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