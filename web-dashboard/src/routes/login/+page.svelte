<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import SignInForm from '#lib/components/auth/SignInForm.svelte';
    import GoogleButton from '#lib/components/auth/GoogleButton.svelte';

    let error = $state('');
    const setError = (message: string) => (error = message);
</script>

<AuthLayout title="Sign in to DosetteTap" description="Enter your details below to access your account." {error}>
    <SignInForm onError={setError} />

    {#snippet footer()}
        <GoogleButton onError={setError} />
        <p class="text-muted-foreground text-center text-sm">
            Don't have an account? <a href="/signup" class="underline underline-offset-4">Sign up</a>
        </p>
    {/snippet}
</AuthLayout>