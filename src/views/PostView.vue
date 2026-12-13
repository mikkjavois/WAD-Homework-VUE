<template>
</template>

<script>
export default {
    name: 'post',
    computed: {
        postData() {
            return this.$store.state.posts?.filter(p => p.id === this.$route.params.id)[0];
        }
    },
    async mounted() {
        const authenticated = await this.$store.dispatch("IsAuthenticated");
        if (!authenticated) {
            await this.$router.push("/login");
            return;
        }
        if (!this.$store.state.posts) {
            this.$store.dispatch("FetchPosts");
        }
    },
}
</script>

<style scoped>
</style>