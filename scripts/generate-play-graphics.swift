import AppKit
import CoreGraphics
import Foundation

// Generates the Google Play store graphics that are not screenshots:
// - store/graphics/play-icon-512.png (512 x 512, opaque)
// - store/graphics/play-feature-graphic-1024x500.jpg (1024 x 500, opaque JPEG)
//
// Usage: swift scripts/generate-play-graphics.swift

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let outputDir = root.appendingPathComponent("store/graphics")
let fm = FileManager.default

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

func makeCanvas(width: Int, height: Int) -> (NSBitmapImageRep, CGContext) {
    let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil,
        pixelsWide: width,
        pixelsHigh: height,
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

func save(_ rep: NSBitmapImageRep, to filename: String) throws {
    try fm.createDirectory(at: outputDir, withIntermediateDirectories: true)
    let data = rep.representation(using: .png, properties: [:])!
    try data.write(to: outputDir.appendingPathComponent(filename))
}

func saveJPEG(_ rep: NSBitmapImageRep, to filename: String) throws {
    try fm.createDirectory(at: outputDir, withIntermediateDirectories: true)
    let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.92])!
    try data.write(to: outputDir.appendingPathComponent(filename))
}

func rounded(
    _ ctx: CGContext,
    x: CGFloat,
    top: CGFloat,
    w: CGFloat,
    h: CGFloat,
    radius: CGFloat,
    fill: NSColor,
    stroke: NSColor? = nil,
    lineWidth: CGFloat = 1,
    canvasH: CGFloat
) {
    let rect = CGRect(x: x, y: canvasH - top - h, width: w, height: h)
    let path = CGPath(roundedRect: rect, cornerWidth: radius, cornerHeight: radius, transform: nil)
    ctx.addPath(path)
    ctx.setFillColor(fill.cgColor)
    ctx.fillPath()
    if let stroke = stroke {
        ctx.addPath(path)
        ctx.setStrokeColor(stroke.cgColor)
        ctx.setLineWidth(lineWidth)
        ctx.strokePath()
    }
}

func drawText(
    _ value: String,
    x: CGFloat,
    top: CGFloat,
    w: CGFloat,
    h: CGFloat,
    font: NSFont,
    color: NSColor,
    lineSpacing: CGFloat = 0,
    canvasH: CGFloat
) {
    let style = NSMutableParagraphStyle()
    style.lineSpacing = lineSpacing
    style.lineBreakMode = .byWordWrapping
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: color,
        .paragraphStyle: style,
    ]
    let attributed = NSAttributedString(string: value, attributes: attrs)
    let rect = CGRect(x: x, y: canvasH - top - h, width: w, height: h)
    attributed.draw(with: rect, options: [.usesLineFragmentOrigin, .usesFontLeading])
}

// MARK: - Play icon (512 x 512)

do {
    let (rep, ctx) = makeCanvas(width: 512, height: 512)
    let gradient = CGGradient(
        colorsSpace: CGColorSpaceCreateDeviceRGB(),
        colors: [color("#0B1B2B").cgColor, color("#07111B").cgColor] as CFArray,
        locations: [0, 1]
    )!
    ctx.drawLinearGradient(gradient, start: CGPoint(x: 0, y: 512), end: CGPoint(x: 512, y: 0), options: [])

    let bars: [CGFloat] = [0.38, 0.66, 1, 0.66, 0.38]
    let barW: CGFloat = 44
    let gap: CGFloat = 28
    let maxH: CGFloat = 286
    let totalW = barW * 5 + gap * 4
    let startX = (512 - totalW) / 2
    for (index, factor) in bars.enumerated() {
        let h = maxH * factor
        rounded(
            ctx,
            x: startX + CGFloat(index) * (barW + gap),
            top: (512 - h) / 2,
            w: barW,
            h: h,
            radius: barW / 2,
            fill: color("#7DE8D1"),
            canvasH: 512
        )
    }
    try save(rep, to: "play-icon-512.png")
}

// MARK: - Feature graphic (1024 x 500)

