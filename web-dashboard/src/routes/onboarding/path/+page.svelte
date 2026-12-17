<script lang="ts">
    import UserPlusIcon from '@lucide/svelte/icons/user-plus';
    import KeyRoundIcon from '@lucide/svelte/icons/key-round';
    import AuthLayout from '#lib/components/layout/AuthLayout.svelte';
    import SignOutLink from '#lib/components/onboarding/SignOutLink.svelte';
    import { Button } from '#lib/components/ui/button/index.js';

    // The two ways to get started, each goes to its own onboarding page
    const options = [
        {
            href: '/onboarding/setup',
            icon: UserPlusIcon,
            title: 'Set up a new patient',
            description: "You'll manage their medication and can invite others to help."
        },
        {
            href: '/onboarding/join',
            icon: KeyRoundIcon,
            title: 'Join with an invite code',
            description: 'Use a code you\'ve been sent to join as a carer, or as the patient.'
        }
    ];
</script>

<AuthLayout step={2} totalSteps={4} title="How will you use DosetteTap?" description="Choose how you want to get started.">
    {#each options as option (option.href)}
        <Button href={option.href} variant="outline" class="h-auto justify-start gap-4 p-4 text-left whitespace-normal">
            <option.icon class="size-5 shrink-0" />
            <div class="flex flex-col gap-1">
                <span class="font-medium">{option.title}</span>
                <span class="text-muted-foreground text-sm font-normal">{option.description}</span>
            </div>
        </Button>
    {/each}

    {#snippet below()}
        <SignOutLink />
    {/snippet}
</AuthLayout>