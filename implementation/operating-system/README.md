# Bare-Metal IA-32 Operating System Excerpts

These excerpts are extracted from the bare-metal x86 kernel (`legacy_baremetal_os/src/`) to illustrate the real-time scheduling and synchronization primitives:

1. **`timer-interrupt-example.c`** (`timer.c` + `timer_interrupt.asm` reference): Configures the Intel 8253/8254 Programmable Interval Timer (PIT) Channel 0 to generate IRQ0 at **100 Hz** (`1193182 / 100`).
2. **`scheduler-example.c`** (`scheduler.c`): Implements the cooperative round-robin task scheduler cycling across registered kernel tasks (`SENSOR`, `SAFETY`, `DISPLAY`).
3. **`ipc-ring-buffer-example.c`** (`ipc.c` + `sync.c` spinlock): Implements a fixed-size circular ring-buffer message queue protected by an atomic `xchgl` spinlock.

> *Note: These are illustrative excerpts extracted from the private kernel build; they omit `boot.asm`, `idt.c`, `memory.c`, and `linker.ld`.*