do {
    let W: CGFloat = 1024
    let H: CGFloat = 500
    let (rep, ctx) = makeCanvas(width: Int(W), height: Int(H))

    let gradient = CGGradient(
        colorsSpace: CGColorSpaceCreateDeviceRGB(),
        colors: [color("#0F3D33").cgColor, color("#07111B").cgColor] as CFArray,
        locations: [0, 1]
    )!
    ctx.drawLinearGradient(
        gradient,
        start: CGPoint(x: 0, y: H),
        end: CGPoint(x: W, y: 0),
        options: []
    )

    // Soft decorative rings.
    ctx.setStrokeColor(color("#7DE8D1", alpha: 0.12).cgColor)
    ctx.setLineWidth(3)
    ctx.strokeEllipse(in: CGRect(x: 700, y: H - 470, width: 470, height: 470))
    ctx.strokeEllipse(in: CGRect(x: -180, y: H - 330, width: 380, height: 380))

    // Brand tile.
    let tileSize: CGFloat = 208
    let tileX: CGFloat = 72
    let tileTop: CGFloat = 146
    rounded(
        ctx,
        x: tileX,
        top: tileTop,
        w: tileSize,
        h: tileSize,
        radius: 54,
        fill: color("#0A2C24"),
        stroke: color("#2A6355"),
        lineWidth: 2,
        canvasH: H
    )

    let bars: [CGFloat] = [0.38, 0.66, 1, 0.66, 0.38]
    let barW = tileSize * 0.075
    let gap = tileSize * 0.065
    let barsTotal = barW * 5 + gap * 4
    let barsStart = tileX + (tileSize - barsTotal) / 2
    for (index, factor) in bars.enumerated() {
        let h = tileSize * 0.54 * factor
        rounded(
            ctx,
            x: barsStart + CGFloat(index) * (barW + gap),
            top: tileTop + (tileSize - h) / 2,
            w: barW,
            h: h,
            radius: barW / 2,
            fill: color("#7DE8D1"),
            canvasH: H
        )
    }

    // Copy block.
    let textX: CGFloat = 330
    drawText(
        "Duskfern",
        x: textX,
        top: 82,
        w: 640,
        h: 112,
        font: .systemFont(ofSize: 88, weight: .bold),
        color: color("#F1F7F5"),
        canvasH: H
    )
    drawText(
        "Calm sounds for sleep, focus,\nand everything between.",
        x: textX,
        top: 198,
        w: 640,
        h: 100,
        font: .systemFont(ofSize: 31, weight: .medium),
        color: color("#C4DDD2"),
        lineSpacing: 6,
        canvasH: H
    )

    let pills = ["9 ambient loops", "Offline", "No ads or tracking"]
    var pillX = textX
    for pill in pills {
        let font = NSFont.systemFont(ofSize: 19, weight: .semibold)
        let textWidth = (pill as NSString).size(withAttributes: [.font: font]).width
        let pillW = textWidth + 34
        rounded(
            ctx,
            x: pillX,
            top: 336,
            w: pillW,
            h: 42,
            radius: 21,
            fill: color("#123C3B"),
            stroke: color("#2A6355"),
            lineWidth: 1.5,
            canvasH: H
        )
        drawText(
            pill,
            x: pillX + 17,
            top: 345,
            w: pillW - 34,
            h: 28,
            font: font,
            color: color("#7DE8D1"),
            canvasH: H
        )
        pillX += pillW + 12
    }

    // Bottom accent line with equalizer bars.
    rounded(ctx, x: 72, top: 424, w: 880, h: 2, radius: 1, fill: color("#2A6355"), canvasH: H)
    drawText(
        "One-time purchase · No account required",
        x: 72,
        top: 442,
        w: 600,
        h: 30,
        font: .systemFont(ofSize: 19, weight: .regular),
        color: color("#8FAFA5"),
        canvasH: H
    )

    try saveJPEG(rep, to: "play-feature-graphic-1024x500.jpg")
}

print("Generated Google Play graphics in store/graphics.")
