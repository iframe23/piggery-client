export default {
  items: [
    {
      name: 'Home',
      url: '/home',
      icon: 'icon-speedometer',
    },
    {
      name: 'Dashboard',
      url: '/dashboard',
      icon: 'icon-speedometer',
    },
    {
      name: 'Users',
      url: '/active_users',
      icon: 'fa fa-building',
      role: [1]
    },
    {
      name: 'Training & Education',
      url: '/training',
      icon: 'fa fa-building',
      role: [1]
    },
    // {
    //   name: 'Settings',
    //   url: '/settings',
    //   icon: 'fa fa-cogs',
    //   role: [1],
    // },
    {
      name: 'Logout',
      url: '/logout',
      icon: 'fa fa-power-off',
    }
  ]
}
