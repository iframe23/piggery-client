<template>
  <div>
    <navbar></navbar>
  <!-- ======= Hero Section ======= -->
  <section id="hero" class="d-flex flex-column justify-content-center">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-8">
          <h1>Online Piggery System</h1>
          <h2>Pig farming has never been this sophisticated</h2>
          <a href="https://www.youtube.com/watch?v=J3rUc6B8UIE" class="glightbox play-btn mb-4"></a>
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
import Navbar from '../../containers/Navbar.vue';

export default {
  name: 'Landing',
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
    async login(){
      await auth_api.login(this.loginData).then(res => {
        this.alert.type = res.type
        this.alert.result = res.result
        this.alert.message = res.message
        this.alert.dismissCountDown = 10
        bus.$emit('alert_push', this.alert)

        if(res.result == 'Success'){
          localStorage.setItem('role_id', res.role_id);
          localStorage.setItem('token', res.token);
          localStorage.setItem('username', res.username);

          this.$router.push('/');
        }
      });
    }
  },
  created(){

  }
}
</script>

