<script lang="ts">
    import OnboardingCard from '#lib/components/onboarding/OnboardingCard.svelte';
    import ProfileDetailsForm from '#lib/components/onboarding/ProfileDetailsForm.svelte';

    let error = $state('');
</script>

<OnboardingCard step={1} title="Your details" description="Tell us a bit about yourself to set up your account." bind:error>
    <ProfileDetailsForm onError={(message) => (error = message)} />
</OnboardingCard>