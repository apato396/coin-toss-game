input.onButtonPressed(Button.A, function () {
    rebirth = 0
    radio.setGroup(1)
    coin += randint(0, 2)
    if (coin == 1) {
        basic.showLeds(`
            . # # # .
            # # # # #
            # # # # #
            # # # # #
            . # # # .
            `)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Funk), music.PlaybackMode.InBackground)
        money += 1
    } else if (coin == 2) {
        basic.showLeds(`
            . # # # .
            # . . . #
            # . . . #
            # . . . #
            . # # # .
            `)
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.InBackground)
        money += -1
    }
})
input.onButtonPressed(Button.AB, function () {
    rebirth += 1
    radio.sendString("i rebirthed")
    basic.showNumber(bank)
    if (bank > 1000) {
        basic.showString("CONGRATULATIONS")
        basic.showString("YOU HAVE REBIRTHED")
        bank = 0
        coin = 0
        money = 0
    }
})
input.onButtonPressed(Button.B, function () {
    coin = 0
})
input.onGesture(Gesture.Shake, function () {
    bank = money
    music.play(music.tonePlayable(370, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    money = 0
})
input.onGesture(Gesture.TiltRight, function () {
    bank += 500
    basic.showString("cheat activated")
})
input.onGesture(Gesture.LogoDown, function () {
    radio.sendString("I got Admin")
    if (bank == 500) {
        basic.showString("admin unlocked")
        admin = 1
        bank += -500
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.stopAllSounds()
})
let admin = 0
let bank = 0
let money = 0
let rebirth = 0
let coin = 0
coin = 0
loops.everyInterval(60000, function () {
    let black_necklace = 0
    if (black_necklace == 1) {
        money += 1
    }
})
