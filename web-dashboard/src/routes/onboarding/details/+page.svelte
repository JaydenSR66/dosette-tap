<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import ProfileDetailsForm from '#lib/components/onboarding/ProfileDetailsForm.svelte';
    import SignOutLink from '#lib/components/onboarding/SignOutLink.svelte';

    let error = $state('');
</script>

<AuthLayout
        step={1}
        totalSteps={4}
        title="Your details"
        description="Tell us a bit about yourself to set up your account."
        {error}
>
    <ProfileDetailsForm onError={(message) => (error = message)} />

    {#snippet below()}
        <SignOutLink />
    {/snippet}
</AuthLayout>