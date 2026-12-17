<script lang="ts">
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import ProfileDetailsForm from '#lib/components/onboarding/ProfileDetailsForm.svelte';
    import { FieldDescription } from '#lib/components/ui/field/index.js';
    import { logout } from '#lib/auth/actions.js';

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

    <!-- Lets someone who signed in with the wrong account get out of onboarding -->
    {#snippet below()}
        <FieldDescription class="text-center">
            Not you? <button type="button" class="underline underline-offset-4" onclick={logout}>Sign out</button>
        </FieldDescription>
    {/snippet}
</AuthLayout>