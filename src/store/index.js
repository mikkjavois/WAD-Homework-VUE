import { createStore } from 'vuex'

export default createStore({
  state: {
    posts: []
  },
  getters: {
    GetPosts:   state => state.posts,
  },
  mutations: {
    SetPosts:   (state, posts) => state.posts = posts,
  },
  actions: {
    async FetchPosts({ commit }) {
      commit('SetPosts', []);
    }
  }
});
