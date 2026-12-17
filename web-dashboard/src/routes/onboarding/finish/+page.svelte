<script lang="ts">
    import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import { Button } from '#lib/components/ui/button/index.js';
    import { authState } from '#lib/auth/state.svelte.js';
    import { completeOnboarding } from '#lib/auth/actions.js';
    import { getErrorMessage } from '#lib/auth/errors.js';

    let error = $state('');
    let busy = $state(false);

    // Finish onboarding, the layout then sees it's done and sends the user to the dashboard
    async function finish() {
        busy = true;
        try {
            await completeOnboarding();
            await authState.refreshProfile();
        } catch (e) {
            error = getErrorMessage(e);
            busy = false;
        }
    }
</script>

<AuthLayout
        step={4}
        totalSteps={4}
        title="You're all set"
        description="Your account is ready. You can set up medication schedules from the dashboard."
        {error}
>

    <Button onclick={finish} disabled={busy}>Go to dashboard</Button>
</AuthLayout>