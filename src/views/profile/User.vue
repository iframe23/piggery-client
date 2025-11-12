<template>
  <div class=" p-4 bg-white thead-primary">
    <div class="row">
        <input ref="profilePicBtn" class="d-none" @change="handleFileUpload('profile_pic')" type="file" name="" id="">
        <div class="col-md-4 pr-md-5">
            <div @mouseenter="hovered = true" @mouseleave="hovered = false" class="position-relative">
                <img v-if="user.profile_pic != ''" class="w-100 rounded border" :src="this.$api_url+'images/profile_pics/'+user.profile_pic" />
                <img v-else class="w-100 rounded border" :src="this.$base_url+'img/profile.jpg'" />
                <div v-if="hovered==true">
                    <div @click="profilePicBtnClick()" class="profile-pic-upload-btn d-flex align-items-center justify-content-center text-primary fs-2">
                        <a type="button" class="pl-1 pr-1 d-inline-block"><span class="fa fa-camera mr-2"></span><span class="d-none d-lg-inline"> Upload Photo</span></a>
                    </div>
                </div>
            </div>
            
            <div class="pt-4 mt-2">
                <section class="mb-4 pb-1">
                    <div class="work-experience pt-2">
                        <div class="work mb-4">
                            <strong class="h5 d-block font-weight-bold mb-1">User Role</strong>
                            <p class="d-block text-primary mb-1">{{user.role_name}}</p>
                            <p class="text-secondary"></p>
                        </div>
                        <div class="work mb-4">
                            <strong class="h5 d-block font-weight-bold mb-1">Designation</strong>
                            <p class="d-block text-primary mb-1">{{user.designation_name}}</p>
                            <p class="text-secondary"></p>
                        </div>
                    </div>    
                </section>
            </div>
        </div>
        <div class="col-md-8">
            <div class="d-flex align-items-center">
                <h2 class="font-weight-bold m-0">
                    {{user.firstname+' '+user.middlename+' '+user.lastname}}
                </h2>
                <address class="m-0 pt-2 pl-0 pl-md-4 font-weight-light text-secondary">
                    <i class="fa fa-map-marker"></i>
                    
                </address>
            </div>
            <p class="h5 text-primary mt-2 d-block font-weight-light">
            </p>
            <p class="lead mt-4">This page shows the information of {{user.firstname}}.</p>

            <section class="mt-4">
                <div>
                    <b-card no-body>
                        <b-tabs card>
                            <b-tab title="User Information" active>
                                <b-card-text>
                                    <h5 class="text-primary">
                                        Contact Information
                                    </h5>
                                    <dl class="row mt-4 mb-4 pb-3">
                                        <dt class="col-sm-3">Phone</dt>
                                        <dd class="col-sm-9">{{user.contact_number}}</dd>
                                        
                                        <dt class="col-sm-3">Home address</dt>
                                        <dd class="col-sm-9">
                                            <address>
                                                {{user.address}}
                                            </address>
                                        </dd>
                                        
                                        <dt class="col-sm-3">Email address</dt>
                                        <dd class="col-sm-9">
                                            <a href="mailto:aang.is.kefy@gmail.com">{{user.email}}</a>
                                        </dd>
                                    </dl>
                                    
                                    <h5 class="text-primary">
                                        Basic Information
                                    </h5>
                                    <dl class="row mt-4 mb-4 pb-3">                            
                                        <dt class="col-sm-3">Gender</dt>
                                        <dd class="col-sm-9">{{user.gender}}</dd>
                                    </dl>
                                </b-card-text>
                            </b-tab>
                            <b-tab v-if="user.role_id == 5 || user.role_id == 4" title="Subject Mastery" active>
                                <button class="btn btn-success m-1 mb-4" @click="primaryModal = true"><span class="fa fa-chalkboard-teacher"></span> Add Allowed Subjects</button>
                                <v-client-table 
                                    :data="subjectsCanTeach"
                                    :columns="columns" 
                                    :options="options">

                                    <span slot="actions" slot-scope="props" > 
                                        <button @click="disallow(props.row.can_teach_id)" class="btn-sm btn btn-danger" ><span>Disallow</span></button>
                                    </span>
                                    <!-- <a slot="actions" slot-scope="props" class="fa fa-edit" v-on:click="edit(props.index)"></a> -->
                                </v-client-table>



                                <b-modal
                                    :title="'Choose subjects to Add in Specialization/Mastery'"
                                    variant="primary"
                                    header-bg-variant="primary"
                                    content-class="border-primary"
                                    size="xl"
                                    v-model="primaryModal" 
                                    @ok="primaryModal = false"
                                    :hide-footer= true
                                >
                                    <form class="form-inline">
                                        <div class="form-group mb-2">
                                            <label for="staticEmail2" >Select Prospectus</label>
                                        </div>
                                        <div class="form-group mx-sm-3 mb-2">
                                            <select @change="getProspectus()" v-model="prospect_id" name="" id="" class="form-control">
                                                <option v-for="(prospectus, index) in prospectuses" :key="index" :value="prospectus.prospectus_id">{{prospectus.prospectus_name+ ' ('+prospectus.course_abb+')'}}</option>
                                            </select>
                                        </div>
                                        <button @click="allow()" type="button" class="btn btn-primary mb-2">Allow This Teacher</button>
                                    </form>

                                    <div class="thead-primary table-sm">
                                        <v-client-table 
                                            :data="subjectsToTeach"
                                            :columns="columns" 
                                            :options="options">

                                            <span slot="actions" slot-scope="props" > 
                                                <button @click="allow(props.row.subject_id)" class="btn-sm btn btn-primary" ><span class="fa fa-plus"></span> <span>Allow Teaching</span></button>
                                            </span>
                                            <!-- <a slot="actions" slot-scope="props" class="fa fa-edit" v-on:click="edit(props.index)"></a> -->
                                        </v-client-table>
                                    </div>
                                </b-modal>
                            </b-tab>
                        </b-tabs>
                    </b-card>
                </div>
            </section>
        </div>
    </div>
