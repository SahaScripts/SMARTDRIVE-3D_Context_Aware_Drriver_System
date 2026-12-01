/*
 * Extracted from legacy_baremetal_os/src/ipc.c and src/sync.c
 * Circular ring-buffer IPC protected by an atomic x86 xchgl spinlock.
 */

typedef unsigned int uint32_t;

typedef struct {
    volatile uint32_t locked;
} spinlock_t;

typedef struct {
    int sender;
    int receiver;
    uint32_t data;
} ipc_message_t;

#define IPC_QUEUE_SIZE 16

static ipc_message_t queue[IPC_QUEUE_SIZE];
static int queue_head = 0;
static int queue_tail = 0;
static int queue_count = 0;
static spinlock_t ipc_lock;

void spinlock_acquire(spinlock_t *lock)
{
    uint32_t value;
    do {
        /* Atomic exchange: swaps 1 into lock->locked; 0 means lock acquired */
        __asm__ volatile (
            "xchgl %0, %1"
            : "=r"(value), "+m"(lock->locked)
            : "0"(1)
            : "memory"
        );
    } while (value != 0);
}

void spinlock_release(spinlock_t *lock)
{
    __asm__ volatile ("movl $0, %0" : "=m"(lock->locked) : : "memory");
}

int ipc_send(int sender, int receiver, uint32_t data)
{
    spinlock_acquire(&ipc_lock);

    if (queue_count >= IPC_QUEUE_SIZE) {
        spinlock_release(&ipc_lock);
        return -1; /* Buffer full */
    }

    queue[queue_tail].sender = sender;
    queue[queue_tail].receiver = receiver;
    queue[queue_tail].data = data;

    queue_tail = (queue_tail + 1) % IPC_QUEUE_SIZE;
    queue_count++;

    spinlock_release(&ipc_lock);
    return 0;
}
