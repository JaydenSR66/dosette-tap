<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import JoinPatientForm from '#lib/components/patients/JoinPatientForm.svelte';
    import SignOutLink from '#lib/components/onboarding/SignOutLink.svelte';

    let error = $state('');
</script>

<AuthLayout
        step={3}
        totalSteps={4}
        title="Join with an invite code"
        description="Enter the code you were sent to join as a carer or as the patient."
        {error}
>
    <JoinPatientForm onError={(message) => (error = message)} />

    {#snippet below()}
        <SignOutLink />
    {/snippet}
</AuthLayout>