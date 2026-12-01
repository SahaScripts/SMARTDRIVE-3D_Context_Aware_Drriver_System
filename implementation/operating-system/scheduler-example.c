/*
 * Extracted from legacy_baremetal_os/src/scheduler.c
 * Cooperative round-robin task scheduler invoked on each 100 Hz timer tick.
 * Cycles deterministically through registered kernel tasks (SENSOR, SAFETY, DISPLAY).
 */

/* Omitted in excerpt: task.h definitions (task_count, task_run) */
extern int task_count(void);
extern void task_run(int task_index);

static int current_task = -1;
static unsigned long ticks = 0;

void scheduler_init(void)
{
    current_task = -1;
    ticks = 0;
}

void scheduler_tick(void)
{
    int total = task_count();
    if (total == 0) {
        return;
    }

    ticks++;
    current_task = (current_task + 1) % total;
    task_run(current_task);
}

int scheduler_current_task(void)
{
    return current_task;
}
