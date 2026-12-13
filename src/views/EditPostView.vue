<template>
    <p>{{ postData?.body }}</p>
</template>

<script>
export default {
    name: 'post',
    computed: {
        postData() {
            return this.$store.state.posts.find(
                post => String(post.id) === this.$route.params.id
            );
        }
    },
    async mounted() {
        const authenticated = await this.$store.dispatch("IsAuthenticated");
        if (!authenticated) {
            await this.$router.push("/login");
            return;
        }
        if (this.$store.state.posts.length === 0) {
            this.$store.dispatch("FetchPosts");
        }
        },
}
</script>

<style scoped>
</style>