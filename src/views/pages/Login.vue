<template>
  <div>
    <Navbar/>
  <!-- ======= Hero Section ======= -->
  <section id="hero" class="d-flex flex-column justify-content-center">
    <div class="container">
      <div class="">
        <div class="">
          <div class="login-wrap">
            <div class="login-html">
              <h3 class="text-primary mb-0">Sign In to your Account</h3><hr>
              <form @submit.prevent="submitLogin()">
                <div class="login-form">
                  <div class="">
                    <div class="group">
                      <label for="user" class="label">Username</label>
                      <input v-model="loginData.username" id="user" type="text" class="input form-control" required>
                    </div>
                    <div class="group">
                      <label for="pass" class="label">Password</label>
                      <input v-model="loginData.password" id="pass" type="password" class="input form-control" data-type="password" required>
                    </div>
                    <hr > 
                    <div class="group">
                      <input type="submit" class="button btn-lg text-secondary" value="Sign In">
                    </div>
                  </div>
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
import {checkLogin} from '../../shared/auth';
//import Alert from '../../components/Alert'
import {auth_api} from '../../shared/auth'
import {bus} from '../../main'
import Navbar from '../../containers/Navbar'
import { mapActions, mapGetters, mapMutations } from 'vuex';

export default {
  name: 'Login',
  components:{
    Navbar
  },
  data(){
    return{
      loginData: {
        username: '',
        password: ''
      },
      alert: {
        type: '',
        result: '',
        message: '',
        dismissCountDown: 0
      },
    }
  },
  methods: {
    ...mapActions(['loginUser', 'fetchLoggedUser']),
    async submitLogin(){
      let response = await this.loginUser(this.loginData)

      console.log(response)
      bus.$emit('alert_push', response);
      response.dismissCountDown = 25;
      
      if(response.result == 'Success'){
        localStorage.setItem('role_id', response.role_id);
        localStorage.setItem('token', response.token);
        localStorage.setItem('username', response.username);

        await this.fetchLoggedUser()

        this.$router.push('/profile/');
      }
    }
  },
  computed:{
    ...mapGetters(['loggedUser']),
  },
  created(){

  }
}
</script>
