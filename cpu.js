// ===== CPU CORE MOD (SAFE) =====

// POWER SOURCE
elements.cpu_power_source = {
    color: "#ffe066",
    category: "electronics",
    conduct: 1,
    behavior: behaviors.WALL
};

// WIRE
elements.cpu_wire_basic = {
    color: "#777777",
    category: "electronics",
    conduct: 1,
    behavior: behaviors.WALL
};

// CPU CORE
elements.cpu_core = {
    color: "#00ffd5",
    category: "electronics",
    conduct: 1,
    properties: {
        running: false
    },
    tick(pixel) {
        pixel.running = pixel.charge > 0;
    }
};

// RAM CELL (1 BIT)
elements.cpu_ram_cell = {
    color: "#4d79ff",
    category: "electronics",
    conduct: 1,
    properties: {
        bit: 0
    },
    tick(pixel) {
        pixel.bit = pixel.charge > 0 ? 1 : 0;
    }
};

// GPU OUTPUT PIXEL
elements.cpu_gpu_pixel = {
    color: "#b84dff",
    category: "electronics",
    conduct: 1,
    tick(pixel) {
        pixel.color = pixel.charge > 0 ? "#ffffff" : "#b84dff";
    }
};
