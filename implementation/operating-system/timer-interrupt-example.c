/*
 * Extracted from legacy_baremetal_os/src/timer.c
 * Configures Intel 8253/8254 PIT Channel 0 for a 100 Hz system tick (10 ms period).
 * Triggered via Assembly ISR wrapper (timer_interrupt.asm: pusha -> call timer_handler -> iretd).
 */

typedef unsigned char uint8_t;
typedef unsigned short uint16_t;
typedef unsigned int uint32_t;

#define PIT_COMMAND  0x43
#define PIT_CHANNEL0 0x40

static inline void outb(uint16_t port, uint8_t value)
{
    __asm__ volatile ("outb %0, %1" : : "a"(value), "Nd"(port));
}

void timer_init(void)
{
    /* Base oscillator frequency = 1,193,182 Hz; divisor = 11931 -> ~100 Hz */
    uint32_t divisor = 1193182 / 100;

    outb(PIT_COMMAND, 0x36); /* Channel 0, lobyte/hibyte, mode 3 (square wave) */
    outb(PIT_CHANNEL0, (uint8_t)(divisor & 0xFF));
    outb(PIT_CHANNEL0, (uint8_t)((divisor >> 8) & 0xFF));
}
