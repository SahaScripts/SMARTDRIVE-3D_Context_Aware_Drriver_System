# Operating System Design

![OS Kernel Architecture](../diagrams/os-kernel-architecture.png)

## Bare-Metal IA-32 Kernel
The archived bare-metal OS (`legacy_baremetal_os/src/`) boots via Multiboot (`boot.asm`) into `kernel_main()` (`kernel.c`) and initializes:
- **100 Hz PIT Timer (`timer.c`, `timer_interrupt.asm`)**: Programs Intel 8253/8254 Channel 0 with divisor `1193182 / 100` (`10 ms` tick). `timer_interrupt` saves general-purpose and segment registers (`pusha`, `ds/es/fs/gs`), invokes `timer_handler`, and returns via `iretd`.
- **Cooperative Round-Robin Scheduler (`scheduler.c`)**: Advances `current_task = (current_task + 1) % total` on each tick, cycling deterministically across `SENSOR`, `SAFETY`, and `DISPLAY` tasks.
- **Atomic Spinlocks (`sync.c`)**: Uses inline x86 `xchgl` to atomically swap `1` into `lock->locked` until `0` is observed, with `"memory"` clobber barriers.
- **Ring-Buffer IPC (`ipc.c`)**: Fixed-capacity circular buffer (`IPC_QUEUE_SIZE`) supporting `ipc_send()` and `ipc_receive()` under spinlock protection.

## RTOS Concepts in SMARTDRIVE 3D Backend
The TypeScript backend mirrors these OS patterns in user space:
- **Cyclic Executive**: `SimulationEngine` runs a `100 ms` (`10 Hz`) periodic tick.
- **Producer-Consumer Bounded Queue**: `BoundedEventQueue` enforces fixed capacity, dropping/counting overflow rather than growing unboundedly, while decoupling tick execution from SQLite persistence.
- **Single-Writer Immutable Snapshots**: Only `SimulationEngine.tick()` mutates simulation state; readers receive immutable state snapshots via REST and Socket.IO.
