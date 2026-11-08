<script lang="ts">
    import AuthCard from "#lib/components/auth/AuthCard.svelte";
    import SignInForm from "#lib/components/auth/SignInForm.svelte";

    let error = $state('');
</script>

<AuthCard
        title="Sign In to DosettaTap"
        description="Enter your credentials below to access your account."
        bind:error
>
    <SignInForm onError={(message) => (error = message)}/>

    <p class="text-muted-foreground text-center text-sm">
        Don't have an account? <a href="/signup" class="underline">Sign up</a>
    </p>
</AuthCard>