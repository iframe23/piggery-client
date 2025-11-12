<template>
  <div class="thead-primary table-sm">
    <h5>Users</h5><hr>
    <router-link to="/users/add_user">
      <button class="btn btn-primary btn-sm mb-3">Add New User</button>
    </router-link>

     <v-client-table 
          :data="tableData"
          :columns="columns" 
          :options="options">

          <span slot="actions" slot-scope="props" > 
            <router-link :to="'/users/user/'+props.row.user_id"><button class="action-btn btn btn-primary mr-1" ><span class="fa fa-angle-double-right"></span></button></router-link>
            <button class="action-btn btn btn-primary mr-1" @click="editUser(props.index)"><span class="fa fa-edit"></span></button>
            <button class="action-btn btn btn-danger" v-on:click="deleteUser(props.row.user_id)"><span class="fa fa-trash"></span></button>
          </span>
          <!-- <a slot="actions" slot-scope="props" class="fa fa-edit" v-on:click="edit(props.index)"></a> -->
      </v-client-table>

      <b-modal
        :title="'Edit User - '+toEdit.firstname+' '+toEdit.lastname"
        variant="primary"
        header-bg-variant="primary"
        content-class="border-primary"
        size="xl"
        v-model="primaryModal" 
        @ok="primaryModal = false"
        :hide-footer= true
      >
        <form @submit.prevent="submitEditUser()">
          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>User Role</label>		
              </div>

              <div class="col-4">
                <select v-model="toEdit.role_id" class="form-control" required>
                  <option v-for="role in roles" v-bind:key="role.role_id" :value="role.role_id">{{role.role_name}}</option>
                </select>	
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Username</label>		
              </div>

              <div class="col-6">
                <input type="text" v-model="toEdit.username" class="form-control" required>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Password</label>		
              </div>

              <div class="col-6">
                <input type="password" v-model="toEdit.password" class="form-control" required>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>First Name</label>		
              </div>

              <div class="col-6">
                <input type="text" v-model="toEdit.firstname" class="form-control" required>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Middle Name</label>		
              </div>

              <div class="col-6">
                <input type="text" v-model="toEdit.middlename" class="form-control" required>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Last Name</label>		
              </div>

              <div class="col-6">
                <input type="text" v-model="toEdit.lastname" class="form-control" required>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Gender</label>		
              </div>

              <div class="col-6">
                <div class="form-check form-check-inline">
                  <label class="form-check-label">
                    <input class="form-check-input" type="radio" v-model="toEdit.gender" id="inlineRadio1" value="Male" required> Male
                  </label>
                </div>
                <div class="form-check form-check-inline">
                  <label class="form-check-label">
                    <input class="form-check-input" type="radio" v-model="toEdit.gender" id="inlineRadio2" value="Female" required> Female
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Designation</label>		
              </div>

              <div class="col-4">
                <select v-model="toEdit.designation_id" class="form-control" required>
                  <option v-for='des in designations' v-bind:key="des.designation_id" :value="des.designation_id">{{des.designation_name}}</option>
                </select>	
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Department</label>		
              </div>

              <div class="col-4">
                <select v-model="toEdit.department_id" class="form-control" required>
                  <option v-for='dep in departments' v-bind:key="dep.department_id" :value="dep.department_id">{{dep.department_name}}</option>
                </select>	
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">
                <label>Job Status</label>		
              </div>

              <div class="col-4">
                <select v-model="toEdit.job_status_id" class="form-control" required>
                  <option v-for='job in job_statuses' v-bind:key="job.job_status_id" :value="job.job_status_id">{{job.job_status_name}}</option>
                </select>	
              </div>
            </div>
          </div>

          <div class="form-group">
            <div class="row align-items-center">
              <div class="col-2">

              </div>

              <div class="col-8">
                <button class="btn btn-primary mr-3" type="submit">Confirm Edit</button>
                <button class="btn btn-secondary" type="button" @click="primaryModal = false">Close</button>
              </div>
            </div>
          </div>
        </form>
      </b-modal>
  </div>