</div>
</template>

<script>
import {mapActions, mapGetters} from 'vuex';
import {bus, api_url} from '../../main';

export default {
  name: 'User',
  props: {
    caption: {
      type: String,
      default: 'User id'
    },
  },
  data: () => {
    return {
        columns: ['subject_code', 'descriptive_title', 'year_level_name', 'sem_name', 'lab_units', 'lec_units', 'units', 'hours_week', 'actions'],
        options: {  
            filterable: true,
            perPage: 5,
            perPageValues: [5,10,25,50,100]
        },
        transcriptModal: false,
        accountSMModal: false,
        hovered: false,
        file: {},
        receiptData:{
        
        },
        primaryModal: false,
        prospect_id: 0,
        alert: {}
    }
  },
  methods: {
    ...mapActions(['fetchUser', 'fetchSubjectsCanTeach', 'fetchSubjectsToTeach', 'submitAllowedTeacher', 'submitDisallowedTeacher', 'fetchAccountSM', 'fetchProspectus', 'fetchProspectuses', 'fetchTranscript', 'submitFile']),
    async allow(id){
        let can_teach = {
            teacher_id: this.user.user_id,
            subject_id: id
        }

        let response = await this.submitAllowedTeacher(can_teach);

            if(response.result == "Success"){
            response.dismissCountDown = 15;
            bus.$emit('alert_push', response);
            
            await this.fetchSubjectsCanTeach({teacher_id: this.$route.params.user_id})

            this.getProspectus()
        }
    },
    async disallow(id){
        let response = await this.submitDisallowedTeacher({can_teach_id:id})

        if(response.result == "Success"){
            response.dismissCountDown = 15;
            bus.$emit('alert_push', response);

            await this.fetchSubjectsCanTeach({teacher_id: this.$route.params.user_id})

            this.getProspectus()
        }
    },
    openReceiptModal(index){
      this.receiptModalData = this.accountSM.receipts[index];
      this.receiptModal = true;
    },
    getProspectus(){
        this.fetchProspectus({prospectus_id:this.prospect_id})
        let except = [{prospectus_id:this.prospect_id}];

        this.subjectsCanTeach.forEach(el => {
            except.push({'subject_id !=':el.subject_id});
        });

        this.fetchSubjectsToTeach(except)
    },
    profilePicBtnClick(){
        this.$refs.profilePicBtn.click()
    },
    async handleFileUpload(destination){
        let formData = new FormData();

        if(destination == 'profile_pic'){
            formData.append('file', this.$refs.profilePicBtn.files[0]);
        } else if(destination == 'birth_cert'){
            formData.append('file', this.$refs.birthCertBtn.files[0]);
        } else if(destination == 'good_moral'){
            formData.append('file', this.$refs.goodMoralBtn.files[0]);
        } else if(destination == 'transferred_TOR'){
            formData.append('file', this.$refs.transferredTORBtn.files[0]);
        }

        formData.append('user_id', this.student.user_id);
        formData.append('destination', destination);

        console.log(this.file)
        let response = await this.submitFile(formData)

        if(response.result == 'Success'){
            response.dismissCountDown = 10
            bus.$emit('alert_push', response)
            await this.fetchStudent({id: this.$route.params.student_id})
        }
    }
  },
  computed: {
    ...mapGetters(['student', 'accountSM', 'transcript', 'user', 'subjectsCanTeach', 'subjectsToTeach', 'prospectus', 'prospectuses'])
  },
  async created(){
    await this.fetchUser({user_id: this.$route.params.user_id})
    await this.fetchSubjectsCanTeach({teacher_id: this.$route.params.user_id})
    await this.fetchProspectuses({is_used: 1})
  }
}
</script>

<style>
    .document-empty{
        height: 200px;
    }

    .profile-pic-upload-btn{
        height: 50px;
        margin-top: -50px;
        z-index: 1000;
        background-color: black;
        opacity: .5;
        display: none;
    }

    
</style>