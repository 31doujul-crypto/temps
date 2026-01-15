let temp = 0
input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(988, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
basic.forever(function () {
    temp = input.temperature()
    basic.showNumber(temp)
})
