<template>
  <div class="home">
    <button class="action-btn" @click="logout">Logout</button>
    
    <Post 
      v-for="post in posts" 
      :key="post.id" 
      :postData="post" 
    />

    <div class="bottom-actions">
      <button class="action-btn" @click="$router.push('/addpost')">Add post</button>
      <button class="action-btn" @click="deleteAll">Delete all</button>
    </div>
  </div>
</template>

<script>
import Post from '@/components/Post.vue';

export default {
  name: 'HomeView',
  components: { Post },
  computed: {
    posts() {
      return this.$store.state.posts;
    }
  },
  mounted() {
    this.$store.dispatch("FetchPosts");
  },
  methods: {
    async logout() {
      try {
        await fetch('http://localhost:3000/auth/logout', {
          credentials: 'include'
        });
        this.$router.push('/login');
      } catch (err) {
        console.error(err.message);
      }
    },
    deleteAll() {
      // Call DELETE /api/posts
      console.log("Delete all clicked");
    }
  }
};
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5em 1em;
}

.bottom-actions {
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 500px;
  margin-top: 1em;
}

.action-btn {
  background-color: #8ab6d6;
  color: #1d2d3a;
  font-weight: bold;
  font-size: 1rem;
  border: none;
  border-radius: 20px;
  padding: 0.6em 1.8em;
  cursor: pointer;
  margin-bottom: 1em;
}

.action-btn:hover {
  background-color: #72a5ca;
}
</style>