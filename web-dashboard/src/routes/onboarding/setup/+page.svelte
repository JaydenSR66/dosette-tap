<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import NewPatientForm from '#lib/components/patients/NewPatientForm.svelte';
    import SignOutLink from '#lib/components/onboarding/SignOutLink.svelte';

    let error = $state('');
</script>

<AuthLayout
        step={3}
        totalSteps={4}
        title="Set up a new patient"
        description="Enter the details of the person whose medication you'll be managing."
        {error}
>
    <NewPatientForm onError={(message) => (error = message)} />

    {#snippet below()}
        <SignOutLink />
    {/snippet}
</AuthLayout>