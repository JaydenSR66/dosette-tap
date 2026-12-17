<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import SignUpForm from '#lib/components/auth/SignUpForm.svelte';
    import GoogleButton from '#lib/components/auth/GoogleButton.svelte';

    let error = $state('');
    const setError = (message: string) => (error = message);
</script>

<AuthLayout title="Create an account" description="Sign up to start using DosetteTap." {error}>
    <SignUpForm onError={setError} />

    {#snippet footer()}
        <GoogleButton onError={setError} />
        <p class="text-muted-foreground text-center text-sm">
            Already have an account? <a href="/login" class="underline underline-offset-4">Sign in</a>
        </p>
    {/snippet}
</AuthLayout>