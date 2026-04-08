input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    if (index < 3) {
        index += 1
    } else {
        index = 0
    }
    basic.showNumber(index)
})
let index = 0
pins.addDisplay(pins.pins_DigitalPin(DigitalPin.C16), pins.pins_DigitalPin(DigitalPin.C17))
pins.clearDisplays(7)
pins.oled_reset(pins.oled_pages.y64)
pins.wattmeter_reset()
pins.wattmeter_reset(pins.wattmeter_i2c_addr.x44)
pins.oled_write_text(2, 0, 1, pins.pins_text("IN"))
pins.oled_write_text(2, 8, 8, pins.pins_text("V"))
pins.oled_write_text(2, 14, 15, pins.pins_text("mA"))
pins.oled_write_text(7, 0, 1, pins.pins_text("H2"))
pins.oled_write_text(7, 8, 8, pins.pins_text("V"))
pins.oled_write_text(7, 14, 15, pins.pins_text("mA"))
index = 0
let list = [
0,
0,
0,
0
]
basic.forever(function () {
    basic.pause(100)
    list[0] = pins.get_bus_voltage_V()
    pins.oled_write_text(2, 3, 6, pins.toText(list[0], 2), pins.oled_align.right)
    basic.pause(100)
    list[1] = pins.get_current_mA()
    pins.oled_write_text(2, 9, 12, list[1], pins.oled_align.right)
    basic.pause(100)
    list[2] = pins.get_bus_voltage_V(pins.wattmeter_i2c_addr.x44)
    pins.oled_write_text(7, 3, 6, pins.toText(list[2], 2), pins.oled_align.right)
    basic.pause(100)
    list[3] = pins.get_current_mA(pins.wattmeter_i2c_addr.x44)
    pins.oled_write_text(7, 9, 12, list[3], pins.oled_align.right)
    if (index % 2 == 0) {
        pins.zeigeText(pins.toText(list[index], 2), 0, 4)
    } else {
        pins.zeigeText(pins.toText(list[index], 0), 0, 4)
    }
    if (list[0] >= 2 && list[3] < -10) {
        pins.oled_write_text(0, 0, 15, pins.pins_text("IN 2 Volt H2"))
    } else if (list[0] >= 1 && list[1] > 5) {
        pins.oled_write_text(0, 0, 15, pins.pins_text("IN 2 Volt Solar"))
    } else {
        pins.oled_write_text(0, 0, 15, pins.pins_text("IN 2 Volt aus"))
    }
    if (list[3] > 5) {
        pins.oled_write_text(5, 0, 15, pins.pins_text("H2 Elektrolyse"))
    } else if (list[3] < -7) {
        pins.oled_write_text(5, 0, 15, pins.pins_text("Brennstoffzelle"))
    } else {
        pins.oled_write_text(5, 0, 15, pins.pins_text("H2 1 Volt aus"))
    }
})
