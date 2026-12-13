<template>
    <div class="signup-container">
        <form class="signup-form" @submit.prevent="handleLogin">
            <div class="form-row">
                <label for="email">Email</label>
                <input
                id="email"
                type="email"
                v-model="email"
                placeholder="Email"
                required
                />
            </div>

            <div class="form-row">
                <label for="password">Password</label>
                <input
                id="password"
                type="password"
                v-model="password"
                placeholder="Password"
                required
                />
            </div>

            <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>

            <section class="action-buttons">
                <button type="submit" class="signup-button">Login</button>
                <span style="font-weight: bold;">Or</span>
                <button @click="handleSignup" class="signup-button">Signup</button>
            </section>
        </form>
    </div>
</template>

<script>
export default {
    name: 'SignUpView',
    data() {
        return {
            email: '',
            password: '',
            errorMessage: ''
        };
    },
    methods: {
        handleSignup() {
            this.$router.push("/signup");
        },
        async handleLogin() {
            this.errorMessage = '';

            const response = await fetch("http://localhost:3000/auth/login", {
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
                body: JSON.stringify({
                    email: this.email,
                    password: this.password
                })
            });

            const auth = await response.json();

            if (!auth?.user_id) {
                this.errorMessage = 'Incorrect username or password'
            } else {
                location.assign("/");
            }
        }
    }
};
</script>

<style scoped>
.signup-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2em 1em;
}

.signup-form {
  background-color: #e4ebe5;
  border-radius: 15px;
  padding: 2em 2.5em;
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 1.2em;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1em;
}

.form-row label {
  width: 90px;
  text-align: right;
  font-weight: bold;
  color: #2c3e50;
}

.form-row input {
  flex: 1;
  padding: 0.65em 1em;
  border: none;
  border-radius: 15px;
  font-size: 1rem;
  outline: none;
}

.form-row input:focus {
  box-shadow: 0 0 0 2px darkcyan;
}

.error-message {
  color: #b00020;
  font-style: italic;
  font-size: 0.9rem;
  text-align: left;
  margin: 0;
  line-height: 1.4;
}

.signup-button {
  align-self: center;
  background-color: #8ab6d6;
  color: #1d2d3a;
  font-weight: bold;
  font-size: 1rem;
  border: none;
  border-radius: 20px;
  padding: 0.6em 2em;
  cursor: pointer;
  margin-top: 0.5em;
  transition: background-color 0.2s ease;
}

.signup-button:hover {
  background-color: #72a5ca;
}
.action-buttons {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
}
</style>