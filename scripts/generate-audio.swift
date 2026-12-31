import Foundation

// Generates Duskfern's original, license-free ambient loops.
// Every track is synthesized from seeded procedural noise, shaped with simple
// filters, crossfaded into a seamless 60 second loop, and encoded to AAC .m4a
// with macOS afconvert.
//
// Usage: swift scripts/generate-audio.swift

let sampleRate = 44_100.0
let loopSeconds = 60.0
let crossfadeSeconds = 1.5
let loopSamples = Int(loopSeconds * sampleRate)
let crossfadeSamples = Int(crossfadeSeconds * sampleRate)
let totalSamples = loopSamples + crossfadeSamples
let outputDir = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
    .appendingPathComponent("assets/audio")

struct SeededRNG {
    var state: UInt64
    init(seed: UInt64) { state = seed | 1 }
    mutating func next() -> Double {
        state = state &* 6364136223846793005 &+ 1442695040888963407
        let value = Double((state >> 11) & 0xFFFF_FFFF_FFFF) / Double(0xFFFF_FFFF_FFFF)
        return value * 2.0 - 1.0
    }
}

func whiteNoise(count: Int, rng: inout SeededRNG) -> [Double] {
    var out = [Double](repeating: 0, count: count)
    for i in 0..<count { out[i] = rng.next() }
    return out
}

func pinkNoise(count: Int, rng: inout SeededRNG) -> [Double] {
    var out = [Double](repeating: 0, count: count)
    var b0 = 0.0, b1 = 0.0, b2 = 0.0, b3 = 0.0, b4 = 0.0, b5 = 0.0, b6 = 0.0
    for i in 0..<count {
        let w = rng.next()
        b0 = 0.99886 * b0 + w * 0.0555179
        b1 = 0.99332 * b1 + w * 0.0750759
        b2 = 0.96900 * b2 + w * 0.1538520
        b3 = 0.86650 * b3 + w * 0.3104856
        b4 = 0.55000 * b4 + w * 0.5329522
        b5 = -0.7616 * b5 - w * 0.0168980
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11
        b6 = w * 0.115926
    }
    return out
}

func lowPass(_ input: [Double], cutoff: Double) -> [Double] {
    let dt = 1.0 / sampleRate
    let rc = 1.0 / (2.0 * Double.pi * cutoff)
    let alpha = dt / (rc + dt)
    var out = [Double](repeating: 0, count: input.count)
    var y = 0.0
    for i in 0..<input.count {
        y += alpha * (input[i] - y)
        out[i] = y
    }
    return out
}

func highPass(_ input: [Double], cutoff: Double) -> [Double] {
    let low = lowPass(input, cutoff: cutoff)
    var out = [Double](repeating: 0, count: input.count)
    for i in 0..<input.count { out[i] = input[i] - low[i] }
    return out
}

func bandPass(_ input: [Double], low: Double, high: Double) -> [Double] {
    highPass(lowPass(input, cutoff: high), cutoff: low)
}

func mix(_ layers: [(samples: [Double], gain: Double)], count: Int) -> [Double] {
    var out = [Double](repeating: 0, count: count)
    for layer in layers {
        let upper = min(count, layer.samples.count)
        for i in 0..<upper { out[i] += layer.samples[i] * layer.gain }
    }
    return out
}

func crossfadeToLoop(_ raw: [Double]) -> [Double] {
    var out = [Double](repeating: 0, count: loopSamples)
    for i in 0..<loopSamples {
        if i < crossfadeSamples {
            let t = Double(i) / Double(crossfadeSamples)
            out[i] = raw[i] * t + raw[loopSamples + i] * (1.0 - t)
        } else {
            out[i] = raw[i]
        }
    }
    return out
}

func normalize(_ input: [Double], targetRMS: Double = 0.18, peakLimit: Double = 0.92) -> [Double] {
    var sumSquares = 0.0
    var peak = 0.0
    for sample in input {
        sumSquares += sample * sample
        peak = max(peak, abs(sample))
    }
    let rms = sqrt(sumSquares / Double(max(1, input.count)))
    guard rms > 0, peak > 0 else { return input }
    var scale = targetRMS / rms
    if peak * scale > peakLimit { scale = peakLimit / peak }
    return input.map { max(-peakLimit, min(peakLimit, $0 * scale)) }
}

