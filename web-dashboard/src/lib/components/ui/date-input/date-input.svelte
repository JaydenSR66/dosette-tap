<script lang="ts">
    import { DateField } from 'bits-ui';
    import { getLocalTimeZone, parseDate, today } from '@internationalized/date';

    let { id, value = $bindable('') }: { id?: string; value?: string } = $props();
</script>

<DateField.Root
        locale="en-GB"
        maxValue={today(getLocalTimeZone())}
        bind:value={() => (value ? parseDate(value) : undefined), (date) => (value = date?.toString() ?? '')}
>
    <DateField.Input
            {id}
            class="border-input focus-within:border-ring focus-within:ring-ring/50 flex h-9 w-full items-center rounded-md border bg-transparent px-3 text-sm shadow-xs focus-within:ring-[3px]"
    >
        {#snippet children({ segments })}
            {#each segments as { part, value: segment }, index (index)}
                <DateField.Segment
                        {part}
                        class="data-placeholder:text-muted-foreground focus:bg-accent rounded px-0.5 tabular-nums focus:outline-none"
                >
                    {segment}
                </DateField.Segment>
            {/each}
        {/snippet}
    </DateField.Input>
</DateField.Root>