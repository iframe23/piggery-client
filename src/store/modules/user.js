import axios from 'axios'
import {api_url} from '../../main'
import sidebar_nav from '../../sidebar_nav'

const state = {
    user: {},
    pig:{},
    workers: [],
    feeds: [],
    feedTypes: [],
    qualityLogs: [],
    nutritionalLogs: [],
    users: [],
    training: [],
    trainings: [],
    pendingUsers: [],
    activeUsers: [],
    disapprovedUsers: [],
    loggedUser: null,
    certifications: [],
    sidebarNav: [],
    pigs: [],
    requestedJob: {},
    jobOffers: [],
    jobOffer: {},
    messages: [],
    averageRating: '',
    averageRating2: '',
    swines_statistics: {},
    users_statistics: {},
    roles_statistics: {},
    common_jobs: {},
    job_types: []
}

const getters = {
    user: state => state.user,
    pig: state => state.pig,
    workers: state => state.workers,
    feeds: state => state.feeds,
    feedTypes: state => state.feedTypes,
    qualityLogs: state => state.qualityLogs,
    nutritionalLogs: state => state.nutritionalLogs,
    users: state => state.users,
    training: state => state.training,
    trainings: state => state.trainings,
    pendingUsers: state => state.pendingUsers,
    activeUsers: state => state.activeUsers,
    disapprovedUsers: state => state.disapprovedUsers,
    loggedUser: state => state.loggedUser,
    certifications: state => state.certifications,
    sidebarNav: state => state.sidebarNav,
    pigs: state => state.pigs,
    requestedJob: state => state.requestedJob,
    jobOffers: state => state.jobOffers,
    jobOffer: state => state.jobOffer,
    messages: state => state.messages,
    averageRating: state => state.averageRating,
    averageRating2: state => state.averageRating2,
    swines_statistics: state => state.swines_statistics,
    users_statistics: state => state.users_statistics,
    roles_statistics: state => state.roles_statistics,
    common_jobs: state => state.common_jobs,
    job_types: state => state.job_types,
}