func writeWav(_ samples: [Double], to url: URL) throws {
    var data = Data()
    let byteRate = Int(sampleRate) * 2
    let dataSize = samples.count * 2
    func appendASCII(_ text: String) { data.append(text.data(using: .ascii)!) }
    func appendLE32(_ value: Int) {
        var v = UInt32(value).littleEndian
        withUnsafeBytes(of: &v) { data.append(contentsOf: $0) }
    }
    func appendLE16(_ value: Int) {
        var v = UInt16(value).littleEndian
        withUnsafeBytes(of: &v) { data.append(contentsOf: $0) }
    }
    appendASCII("RIFF")
    appendLE32(36 + dataSize)
    appendASCII("WAVE")
    appendASCII("fmt ")
    appendLE32(16)
    appendLE16(1)
    appendLE16(1)
    appendLE32(Int(sampleRate))
    appendLE32(byteRate)
    appendLE16(2)
    appendLE16(16)
    appendASCII("data")
    appendLE32(dataSize)
    for sample in samples {
        let clamped = max(-1.0, min(1.0, sample))
        var v = Int16(clamped * 32767.0).littleEndian
        withUnsafeBytes(of: &v) { data.append(contentsOf: $0) }
    }
    try data.write(to: url)
}

func encode(_ samples: [Double], name: String) throws {
    try FileManager.default.createDirectory(at: outputDir, withIntermediateDirectories: true)
    let raw = normalize(crossfadeToLoop(samples))
    let wavURL = URL(fileURLWithPath: "/tmp/duskfern-\(name).wav")
    let outURL = outputDir.appendingPathComponent("\(name).m4a")
    try writeWav(raw, to: wavURL)
    let process = Process()
    process.executableURL = URL(fileURLWithPath: "/usr/bin/afconvert")
    process.arguments = [wavURL.path, outURL.path, "-f", "m4af", "-d", "aac", "-b", "96000"]
    try process.run()
    process.waitUntilExit()
    try FileManager.default.removeItem(at: wavURL)
    guard process.terminationStatus == 0 else {
        throw NSError(domain: "afconvert", code: Int(process.terminationStatus))
    }
    print("Generated \(name).m4a")
}

func t(_ index: Int) -> Double { Double(index) / sampleRate }

// 1. White noise
do {
    var rng = SeededRNG(seed: 0x51A7E)
    try encode(whiteNoise(count: totalSamples, rng: &rng), name: "white-noise")
}

// 2. Pink noise
do {
    var rng = SeededRNG(seed: 0x51A7F)
    try encode(pinkNoise(count: totalSamples, rng: &rng), name: "pink-noise")
}

// 3. Rain: hiss + low rumble + scattered droplets
do {
    var noiseRng = SeededRNG(seed: 0x1001)
    var dropRng = SeededRNG(seed: 0x1002)
    let white = whiteNoise(count: totalSamples, rng: &noiseRng)
    let hiss = bandPass(white, low: 900, high: 8000)
    let low = bandPass(white, low: 80, high: 500)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let slow = 0.88 + 0.12 * sin(2.0 * Double.pi * 5.0 * seconds / loopSeconds)
        mixed[i] = hiss[i] * 0.72 * slow + low[i] * 0.38
    }
    var cursor = 0.0
    while cursor < Double(totalSamples) / sampleRate {
        let start = Int(cursor * sampleRate)
        let frequency = 1400.0 + (dropRng.next() * 0.5 + 0.5) * 4200.0
        let duration = 0.025 + (dropRng.next() * 0.5 + 0.5) * 0.045
        let amplitude = 0.10 + (dropRng.next() * 0.5 + 0.5) * 0.20
        let length = min(Int(duration * sampleRate), totalSamples - start)
        if length > 0 {
            for j in 0..<length {
                let envelope = exp(-Double(j) / (0.012 * sampleRate))
                mixed[start + j] += sin(2.0 * Double.pi * frequency * Double(j) / sampleRate) * amplitude * envelope
            }
        }
        cursor += 0.028 + (dropRng.next() * 0.5 + 0.5) * 0.04
    }
    try encode(mixed, name: "rain")
}

// 4. Ocean: slow rolling swells with a little foam
do {
    var rng = SeededRNG(seed: 0x2001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let body = bandPass(whiteA, low: 50, high: 520)
    let foam = bandPass(whiteB, low: 650, high: 4200)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let phase = 2.0 * Double.pi * 7.0 * seconds / loopSeconds
        let swell = pow(0.5 + 0.5 * sin(phase - Double.pi / 2.0), 1.9)
        let foamSwell = pow(0.5 + 0.5 * sin(phase + 0.7), 3.0)
        mixed[i] = body[i] * (0.25 + 0.75 * swell) + foam[i] * 0.22 * (0.08 + 0.92 * foamSwell)
    }
    try encode(mixed, name: "ocean")
}

