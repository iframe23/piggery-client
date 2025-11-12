<template>
  <div>
    <div class="container thead-primary">
        <div class="d-flex justify-content-left align-items-center">
          <h5 class="mb-0 mr-3">List of Trainings</h5>
          <button @click="primaryModal = true" class="btn btn-sm btn-primary">Add Training</button>
        </div> <hr>

        <div class="">
        <p v-if="trainings.length == 0">No Trainings Posted yet.</p>
        <div class="card" v-for="t in trainings" :key="t.training_id">
          <div class="card-body">
            <router-link class="text-primary" :to="'view_training/'+t.training_id"><h5>{{t.title}}</h5></router-link>
            <hr>
            <p>Date Posted: {{t.date_added}}</p>
          </div>
        </div>
      </div>
        <!-- <v-client-table 
            :data="disapprovedUsers"
            :columns="columns" 
            :options="options">

            <span slot="actions" slot-scope="props" >
                <router-link :to="'/view_user/'+props.row.user_id">
                <button class="action-btn btn btn-info mr-2"><span class="fa fa-angle-double-right"></span>View</button>
                </router-link> 
                
            </span>
           
        </v-client-table>      -->



        <b-modal
            :title="'Add New Training'"
            variant="primary"
            header-bg-variant="primary"
            content-class="border-primary"
            size="lg"
            v-model="primaryModal" 
            @ok="primaryModal = false"
            :hide-footer= true
            >
    
            <form @submit.prevent="submitTraining('filename')">
                <div class="form-group">
                <div class="row align-items-center">
                    <div class="col-3">
                    <label>Training Title</label>		
                    </div>

                    <div class="col-9">
                        <textarea v-model="training.title" rows="3" class="input form-control" required></textarea>
                    </div>
                </div>
                </div>

                <div class="form-group">
                <div class="row align-items-center">
                    <div class="col-3">
                    <label>Training Description</label>		
                    </div>

                    <div class="col-9">
                        <textarea v-model="training.description" rows="4" class="input form-control" required></textarea>
                    </div>
                </div>
                </div>


                <div class="form-group">
                <div class="row align-items-center">
                    <div class="col-3">
                    <label>File (pdf,jpg,png)</label>		
                    </div>

                    <div class="col-9">
                        <input ref="filenameBtn" class="input form-control" type="file" required>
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
import {mapActions, mapGetters} from 'vuex'

export default {
  name: 'Login',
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
          sortable: ['prospectus_id', 'prospectus_name', 'course', 'prospectus_status', 'usage_status'],
          filterable: ['prospectus_id', 'prospectus_name', 'course', 'prospectus_status', 'usage_status']
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
      training:{
        title:'',
        description:'',
        filename:''
      }
    }
  },
  methods: {
      ...mapActions(['fetchTrainings', 'submitFile3']),
        async submitTraining(destination){
            let formData = new FormData();

            if(destination == 'filename'){
                formData.append('file', this.$refs.filenameBtn.files[0]);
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
            
            formData.append('title', this.training.title);
            formData.append('description', this.training.description);
            formData.append('pig_id', this.$route.params.pig_id);
            formData.append('destination', destination);

            console.log(this.file)
            let response = await this.submitFile3(formData)

            if(response.result == 'Success'){
                response.dismissCountDown = 10
                bus.$emit('alert_push', response)
                await this.fetchTrainings()
                this.primaryModal = false
            }
        },
  },
  computed: {
      ...mapGetters(['loggedUser', 'activeUsers','trainings'])
  },
  async created(){
      await this.fetchTrainings()
  }
}
</script>

<style>
  .emp-profile{
    padding: 3%;
    margin-top: 85px;
    margin-bottom: 3%;
    border-radius: 0.5rem;
    background: #fff;
}
.profile-img{
    text-align: center;
}
.profile-img img{
    width: 70%;
    height: 100%;
}
.profile-img .file {
    position: relative;
    overflow: hidden;
    margin-top: -20%;
    width: 70%;
    border: none;
    border-radius: 0;
    font-size: 15px;
    background: #212529b8;
}
.profile-img .file input {
    position: absolute;
    opacity: 0;
    right: 0;
    top: 0;
}
.profile-head h5{
    color: #333;
}
.profile-head h6{
    color: #0062cc;
}
.profile-edit-btn{
    border: none;
    border-radius: 1.5rem;
    width: 70%;
    padding: 2%;
    font-weight: 600;
    color: #6c757d;
    cursor: pointer;
}
.proile-rating{
    font-size: 12px;
    color: #818182;
    margin-top: 5%;
}
.proile-rating span{
    color: #495057;
    font-size: 15px;
    font-weight: 600;
}
.profile-head .nav-tabs{
    margin-bottom:5%;
}
.profile-head .nav-tabs .nav-link{
    font-weight:600;
    border: none;
}
.profile-head .nav-tabs .nav-link.active{
    border: none;
    border-bottom:2px solid #0062cc;
}
.profile-work{
    padding: 14%;
    margin-top: -15%;
}
.profile-work p{
    font-size: 12px;
    color: #818182;
    font-weight: 600;
    margin-top: 10%;
}
.profile-work a{
    text-decoration: none;
    color: #495057;
    font-weight: 600;
    font-size: 14px;
}
.profile-work ul{
    list-style: none;
}
.profile-tab label{
    font-weight: 600;
}
.profile-tab p{
    font-weight: 600;
    color: #0062cc;
}
</style>