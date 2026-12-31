import AppKit
import CoreGraphics
import Foundation

// Generates the Duskfern app icon, Android adaptive foreground, splash mark, and favicon.
// Usage: swift scripts/generate-brand-assets.swift

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let imagesDir = root.appendingPathComponent("assets/images")

func color(_ hex: String, alpha: CGFloat = 1) -> NSColor {
    var value = hex.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
    if value.count == 6 { value += "FF" }
    var int: UInt64 = 0
    Scanner(string: value).scanHexInt64(&int)
    let r = CGFloat((int >> 24) & 0xFF) / 255.0
    let g = CGFloat((int >> 16) & 0xFF) / 255.0
    let b = CGFloat((int >> 8) & 0xFF) / 255.0
    let a = CGFloat(int & 0xFF) / 255.0 * alpha
    return NSColor(srgbRed: r, green: g, blue: b, alpha: a)
}

func makeCanvas(size: Int) -> (NSBitmapImageRep, CGContext) {
    let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: size,
        pixelsHigh: size,
        bitsPerSample: 8,
        samplesPerPixel: 4,
        hasAlpha: true,
        isPlanar: false,
        colorSpaceName: .deviceRGB,
        bytesPerRow: 0,
        bitsPerPixel: 0
    )!
    let nsContext = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = nsContext
    return (rep, nsContext.cgContext)
}

func save(_ rep: NSBitmapImageRep, _ name: String) throws {
    let url = imagesDir.appendingPathComponent(name)
    let data = rep.representation(using: .png, properties: [:])!
    try data.write(to: url)
}

func roundedBar(_ ctx: CGContext, x: CGFloat, y: CGFloat, w: CGFloat, h: CGFloat, fill: NSColor) {
    let radius = min(w, h) / 2
    let path = CGPath(roundedRect: CGRect(x: x, y: y, width: w, height: h), cornerWidth: radius, cornerHeight: radius, transform: nil)
    ctx.addPath(path)
    ctx.setFillColor(fill.cgColor)
    ctx.fillPath()
}

func drawWaveMark(_ ctx: CGContext, size: CGFloat, scale: CGFloat) {
    let mint = color("#7DE8D1")
    let softMint = color("#B6F5E8")
    let bars: [(CGFloat, CGFloat, NSColor)] = [
        (-0.285, 0.26, softMint),
        (-0.155, 0.48, mint),
        (-0.025, 0.72, mint),
        (0.105, 0.48, mint),
        (0.235, 0.26, softMint),
    ]
    let barWidth = size * 0.095 * scale
    let centerY = size * 0.5
    for (offset, heightRatio, fill) in bars {
        let height = size * heightRatio * scale
        let x = size * (0.5 + offset * scale) - barWidth / 2
        roundedBar(ctx, x: x, y: centerY - height / 2, w: barWidth, h: height, fill: fill)
    }
}

func drawBackground(_ ctx: CGContext, size: CGFloat) {
    let top = color("#0A1220")
    let bottom = color("#13243A")
    let gradient = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: [top.cgColor, bottom.cgColor] as CFArray, locations: [0, 1])!
    ctx.drawLinearGradient(gradient, start: CGPoint(x: 0, y: size), end: CGPoint(x: size, y: 0), options: [])
    // Soft glow behind the waveform.
    let glow = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: [color("#4FD1C5", alpha: 0.22).cgColor, color("#4FD1C5", alpha: 0).cgColor] as CFArray, locations: [0, 1])!
    ctx.drawRadialGradient(glow, startCenter: CGPoint(x: size * 0.5, y: size * 0.5), startRadius: 0, endCenter: CGPoint(x: size * 0.5, y: size * 0.5), endRadius: size * 0.46, options: [])
}

let iconSize = 1024
let (iconRep, iconCtx) = makeCanvas(size: iconSize)
drawBackground(iconCtx, size: CGFloat(iconSize))
drawWaveMark(iconCtx, size: CGFloat(iconSize), scale: 1.0)
try save(iconRep, "icon.png")

let (adaptiveRep, adaptiveCtx) = makeCanvas(size: iconSize)
drawWaveMark(adaptiveCtx, size: CGFloat(iconSize), scale: 0.78)
try save(adaptiveRep, "adaptive-icon.png")

let (splashRep, splashCtx) = makeCanvas(size: iconSize)
drawWaveMark(splashCtx, size: CGFloat(iconSize), scale: 0.9)
try save(splashRep, "splash-icon.png")

let faviconSize = 64
let (favRep, favCtx) = makeCanvas(size: faviconSize)
drawBackground(favCtx, size: CGFloat(faviconSize))
drawWaveMark(favCtx, size: CGFloat(faviconSize), scale: 1.0)
try save(favRep, "favicon.png")

print("Generated Duskfern icons in assets/images.")
