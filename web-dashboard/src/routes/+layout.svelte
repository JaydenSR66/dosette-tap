<script lang="ts">
	import './layout.css';
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import { Button } from '#lib/components/ui/button/index.js';
	import { authState } from '#lib/auth/state.svelte.js';
	import { logout } from '#lib/auth/actions.js';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();

	// Define public pages that do not require authentication
	const publicPages = ['/login', '/signup'];
	const isPublicPage = $derived(publicPages.includes(page.url.pathname));

	// Define onboarding page that require the user to complete onboarding
	const isOnboardingPage = $derived(page.url.pathname.startsWith('/onboarding'));

	// Check if the user is logged in and has completed onboarding
	const isOnboardingComplete = $derived(!!authState.user && !!authState.profileComplete);

	// Determine if the current page can be shown based on authentication and onboarding status
	const canShowPage = $derived(
			!authState.loading &&
			(!authState.user ? isPublicPage : isOnboardingComplete ? isOnboardingPage : !isPublicPage && !isOnboardingPage)
	);

	// If the user is not logged in and the page is not public, redirect to login.
	// If the user is logged in and the page is public, redirect to home.
	$effect(() => {
		if (authState.loading) return;
		if (!authState.user && !isPublicPage) goto('/login');
		if (!isOnboardingComplete && !isOnboardingPage) goto('/onboarding');
		if (authState.user && isOnboardingComplete && (isPublicPage || isOnboardingPage)) goto('/');
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Only show the page once Firebase has checked who is signed in and only if the user is signed in or the page is public -->
{#if canShowPage}
	<!-- Show the header only to signed in users on private pages -->
	{#if authState.user && !isPublicPage}
		<!-- Main header -->
		<header class="flex items-center justify-between border-b px-6 py-3">
			<span class="font-semibold">DosettaTap</span>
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
