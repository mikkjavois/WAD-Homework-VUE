import { createStore } from 'vuex'

export default createStore({
  state: {
    posts: []
  },
  getters: {
    GetPosts: state => state.posts,
  },
  mutations: {
    SetPosts: (state, posts) => state.posts = posts,
  },
  actions: {
    async FetchPosts({ commit }) {
      const response = await fetch("http://localhost:3000/api/posts", {
        credentials: 'include'
      })
      const posts = await response.json();
      commit('SetPosts', posts);
    },
    async IsAuthenticated() {
      const response = await fetch("http://localhost:3000/auth/authenticate", {
        credentials: 'include'
      });

      const data = await response.json();
      return data.authenticated === true;
    },
  }
});
