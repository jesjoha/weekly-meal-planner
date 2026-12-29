<script lang="ts">
    import DatePicker from '#lib/components/DatePicker.svelte';
    import type { DateValue } from '@skeletonlabs/skeleton-svelte';
    import { parseDate } from '@skeletonlabs/skeleton-svelte';

    let date = $state(parseDate(new Date())); 

    const handleDatePicked = (pickedDate: DateValue[]) => {
        date = pickedDate[0];
        console.log('Picked date:', date);
    };
</script>
<h1>Welcome to the Meal Plans Page</h1>
<p>This is where you can generate and manage your weekly meal plans.</p>

<h1>date: {date.toString()}</h1>
<DatePicker onPicked={handleDatePicked}/>
