<script lang="ts">
	import './layout.css';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import { authState } from '#lib/auth/state.svelte.js';
	import { logout } from '#lib/auth/actions.js';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();

	// Define public pages that do not require authentication
	const publicPages = ['/login', '/signup'];
	const isPublicPage = $derived(publicPages.includes(page.url.pathname));

	// Define all onboarding pages that require the user to complete onboarding
	const isOnboardingPage = $derived(page.url.pathname.startsWith('/onboarding'));

    // Check if the user is logged in and has completed onboarding
	const isOnboardingComplete = $derived(!!authState.user && authState.profileComplete);

	// Only show the page if the user is allowed to be on it, so nothing displays before a redirect
	const canShowPage = $derived(
			!authState.loading &&
			(!authState.user ? isPublicPage : !isOnboardingComplete ? isOnboardingPage : !isPublicPage && !isOnboardingPage)
	);

	// Signed out: only public pages, everything else goes to login
	// Signed in but not onboarded, only onboarding pages
	// Signed in and onboarded, public and onboarding pages go to home
	$effect(() => {
		if (authState.loading) return;
		if (!authState.user && !isPublicPage) goto('/login');
		if (authState.user && !isOnboardingComplete && !isOnboardingPage) goto('/onboarding');
		if (isOnboardingComplete && (isPublicPage || isOnboardingPage)) goto('/');
	});
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<!-- Only show the page once Firebase has checked who is signed in and only if the user is signed in or the page is public -->
{#if canShowPage}
    <!-- Show the header only to signed in users on private pages -->
    {#if authState.user && !isPublicPage && !isOnboardingPage}
        <!-- Main header -->
        <header class="flex items-center justify-between border-b px-6 py-3">
            <span class="font-semibold">DosetteTap</span>
            <div class="flex items-center gap-4 text-sm">
				<span class="text-muted-foreground">
					{authState.user.displayName ?? authState.user.email}
				</span>
                <Button variant="ghost" size="sm" onclick={logout}>Sign out</Button>
            </div>
        </header>
    {/if}
    {@render children()}
{/if}