// 5. Waterfall: dense broadband water roar
do {
    var rng = SeededRNG(seed: 0x3001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let whiteC = whiteNoise(count: totalSamples, rng: &rng)
    let broad = bandPass(whiteA, low: 180, high: 6500)
    let mid = bandPass(whiteB, low: 350, high: 2400)
    let low = lowPass(whiteC, cutoff: 220)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let shimmer = 0.9 + 0.1 * sin(2.0 * Double.pi * 11.0 * seconds / loopSeconds)
        mixed[i] = broad[i] * 0.68 * shimmer + mid[i] * 0.38 + low[i] * 0.42
    }
    try encode(mixed, name: "waterfall")
}

// 6. Waves: slower, deeper swells than the ocean loop
do {
    var rng = SeededRNG(seed: 0x4001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let body = bandPass(whiteA, low: 70, high: 680)
    let foam = bandPass(whiteB, low: 1200, high: 5200)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let phase = 2.0 * Double.pi * 6.0 * seconds / loopSeconds
        let swell = pow(0.5 + 0.5 * sin(phase - Double.pi / 2.0), 2.4)
        let foamSwell = pow(0.5 + 0.5 * sin(phase + 0.45), 4.0)
        mixed[i] = body[i] * (0.12 + 0.88 * swell) + foam[i] * 0.2 * (0.04 + 0.96 * foamSwell)
    }
    try encode(mixed, name: "waves")
}

// 7. Fan: soft filtered air + a quiet motor hum
do {
    var rng = SeededRNG(seed: 0x5001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let air = lowPass(whiteA, cutoff: 900)
    let low = lowPass(whiteB, cutoff: 260)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let flutter = 1.0 + 0.04 * sin(2.0 * Double.pi * 30.0 * seconds / loopSeconds)
        let hum = 0.12 * sin(2.0 * Double.pi * 60.0 * seconds) +
            0.07 * sin(2.0 * Double.pi * 120.0 * seconds + 0.5) +
            0.035 * sin(2.0 * Double.pi * 180.0 * seconds + 1.1)
        mixed[i] = (air[i] * 0.85 + low[i] * 0.48) * flutter + hum
    }
    try encode(mixed, name: "fan")
}

// 8. Underwater: muffled low-frequency wash
do {
    var rng = SeededRNG(seed: 0x6001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let body = lowPass(whiteA, cutoff: 320)
    let deep = lowPass(whiteB, cutoff: 110)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let pulse = 0.78 + 0.22 * sin(2.0 * Double.pi * 5.0 * seconds / loopSeconds)
        let sub = 0.07 * sin(2.0 * Double.pi * 70.0 * seconds) * (0.8 + 0.2 * sin(2.0 * Double.pi * 3.0 * seconds / loopSeconds))
        mixed[i] = body[i] * 0.9 * pulse + deep[i] * 0.7 + sub
    }
    try encode(mixed, name: "underwater")
}

// 9. Train: low rumble, rail hiss, and repeating wheel clicks
do {
    var rng = SeededRNG(seed: 0x7001)
    let whiteA = whiteNoise(count: totalSamples, rng: &rng)
    let whiteB = whiteNoise(count: totalSamples, rng: &rng)
    let rumbleA = lowPass(whiteA, cutoff: 140)
    let rumbleB = bandPass(whiteB, low: 120, high: 700)
    var mixed = [Double](repeating: 0, count: totalSamples)
    for i in 0..<totalSamples {
        let seconds = t(i)
        let sway = 0.85 + 0.15 * sin(2.0 * Double.pi * 20.0 * seconds / loopSeconds)
        mixed[i] = rumbleA[i] * 0.8 * sway + rumbleB[i] * 0.32
    }
    let rail = bandPass(whiteNoise(count: totalSamples, rng: &rng), low: 900, high: 3200)
    for i in 0..<totalSamples {
        let seconds = t(i)
        mixed[i] += rail[i] * 0.10 * (0.8 + 0.2 * sin(2.0 * Double.pi * 30.0 * seconds / loopSeconds))
    }
    // 80 wheel cycles in 60 seconds, each with a close double click.
    let period = 0.75
    let totalSeconds = Double(totalSamples) / sampleRate
    var cycle = 0.0
    while cycle < totalSeconds {
        for (offset, gain) in [(0.0, 0.20), (0.105, 0.13)] {
            let start = Int((cycle + offset) * sampleRate)
            let length = min(Int(0.075 * sampleRate), totalSamples - start)
            if length > 0 {
                for j in 0..<length {
                    let env = exp(-Double(j) / (0.015 * sampleRate))
                    let thud = sin(2.0 * Double.pi * 165.0 * Double(j) / sampleRate) * 0.6
                    let tick = sin(2.0 * Double.pi * 1850.0 * Double(j) / sampleRate) * 0.4
                    mixed[start + j] += (thud + tick) * gain * env
                }
            }
        }
        cycle += period
    }
    try encode(mixed, name: "train")
}

print("All Duskfern audio loops generated.")
