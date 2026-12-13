<template>
    <article class="post" @click="$router.push(`/post/${postData.id}`)">
        <header class="post-header">
            <span class="post-date">{{ formattedDate }}</span>
        </header>
        <div class="post-body">
            <p class="post-text">{{ postData.body }}</p>
        </div>
    </article>
</template>

<script>
export default {
    name: 'Post',
    props: {
        postData: {
            type: Object,
            required: true
        }
    },
    computed: {
        formattedDate() {
            if (!this.postData.date) return '';
            return new Date(this.postData.date).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        }
    }
};
</script>

<style scoped>
.post {
  width: 100%;
  max-width: 500px;
  box-sizing: border-box;
  border-radius: 15px;
  background-color: #d8d8d8;
  padding: 1.2em 1.5em;
  margin: 0.8em 0;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.post:hover {
  background-color: #cccccc;
}

.post-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 0.6em;
}

.post-date {
  font-size: 0.95rem;
  color: #333;
}

.post-text {
  text-align: left;
  margin: 0;
  font-size: 1.05rem;
  color: #1d2d3a;
}
</style>