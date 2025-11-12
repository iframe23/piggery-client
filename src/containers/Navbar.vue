<template>
  <div>
    <!-- ======= Header ======= -->
    <header id="header" class="fixed-top bg-primary">
      <div class="container-fluid">

        <div class="row justify-content-center">
          <div class="col-xl-11 d-flex align-items-center ">
            
            <h1 class="p-3 logo me-auto me-lg-0 mr-auto"><router-link :to="'/'">Online Piggery</router-link></h1>
            
            <!-- Uncomment below if you prefer to use an image logo -->
            <!-- <a href="index.html" class="logo me-auto me-lg-0"><img src="assets/img/logo.png" alt="" class="img-fluid"></a>-->

            <nav id="navbar" class="navbar order-last order-lg-0">
            <ul>
              <li v-if="loggedUser != null && loggedUser.role_id == 2"><router-link to="/nutritional">Nutritional Management</router-link></li>
              <li v-if="loggedUser != null && loggedUser.role_id == 2"><router-link to="/feed_quality">Feed Quality Control</router-link></li>
              <li v-if="loggedUser != null && loggedUser.role_id == 2"><router-link to="/growth">Growth Monitoring</router-link></li>
              <li v-if="loggedUser != null"><router-link to="/training2">Training & Education</router-link></li>
              <li v-if="loggedUser != null && loggedUser.role_id == 2"><router-link to="/data">Data Visuals</router-link></li>
              
              <!-- <li v-if="loggedUser != null"><router-link to="/notifications">Notifications</router-link></li> -->
              <li v-if="loggedUser != null && loggedUser.role_id != 1"><router-link to="/profile">Profile</router-link></li>
              <li v-if="loggedUser != null && loggedUser.role_id == 1"><router-link to="/profile">Dashboard</router-link></li>
            </ul>
            <i class="bi bi-list mobile-nav-toggle"></i>
          </nav><!-- .navbar -->

            
            <router-link :to="'/login'" v-if="$router.currentRoute.name != 'Login' && loggedUser == null">
              <a href="#" class="justify-self-end get-started-btn scrollto">Login</a> 
            </router-link>
            <router-link :to="'/register'" v-if="$router.currentRoute.name != 'Register' && loggedUser == null">
              <a href="#about" class="get-started-btn scrollto">Register</a>
            </router-link>

            <b-dropdown variant="link" v-if="loggedUser != null">
              <template slot="button-content">
                <img v-if="loggedUser.profile_pic != ''" class="img-avatar" :src="this.$api_url+'images/profile_pics/'+loggedUser.profile_pic" />
                <img v-else
                :src="this.$base_url+'img/profile.jpg'"
                class="img-avatar"
                alt="admin@bootstrapmaster.com" />
              </template>
              <b-dropdown-header
                tag="div"
                class="text-center">
                <strong>Swine Grower Account</strong>
              </b-dropdown-header>
              <b-dropdown-item><router-link :to="'/profile'"><div> <i class="fa fa-user" /> {{loggedUser.firstname}} {{loggedUser.lastname}}</div></router-link></b-dropdown-item>
              <b-dropdown-divider />
              <div class="d-lg-none">
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)"><router-link to="/search_worker">Search Workers</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)"><router-link to="/completed_jobs2">Completed Jobs</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)"><router-link to="/cancelled_jobs2">Cancelled Jobs</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)"><router-link to="/ongoing_jobs2">Ongoing Jobs</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)"><router-link to="/requested_jobs">Requested Jobs</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 2 && loggedUser.role_id != 1)" />


              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)"><router-link to="/nutritional">Nutritional Management</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)"><router-link to="/feed_quality">Feed Quality Ctrl.</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)"><router-link to="/growth">Growth Monitoring</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)"><router-link to="/training2">Training & Education</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)" />
              <b-dropdown-item v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)"><router-link to="/data">Data Visuals</router-link></b-dropdown-item>
              <b-dropdown-divider v-if="loggedUser != null && (loggedUser.role_id != 3 && loggedUser.role_id != 1)" />
              </div>
              <b-dropdown-item><router-link :to="'/logout'"><div>  <i class="fa fa-lock" /> Logout</div></router-link></b-dropdown-item>
            </b-dropdown>
          </div>
        </div>

      </div>
    </header><!-- End Header -->
  </div>
</template>

<script>
import DefaultHeaderDropdownAccnt from './DefaultHeaderDropdownAccnt'
import {mapGetters, mapActions} from 'vuex'

export default {
  name: 'Navbar',
  components:{
    DefaultHeaderDropdownAccnt
  },
  data(){
    return{

    }
  },
  methods: {

  },
  computed: {
    ...mapGetters(['loggedUser'])
  },
  created(){
    console.log(this.$router.currentRoute)
  }
}
</script>
