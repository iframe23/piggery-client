import Vue from 'vue'
import Router from 'vue-router'
import { isLogged, isPermitted } from '../shared/auth'

// Containers
const DefaultContainer = () => import('@/containers/DefaultContainer')
const Container = () => import('@/containers/Container')

// Views
const Dashboard = () => import('@/views/Dashboard')

const Colors = () => import('@/views/theme/Colors')
const Typography = () => import('@/views/theme/Typography')

const Register = () => import('@/views/pages/Register')

// Users

Vue.use(Router)

function configRoutes() {
  return [
    {
      path: '/login',
      name: 'Login',
      component: (loginModule) => import('@/views/pages/Login'),
      meta:{
        logRequired: false
      },
    },
    {
      path: '/register',
      name: 'Register',
      component: (registerModule) => import('@/views/pages/Register'),
      meta:{
        logRequired: false
      },
    },
    {
      path: '/',
      name: 'Landing',
      component: (landingModule) => import('@/views/pages/Landing'),
      meta:{
        logRequired: false
      },
    },
    {
      path: '/home',
      name: 'Home',
      redirect: '/'
    },
    {
      path: '/logout',
      name: 'Logout',
      component: (logout) => import('@/views/pages/Logout'),
    },
    {
      path: '/404',
      name: 'Page404',
      component: (page404) => import('@/views/pages/Page404'),
      meta:{
        logRequired: false
      },
    },
    {
      path: '/500',
      name: 'Page500',
      component: (page500) => import('@/views/pages/Page500'),
      meta:{
        logRequired: false
      },
    },
    {
      path: '/profile',
      redirect: '/profile',
      name: '',
      component: Container,
      meta:{
        logRequired: true
      },
      children: [
        {
          path: '/profile',
          name: 'Profile',
          component: (profileModule) => import('@/views/profile/ProfileModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (users) => import('@/views/profile/Profile'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/search_worker',
          name: 'Search Worker',
          component: (searchModule) => import('@/views/search_worker/SearchWorkerModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/search_worker/SearchWorker'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/hire/:user_id',
          name: 'Hire',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (hire) => import('@/views/jobs/Hire'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/requested_jobs/',
          name: 'Requested Jobs',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (requestedJobs) => import('@/views/jobs/RequestedJobs'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/requested_job/:job_id',
          name: 'Requested Job',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (resquestedJob) => import('@/views/jobs/RequestedJob'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/job_offers/',
          name: 'Job Offers',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (jobOffers) => import('@/views/jobs/JobOffers'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/job_offer/:job_id',
          name: 'Job Offer',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (jobOffers) => import('@/views/jobs/JobOffer'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/completed_jobs/',
          name: 'Completed Jobs',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (completedJobs) => import('@/views/jobs/CompletedJobs'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/feed_quality/',
          name: 'Feed Quality Control',
          component: (feedQualityModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (completedJobs) => import('@/views/jobs/FeedQuality'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/nutritional/',
          name: 'Nutritional Management',
          component: (nutritionalManagementModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (nutritional) => import('@/views/jobs/Nutritional'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/data/',
          name: 'Data Visuals',
          component: (nutritionalManagementModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (nutritional) => import('@/views/dashboard/DataVisuals'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/ongoing_jobs/',
          name: 'Ongoing Jobs',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (ongoingJobs) => import('@/views/jobs/OngoingJobs'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/ongoing_jobs2/',
          name: 'Ongoing Jobs 2',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (ongoingJobs) => import('@/views/jobs/OngoingJobs2'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/growth/',
          name: 'Growth Monitoring',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (ongoingJobs) => import('@/views/jobs/GrowthMonitoring'),
              meta:{
                logRequired: true
              },
            },
            {
              path: 'pig/:pig_id',
              name: '',
              component: (pig) => import('@/views/jobs/Pig'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/training2/',
          name: 'Training & Education',
          component: (jobsModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (ongoingJobs) => import('@/views/users/Training2'),
              meta:{
                logRequired: true
              },
            },
            {
              path: 'view_training2/:training_id',
              name: '',
              component: (pig) => import('@/views/users/ViewTraining2'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/cancelled_jobs2/',
          name: 'Cancelled Jobs 2',
          component: (jobsModule) => import('@/views/jobs/JobsModule'),
          meta:{
            logRequired: true
          },
          children: [
            {
              path: '',
              name: '',
              component: (ongoingJobs) => import('@/views/jobs/CancelledJobs2'),
              meta:{
                logRequired: true
              },
            },
          ]
        },
        {
          path: '/user/:user_id',
          name: 'User',
          component: (searchModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true,
            role:[3,2]
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/users/User'),
              meta:{
                logRequired: true,
                role:[3,2]
              },
            },
          ]
        },
      ]
    },
    {
      path: '/dashboard',
      redirect: '/dashboard',
      name: '',
      component: DefaultContainer,
      meta:{
        logRequired: true
      },
      children: [
        {
          path: '/dashboard',
          name: 'Dashboard',
          component: Dashboard,
          meta:{
            logRequired: true,
            role:[1]
          },
        },
        {
          path: '/pending_users',
          name: 'Pending Users',
          component: (searchModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true,
            role:[1]
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/users/PendingUser'),
              meta:{
                logRequired: true,
                role:[1]
              },
            },
          ]
        },
        {
          path: '/active_users',
          name: 'Active Users',
          component: (searchModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true,
            role:[1]
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/users/ActiveUser'),
              meta:{
                logRequired: true,
                role:[1]
              },
            },
          ]
        },
        {
          path: '/training/',
          name: 'Training & Education',
          component: (searchModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true,
            role:[1]
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/users/Training'),
              meta:{
                logRequired: true,
                role:[1]
              },
            },{
              path: '/view_training/:training_id',
              name: '',
              component: (viewTraining) => import('@/views/users/ViewTraining'),
              meta:{
                logRequired: true,
                role:[1]
              },
            },
          ]
        },
        {
          path: '/view_user/:user_id',
          name: 'View User',
          component: (searchModule) => import('@/views/users/UsersModule'),
          meta:{
            logRequired: true,
            role:[1]
          },
          children: [
            {
              path: '',
              name: '',
              component: (search) => import('@/views/users/ViewUser'),
              meta:{
                logRequired: true,
                role:[1]
              },
            },
          ]
        },
        {
          path: '/settings',
          name: 'Settings',
          component: (settings) => import('@/views/settings/Settings'),
        },
      ]
    },
    // {
    //   path: '/dashboard',
    //   redirect: '/dashboard',
    //   name: '',
    //   component: DefaultContainer,

    //   children: [
    //     {
    //       path: '/dashboard',
    //       name: 'Dashboard',
    //       component: Dashboard,
    //       meta:{
    //       },
    //     },
    //     {
    //       path: '/users',
    //       name: 'Users',
    //       redirect: '/users/',
    //       component: (usersModule) => import('@/views/users/UsersModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (users) => import('@/views/users/Users'),
    //           meta:{
    //             role: [1]
    //           },
    //         },
    //         {
    //           path: 'add_user',
    //           name: 'Add User',
    //           component: (addUser) => import('@/views/users/AddUser'),
    //         },
    //         {
    //           path: 'user/:user_id',
    //           name: 'User',
    //           component: (student) => import('@/views/users/User'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/departments',
    //       name: 'Departments',
    //       redirect: '/departments/',
    //       component: (departmentsModule) => import('@/views/departments/DepartmentsModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (departments) => import('@/views/departments/Departments'),
    //         },
    //         {
    //           path: 'add_department',
    //           name: 'Add Department',
    //           component: (addDepartment) => import('@/views/departments/AddDepartment'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/rooms',
    //       name: 'Rooms',
    //       redirect: '/rooms/',
    //       component: (roomsModule) => import('@/views/rooms/RoomsModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (rooms) => import('@/views/rooms/Rooms'),
    //         },
    //         {
    //           path: 'add_room',
    //           name: 'Add Room',
    //           component: (addRoom) => import('@/views/rooms/AddRoom'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/students',
    //       name: 'Students',
    //       redirect: '/students/',
    //       component: (roomsModule) => import('@/views/students/StudentsModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (students) => import('@/views/students/Students'),
    //         },
    //         {
    //           path: 'student/:student_id',
    //           name: 'Student',
    //           component: (student) => import('@/views/students/Student'),
    //         },
    //         {
    //           path: 'add_old_students',
    //           name: 'Add Old Student',
    //           component: (addOldStudent) => import('@/views/students/AddOldStudents'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/courses',
    //       name: 'Courses',
    //       redirect: '/courses/',
    //       component: (coursesModule) => import('@/views/courses/CoursesModule'),
    //       meta:{
    //         role: [1]
    //       },
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (courses) => import('@/views/courses/Courses'),
    //         },
    //         {
    //           path: 'add_course',
    //           name: 'Add Course',
    //           component: (addCourse) => import('@/views/courses/AddCourse'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/schedules',
    //       name: 'Schedules',
    //       redirect: '/schedules/',
    //       component: (schedulingModule) => import('@/views/scheduling/SchedulingModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (schedules) => import('@/views/scheduling/Schedules'),
    //         },
    //         {
    //           path: 'schedule/:schedule_id/',
    //           name: 'Course Schedule',
    //           component: (schedule) => import('@/views/scheduling/Schedule'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/prospectuses',
    //       name: 'Prospectuses',
    //       redirect: '/prospectuses/',
    //       component: (prospectusesModule) => import('@/views/prospectuses/ProspectusesModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (prospectuses) => import('@/views/prospectuses/Prospectuses'),
    //         },
    //         {
    //           path: 'add_prospectus',
    //           name: 'Add Prospectus',
    //           component: (addProspectus) => import('@/views/prospectuses/AddProspectus'),
    //         },
    //         {
    //           path: 'prospectus/:prospectus_id/',
    //           name: 'Prospectus',
    //           component: (addProspectus) => import('@/views/prospectuses/Prospectus'),
    //           children:[
    //             {
    //               path: 'add_subjects',
    //               name: 'Add Subjects',
    //               component: (addSubjectss) => import('@/views/prospectuses/AddSubjects'),
    //             }
    //           ]
    //         },
    //       ]
    //     },
    //     {
    //       path: '/enrollment',
    //       name: 'Enrollment',
    //       redirect: '/enrollment/',
    //       component: (prospectusesModule) => import('@/views/enrollment/EnrollmentModule'),
    //       meta:{
    //         role: [1]
    //       },
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (enrollees) => import('@/views/enrollment/Enrollees'),
    //         },
    //         {
    //           path: 'enroll_new',
    //           name: 'Enroll New Student',
    //           component: (enrollNew) => import('@/views/enrollment/EnrollNew'),
    //         },
    //         {
    //           path: 'enroll_old',
    //           name: 'Enroll Old Student',
    //           component: (enrollOld) => import('@/views/enrollment/EnrollOld'),
    //         },
    //         {
    //           path: 'adding/:account_sm_id',
    //           name: 'Adding/ Dropping',
    //           component: (addingDropping) => import('@/views/enrollment/AddingDropping'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/rates',
    //       name: 'Rates',
    //       component: (paymentsModule) => import('@/views/payments/Rates'),
    //     },
    //     {
    //       path: '/payments',
    //       name: 'Payments',
    //       redirect: '/payments/for_down_payments',
    //       component: (paymentsModule) => import('@/views/payments/PaymentsModule'),
    //       children: [
    //         {
    //           path: 'for_down_payments',
    //           name: 'Down Payment',
    //           component: (downPayments) => import('@/views/payments/DownPayments'),
    //           meta:{
    //             role: [3]
    //           },
    //         },
    //         {
    //           path: 'grading_period_payments',
    //           name: 'Grading Period Payment',
    //           component: (gradingPeriodPayments) => import('@/views/payments/GradingPeriodPayments'),
    //         },
    //         {
    //           path: 'payment/:account_sm_id',
    //           name: 'Payment',
    //           component: (enrollOld) => import('@/views/payments/Payment'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/account_statements',
    //       name: 'Account Statements',
    //       redirect: '/account_statements/',
    //       component: (accountStatementsModule) => import('@/views/account_statements/AccountStatementsModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (accountStatements) => import('@/views/account_statements/AccountStatements'),
    //           meta:{
    //             role: [3]
    //           },
    //         },
    //         {
    //           path: 'account_statement/:account_sm_id',
    //           name: 'Account Statement',
    //           component: (accountStatement) => import('@/views/account_statements/AccountStatement'),
    //         },
    //       ]
    //     },
    //     {
    //       path: '/collections_report',
    //       name: 'Collections Report',
    //       redirect: '/collections_report/',
    //       component: (accountStatementsModule) => import('@/views/collections_report/CollectionsReportModule'),
    //       children: [
    //         {
    //           path: '',
    //           name: '',
    //           component: (collectionsReport) => import('@/views/collections_report/CollectionsReport'),
    //           meta:{
    //             role: [3,1]
    //           },
    //         }
    //       ]    
    //     },
    //     {
    //       path: '/subject_loads',
    //       name: 'Subjects Loads',
    //       component: (subjectLoads) => import('@/views/instructors/SubjectLoads'),
    //       meta:{
    //         role: [5,4]
    //       },
    //     },
    //     {
    //       path: '/grading_entry',
    //       name: 'Grading Entry',
    //       component: (gradingEntry) => import('@/views/instructors/GradingEntry'),
    //       meta:{
    //         role: [5,4]
    //       },
    //     },
    //     {
    //       path: '/settings',
    //       name: 'Settings',
    //       component: (settings) => import('@/views/settings/Settings'),
    //     },
    //     {
    //       path: '/logout',
    //       name: 'Logout',
    //       component: (logout) => import('@/views/pages/Logout'),
    //     },
    //   ]
    // },
  ]
}

export const router = new Router({
  mode: 'history', // https://router.vuejs.org/api/#mode
  linkActiveClass: 'open active',
  base: '/piggery/',
  scrollBehavior: () => ({ y: 0 }),
  routes: configRoutes()
})

router.beforeEach((to, from, next) => {
  var Role = localStorage.getItem('role_id')
  console.log(Role)
  isLogged().then(res => {
    if (res === true){
      if(isPermitted(to.meta.role) == false){
        console.log(to.meta.role)
        if(to.path != '/404'){
          next('/404')
          console.log('shit')
        } else{
          next()
        }
      }else {
        if(to.path === '/login'){
          next('/profile')
        }else if(to.path === '/register'){
          next('/profile')
        } else{
          if((to.path === '/profile/' || to.path === '/profile') && parseInt(Role) === 1){
            next('/dashboard')
          }  else{
            next()
            console.log(to.path)
          }   
        } 
      } 
    } else {
      if(to.meta.logRequired === true){
        next('/login')
      } else{
        next()
      }
    }
  });
})