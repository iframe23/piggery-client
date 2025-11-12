<template>
</template>

<script>
import {bus} from '../../main'
import {mapGetters, mapActions} from 'vuex'

export default {
  name: 'Logout',
  methods: {
    ...mapActions(['logoutUser']),
    async logout(){
      await this.logoutUser()

      let alert = {
        type: 'warning',
        result: 'Logged out',
        message: 'You have logged out successfully !',
        dismissCountDown: 10
      }
      console.log(localStorage.getItem('role_id'));
      
      bus.$emit('alert_push', alert)
      console.log(localStorage.getItem('role_id'));

      localStorage.removeItem('username')
      localStorage.removeItem('token')
      localStorage.removeItem('role_id')
      console.log(this.loggedUser)
      
      this.$router.push('login');
    }
  },
  computed:{
    ...mapGetters(['loggedUser'])
  },
  async created(){
    
    this.logout()
    
  }
}
</script>
