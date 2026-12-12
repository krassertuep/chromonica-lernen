/**
 * Audio playback in the browser (Web Audio API).
 *
 * All sounds are harmonica samples from the FluidR3 GM soundfont (CC BY 3.0),
 * served from our own site under /soundfont. Nothing is loaded from third parties.
 */

import abcjs from 'abcjs'

let context: AudioContext | undefined

/** One shared AudioContext for the whole app; abcjs uses the same one. */
export function audioContext(): AudioContext {
  if (!context) {
    context = new AudioContext()
    abcjs.synth.registerAudioContext(context)
  }
  return context
}

export const soundFontUrl = `${import.meta.env.BASE_URL}soundfont/`

/** General MIDI program number of the harmonica. */
export const HARMONICA_PROGRAM = 22

const FILE_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

export function sampleUrl(midi: number): string {
  const octave = Math.floor(midi / 12) - 1
  return `${soundFontUrl}harmonica-mp3/${FILE_NAMES[midi % 12]}${octave}.mp3`
}

const buffers = new Map<number, Promise<AudioBuffer>>()

function loadSample(midi: number): Promise<AudioBuffer> {
  let buffer = buffers.get(midi)
  if (!buffer) {
    const ctx = audioContext()
    buffer = fetch(sampleUrl(midi))
      .then((r) => {
        if (!r.ok) throw new Error(`Sample for MIDI ${midi} not found`)
        return r.arrayBuffer()
      })
      .then((data) => ctx.decodeAudioData(data))
    buffer.catch(() => buffers.delete(midi))
    buffers.set(midi, buffer)
  }
  return buffer
}

/** How long a single clicked tone sounds, in seconds. */
export const TONE_SECONDS = 1.2

/** Play a single harmonica tone, e.g. when a note is clicked. */
export async function playTone(midi: number, seconds = TONE_SECONDS): Promise<void> {
  const ctx = audioContext()
  if (ctx.state === 'suspended') await ctx.resume()
  const buffer = await loadSample(midi)
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const gain = ctx.createGain()
  const now = ctx.currentTime
  gain.gain.setValueAtTime(1, now)
  gain.gain.setTargetAtTime(0, now + seconds, 0.08)
  source.connect(gain).connect(ctx.destination)
  source.start(now)
  source.stop(now + seconds + 0.5)
}