</template>

<script>
import {user_api, school_api} from '../../shared/api'
import {bus} from '../../main'

export default {
  name: 'Users',
  data: () => {
    return{
      primaryModal: false,
      tableData: [],
      columns: ['user_id', 'fullname', 'designation', 'role', 'actions' ],
      options: {
          headings: {
              user_id: 'ID',
              fullname: 'Name',
          },
          sortable: ['user_id', 'fullname', 'designation', 'role'],
          filterable: ['user_id', 'fullname', 'designation', 'role']
      },
      toEdit: {
        user_id: 0,
        role_id: 0,
        username: '',
        firstname: '',
        middlename: '',
        lastname: '',
        gender: '',
        designation_id: 0,
        department_id: 0,
        job_status_id: 0,
      },
      roles: [],
      designations: [],
      departments: [],
      job_statuses: [],
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
    }
  },
  computed: {
  },
  methods: {
    editUser(index) {
      index = index-1;
      this.toEdit.user_id = this.tableData[index].user_id
      this.toEdit.role_id = this.tableData[index].role_id
      this.toEdit.username = this.tableData[index].username
      this.toEdit.password = this.tableData[index].password
      this.toEdit.firstname = this.tableData[index].firstname
      this.toEdit.middlename = this.tableData[index].middlename
      this.toEdit.lastname = this.tableData[index].lastname
      this.toEdit.gender = this.tableData[index].gender
      this.toEdit.designation_id = this.tableData[index].designation_id
      this.toEdit.department_id = this.tableData[index].department_id
      this.toEdit.job_status_id = this.tableData[index].job_status_id

      this.primaryModal = true
    },
    submitEditUser() {
      user_api.edit_user(this.toEdit).then(res => {
        this.alert.type = res.type,
        this.alert.result = res.result,
        this.alert.message = res.message,
        this.alert.dismissCountDown = 10
        bus.$emit('alert_push', this.alert)

        if(res.result == 'Success'){
          this.primaryModal = false
          this.getUsers();
        }
      });
    },
    getUsers() {
      user_api.get_users().then(res => this.tableData = res);
    },
    deleteUser(id){
      user_api.delete_data('user_id', id, 'users').then(res => {
        this.alert.type = res.type,
        this.alert.result = res.result,
        this.alert.message = res.message,
        this.alert.dismissCountDown = 10
        bus.$emit('alert_push', this.alert)

        if(res.result == 'Success'){
          this.primaryModal = false
          this.getUsers();
        }
      });
    }
  },
  async created() {
    this.getUsers()
    user_api.get_roles().then(res => this.roles = res);
    user_api.get_designations().then(res => this.designations = res);
    school_api.get_departments().then(res => this.departments = res);
    user_api.get_job_statuses().then(res => this.job_statuses = res);
  }
}
</script>

<style>
  #app {
    width: 95%;
    margin-top: 50px; 
  }

  .VuePagination {
    text-align: center;
  }

  .vue-title {
    text-align: center;
    margin-bottom: 10px;
  }

  .vue-pagination-ad {
    text-align: center;
  }

  .glyphicon.glyphicon-eye-open {
    width: 16px;
    display: block;
    margin: 0 auto;
  }

  th:nth-child(3) {
    text-align: center;
  }

  .VueTables__child-row-toggler {
    width: 16px;
    height: 16px;
    line-height: 16px;
    display: block;
    margin: auto;
    text-align: center;
  }

  .VueTables__child-row-toggler--closed::before {
    content: "+";
  }

  .VueTables__child-row-toggler--open::before {
    content: "-";
  }

  .VueTables__table{
    background-color: #fff;
  }

</style>

<style>
  .form-inline label{
    display: inline;
    margin: 0 10px 0 0;
  }

  .action-btn{
    padding: 1px 6px;
  }
</style>