const actions = {
    async fetchSidebarNav({commit}){
        let data = {
            role: localStorage.getItem('role_id'),
            items: sidebar_nav.items
        }

        const response = await axios.post(api_url+'user/generate_sidebar_nav', data);

        commit('setSidebarNav', response.data);
    },
    async fetchLoggedUser({commit}){
        let loggedData = {
            role_id: localStorage.getItem('role_id'),
            username: localStorage.getItem('username'),
            token: localStorage.getItem('token')
        }

        const response = await axios.post(api_url+'user/logged_user', loggedData);
        console.log(response.data)
        commit('setLoggedUser', response.data);
    },
    async fetchUser({commit}, where){
        const response = await axios.post(api_url+'user/user', where);
        console.log(response.data)
        commit('setUser', response.data);
    },
    async fetchPig({commit}, where){
        const response = await axios.post(api_url+'user/pig', where);
        console.log(response.data)
        commit('setPig', response.data);
    },
    async fetchFeeds({commit}){
        const response = await axios.get(api_url+'user/feeds');
        console.log(response.data)
        commit('setFeeds', response.data);
    },
    async fetchFeedTypes({commit}){
        const response = await axios.get(api_url+'user/feed_types');
        console.log(response.data)
        commit('setFeedTypes', response.data);
    },
    async fetchUsers({commit}){
        const response = await axios.get(api_url+'user/users');
        console.log(response.data)
        commit('setUsers', response.data);
    },
    async fetchTraining({commit}, data){
        const response = await axios.post(api_url+'user/training', data);
        console.log(response.data)
        commit('setTraining', response.data);
    },
    async fetchTrainings({commit}){
        const response = await axios.get(api_url+'user/trainings');
        console.log(response.data)
        commit('setTrainings', response.data);
    },
    async fetchPendingUsers({commit}){
        const response = await axios.get(api_url+'user/pending_users');
        console.log(response.data)
        commit('setPendingUsers', response.data);
    },
    async fetchActiveUsers({commit}){
        const response = await axios.get(api_url+'user/active_users');
        console.log(response.data)
        commit('setActiveUsers', response.data);
    },
    async fetchDisapprovedUsers({commit}){
        const response = await axios.get(api_url+'user/disapproved_users');
        console.log(response.data)
        commit('setDisapprovedUsers', response.data);
    },
    async fetchWorkers({commit}, data){
        const response = await axios.post(api_url+'user/workers', data);
        console.log(response.data)
        commit('setWorkers', response.data);
    },
    async fetchCertifications({commit}, data){
        const response = await axios.post(api_url+'user/certifications', data);
        console.log(response.data)
        commit('setCertifications', response.data);
    },
    async fetchPigs({commit}, data){
        const response = await axios.post(api_url+'user/pigs', data);
        console.log(response.data)
        commit('setPigs', response.data);
    },
    async fetchRequestedJob({commit}, data){
        const response = await axios.post(api_url+'user/requested_job', data);
        console.log(response.data)
        commit('setRequestedJob', response.data);
    },
    async fetchJobOffers({commit}, data){
        const response = await axios.post(api_url+'user/job_offers', data);
        console.log(response.data)
        commit('setJobOffers', response.data);
    },
    async fetchJobOffer({commit}, data){
        const response = await axios.post(api_url+'user/job_offer', data);
        console.log(response.data)
        commit('setJobOffer', response.data);
    },
    async fetchMessages({commit}, data){
        const response = await axios.post(api_url+'user/messages', data);
        console.log(response.data)
        commit('setMessages', response.data);
    },
    async fetchQualityLogs({commit}, data){
        const response = await axios.post(api_url+'user/quality_logs', data);
        console.log(response.data)
        commit('setQualityLogs', response.data);
    },
    async fetchNutritionalLogs({commit}, data){
        const response = await axios.post(api_url+'user/nutritional_logs', data);
        console.log(response.data)
        commit('setNutritionalLogs', response.data);
    },
    async fetchAverageRating({commit}, data){
        const response = await axios.post(api_url+'user/average_rating', data);
        console.log(response.data)
        commit('setAverageRating', response.data);
    },
    async fetchAverageRating2({commit}, data){
        const response = await axios.post(api_url+'user/average_rating2', data);
        console.log(response.data)
        commit('setAverageRating2', response.data);
    },
    async fetchSwinesStatistics({commit}, data){
        const response = await axios.post(api_url+'user/swines_statistics', data);
        console.log(response.data)
        commit('setSwinesStatistics', response.data);
    },
    async fetchUsersStatistics({commit}){
        const response = await axios.get(api_url+'user/users_statistics');
        console.log(response.data)
        commit('setUsersStatistics', response.data);
    },
    async fetchRolesStatistics({commit}){
        const response = await axios.get(api_url+'user/roles_statistics');
        console.log(response.data)
        commit('setRolesStatistics', response.data);
    },
    async fetchCommonJobs({commit}){
        const response = await axios.get(api_url+'user/common_jobs');
        console.log(response.data)
        commit('setCommonJobs', response.data);
    },
    async fetchJobTypes({commit}){
        const response = await axios.get(api_url+'user/job_types');
        console.log(response.data)
        commit('setJobTypes', response.data);
    },
    async addUser({commit}, data){
        const response = await axios.post(api_url+'user/add_user', data);
        console.log(response.data)
        return response.data;
    },
    async addPig({commit}, data){
        const response = await axios.post(api_url+'user/add_pig', data);
        console.log(response.data)
        return response.data;
    },
    async addFeedQuality({commit}, data){
        const response = await axios.post(api_url+'user/add_feed_quality', data);
        console.log(response.data)
        return response.data;
    },
    async addNutritional({commit}, data){
        const response = await axios.post(api_url+'user/add_nutritional', data);
        console.log(response.data)
        return response.data;
    },
    async addMessage({commit}, data){
        const response = await axios.post(api_url+'user/add_message', data);
        console.log(response.data)
        return response.data;
    },
    async addRate({commit}, data){
        const response = await axios.post(api_url+'user/add_rate', data);
        console.log(response.data)
        return response.data;
    },
    async editUser({commit}, data){
        const response = await axios.post(api_url+'user/edit_user', data);
        console.log(response.data)
        return response.data;
    },
    async editPig({commit}, data){
        const response = await axios.post(api_url+'user/edit_pig', data);
        console.log(response.data)
        return response.data;
    },
    async editJob({commit}, data){
        const response = await axios.post(api_url+'user/edit_job', data);
        console.log(response.data)
        return response.data;
    },
    async accept({commit}, data){
        const response = await axios.post(api_url+'user/accept', data);
        console.log(response.data)
        return response.data;
    },
    async reject({commit}, data){
        const response = await axios.post(api_url+'user/reject', data);
        console.log(response.data)
        return response.data;
    },
    async pay({commit}, data){
        const response = await axios.post(api_url+'user/pay', data);
        console.log(response.data)
        return response.data;
    },
    async applyForApproval({commit}, data){
        const response = await axios.post(api_url+'user/apply_for_approval', data);
        console.log(response.data)
        return response.data;
    },
    async editUserStatus({commit}, data){
        const response = await axios.post(api_url+'user/edit_user_status', data);
        console.log(response.data)
        return response.data;
    },
    async loginUser({commit}, data){
        const response = await axios.post(api_url+'auth/login', data)
        console.log(response.data)
        return response.data;
    },
    async logoutUser({commit}){
        commit('setLoggedUser', null);
    },
    async submitFile({commit}, data){
        const response = await axios.post(api_url+'user/submit_file', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(response.data)
        return response.data;
    },
    async submitFile2({commit}, data){
        const response = await axios.post(api_url+'user/submit_file2', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(response.data)
        return response.data;
    },
    async submitFile3({commit}, data){
        const response = await axios.post(api_url+'user/submit_file3', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(response.data)
        return response.data;
    },
    async submitCertification({commit}, data){
        const response = await axios.post(api_url+'user/submit_certification', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log(response.data)
        return response.data;
    },
}

const mutations = {
    setUser: (state, user) => (state.user = user),
    setPig: (state, pig) => (state.pig = pig),
    setWorkers: (state, workers) => (state.workers = workers),
    setFeeds: (state, feeds) => (state.feeds = feeds),
    setFeedTypes: (state, feedTypes) => (state.feedTypes = feedTypes),
    setQualityLogs: (state, qualityLogs) => (state.qualityLogs = qualityLogs),
    setNutritionalLogs: (state, nutritionalLogs) => (state.nutritionalLogs = nutritionalLogs),
    setUsers: (state, users) => (state.users = users),
    setTraining: (state, training) => (state.training = training),
    setTrainings: (state, trainings) => (state.trainings = trainings),
    setPendingUsers: (state, pendingUsers) => (state.pendingUsers = pendingUsers),
    setActiveUsers: (state, activeUsers) => (state.activeUsers = activeUsers),
    setDisapprovedUsers: (state, disapprovedUsers) => (state.disapprovedUsers = disapprovedUsers),
    setLoggedUser: (state, loggedUser) => (state.loggedUser = loggedUser),
    setCertifications: (state, certifications) => (state.certifications = certifications),
    setSidebarNav: (state, sidebarNav) => (state.sidebarNav = sidebarNav),
    setPigs: (state, pigs) => (state.pigs = pigs),
    setRequestedJob: (state, requestedJob) => (state.requestedJob = requestedJob),
    setJobOffers: (state, jobOffers) => (state.jobOffers = jobOffers),
    setJobOffer: (state, jobOffer) => (state.jobOffer = jobOffer),
    setMessages: (state, messages) => (state.messages = messages),
    setAverageRating: (state, averageRating) => (state.averageRating = averageRating),
    setAverageRating2: (state, averageRating2) => (state.averageRating2 = averageRating2),
    setSwinesStatistics: (state, swines_statistics) => (state.swines_statistics = swines_statistics),
    setUsersStatistics: (state, users_statistics) => (state.users_statistics = users_statistics),
    setRolesStatistics: (state, roles_statistics) => (state.roles_statistics = roles_statistics),
    setCommonJobs: (state, common_jobs) => (state.common_jobs = common_jobs),
    setJobTypes: (state, job_types) => (state.job_types = job_types)
}

export default {
    state,
    getters,
    actions,
    mutations
}