<script lang="ts">
    import AuthCard from "#lib/components/auth/AuthCard.svelte";
    import SignUpForm from "#lib/components/auth/SignUpForm.svelte";

    let error = $state('');
</script>

<AuthCard
        title="Create an Account"
        description="Sign up to start using DosettaTap."
        bind:error
>
    <SignUpForm onError={(message) => (error = message)}/>

    <p class="text-muted-foreground text-center text-sm">
        Already have an account? <a href="/login" class="underline">Sign in</a>
    </p>
</AuthCard>