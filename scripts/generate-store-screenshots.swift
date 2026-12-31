import AppKit
import CoreGraphics
import Foundation

// Generates localized App Store and Google Play marketing screenshots from
// store/metadata/<locale>.json.
// Usage: swift scripts/generate-store-screenshots.swift

struct Shot: Decodable {
    let id: String
    let eyebrow: String
    let title: String
    let body: String
    let cardTitle: String?
    let cardSubtitle: String?
    let items: [String]?
}

struct StoreMeta: Decodable {
    let locale: String
    let appName: String
    let screenshots: [Shot]
}

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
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

func save(_ rep: NSBitmapImageRep, to relativePath: String) throws {
    let url = root.appendingPathComponent(relativePath)
    try fm.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
    let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.88])!
    try data.write(to: url)
}

func rounded(_ ctx: CGContext, x: CGFloat, top: CGFloat, w: CGFloat, h: CGFloat, r: CGFloat, fill: NSColor, stroke: NSColor? = nil, lineWidth: CGFloat = 2, canvasH: CGFloat) {
    let rect = CGRect(x: x, y: canvasH - top - h, width: w, height: h)
    let path = CGPath(roundedRect: rect, cornerWidth: r, cornerHeight: r, transform: nil)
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

func drawText(_ value: String, x: CGFloat, top: CGFloat, w: CGFloat, h: CGFloat, font: NSFont, color: NSColor, align: NSTextAlignment = .left, rtl: Bool = false, lineSpacing: CGFloat = 0, canvasH: CGFloat) {
    let style = NSMutableParagraphStyle()
    style.alignment = align
    style.lineSpacing = lineSpacing
    style.lineBreakMode = .byWordWrapping
    if rtl { style.baseWritingDirection = .rightToLeft }
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: color,
        .paragraphStyle: style,
    ]
    let attributed = NSAttributedString(string: value, attributes: attrs)
    let rect = CGRect(x: x, y: canvasH - top - h, width: w, height: h)
    attributed.draw(with: rect, options: [.usesLineFragmentOrigin, .usesFontLeading])
}

func drawBrand(_ ctx: CGContext, top: CGFloat, canvasH: CGFloat, S: CGFloat, lightText: Bool, rtl: Bool, W: CGFloat) {
    let size = 96 * S
    let markX: CGFloat = rtl ? W - 90 * S - size : 90 * S
    let markTop = top * S
    rounded(ctx, x: markX, top: markTop, w: size, h: size, r: size * 0.3, fill: color("#0F3D33"), canvasH: canvasH)
    let bars: [CGFloat] = [0.38, 0.66, 1, 0.66, 0.38]
    let barW = size * 0.075
    let gap = size * 0.06
    let startX = markX + (size - (barW * 5 + gap * 4)) / 2
    for (i, factor) in bars.enumerated() {
        let h = size * 0.48 * factor
        rounded(ctx, x: startX + CGFloat(i) * (barW + gap), top: markTop + (size - h) / 2, w: barW, h: h, r: barW / 2, fill: color("#7DE8D1"), canvasH: canvasH)
    }
    let textX = rtl ? markX - 480 * S : markX + size + 24 * S
    drawText("Duskfern", x: textX, top: markTop + 10 * S, w: 440 * S, h: 86 * S, font: .systemFont(ofSize: 50 * S, weight: .bold), color: lightText ? color("#F1F7F5") : color("#17211C"), align: rtl ? .right : .left, rtl: rtl, canvasH: canvasH)
}

func drawCheck(_ ctx: CGContext, x: CGFloat, top: CGFloat, size: CGFloat, bg: NSColor, fg: NSColor, canvasH: CGFloat) {
    let rect = CGRect(x: x, y: canvasH - top - size, width: size, height: size)
    ctx.setFillColor(bg.cgColor)
    ctx.fillEllipse(in: rect)
    ctx.setStrokeColor(fg.cgColor)
    ctx.setLineWidth(size * 0.12)
    ctx.setLineCap(.round)
    ctx.setLineJoin(.round)
    ctx.move(to: CGPoint(x: rect.minX + size * 0.27, y: rect.minY + size * 0.52))
    ctx.addLine(to: CGPoint(x: rect.minX + size * 0.43, y: rect.minY + size * 0.36))
    ctx.addLine(to: CGPoint(x: rect.minX + size * 0.75, y: rect.minY + size * 0.66))
    ctx.strokePath()
}

func drawPlay(_ ctx: CGContext, centerX: CGFloat, centerTop: CGFloat, radius: CGFloat, bg: NSColor, fg: NSColor, canvasH: CGFloat) {
    let cy = canvasH - centerTop
    ctx.setFillColor(bg.cgColor)
    ctx.fillEllipse(in: CGRect(x: centerX - radius, y: cy - radius, width: radius * 2, height: radius * 2))
    let path = CGMutablePath()
    path.move(to: CGPoint(x: centerX - radius * 0.22, y: cy + radius * 0.34))
    path.addLine(to: CGPoint(x: centerX + radius * 0.4, y: cy))
    path.addLine(to: CGPoint(x: centerX - radius * 0.22, y: cy - radius * 0.34))
    path.closeSubpath()
    ctx.addPath(path)
    ctx.setFillColor(fg.cgColor)
    ctx.fillPath()
}

func render(meta: StoreMeta, shot: Shot, width: Int, height: Int, path: String) throws {
    let (rep, ctx) = makeCanvas(width: width, height: height)
    let W = CGFloat(width)
    let H = CGFloat(height)
    let S = W / 1320.0
    let logicalH = H / S
    let rtl = meta.locale == "ar"
    let align: NSTextAlignment = rtl ? .right : .left
    let contentX = 90 * S
    let contentW = W - 180 * S

    let isPlayer = shot.id == "player"
    let isPrivacy = shot.id == "privacy"
    let bgTop: NSColor
    let bgBottom: NSColor
    let primaryText: NSColor
    let mutedText: NSColor
    let accent: NSColor
    let cardBg: NSColor
    let cardBorder: NSColor
    let cardText: NSColor
    let cardMuted: NSColor

    if isPlayer {
        bgTop = color("#07111B"); bgBottom = color("#0E1B28")
        primaryText = color("#F1F7F5"); mutedText = color("#A9BFCC"); accent = color("#7DE8D1")
        cardBg = color("#0E1B28"); cardBorder = color("#22364A"); cardText = color("#F1F7F5"); cardMuted = color("#A9BFCC")
    } else if isPrivacy {
        bgTop = color("#0F3D33"); bgBottom = color("#071E1A")
        primaryText = color("#F1F7F5"); mutedText = color("#C4DDD2"); accent = color("#F0B476")
        cardBg = color("#0A2C24"); cardBorder = color("#1F5145"); cardText = color("#F1F7F5"); cardMuted = color("#C4DDD2")
    } else {
        bgTop = color("#F4F6F3"); bgBottom = color("#E7F0EB")
        primaryText = color("#17211C"); mutedText = color("#4F5E56"); accent = color("#0F766E")
        cardBg = color("#FFFFFF"); cardBorder = color("#DDE6E0"); cardText = color("#17211C"); cardMuted = color("#4F5E56")
    }

    let gradient = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: [bgTop.cgColor, bgBottom.cgColor] as CFArray, locations: [0, 1])!
    ctx.drawLinearGradient(gradient, start: CGPoint(x: 0, y: H), end: CGPoint(x: W, y: 0), options: [])
    // Decorative glow rings.
    ctx.setStrokeColor((isPlayer || isPrivacy ? color("#7DE8D1", alpha: 0.10) : color("#0F766E", alpha: 0.07)).cgColor)
    ctx.setLineWidth(4 * S)
    ctx.strokeEllipse(in: CGRect(x: W * 0.62, y: H - 620 * S, width: 620 * S, height: 620 * S))
    ctx.strokeEllipse(in: CGRect(x: -220 * S, y: H - 420 * S, width: 460 * S, height: 460 * S))

    drawBrand(ctx, top: 84, canvasH: H, S: S, lightText: isPlayer || isPrivacy, rtl: rtl, W: W)

    let eyebrowTop = logicalH * 0.105
    let titleTop = logicalH * 0.14
    let bodyTop = logicalH * 0.275
    drawText(shot.eyebrow, x: contentX, top: eyebrowTop * S, w: contentW, h: 60 * S, font: .systemFont(ofSize: 32 * S, weight: .heavy), color: accent, align: align, rtl: rtl, canvasH: H)
    let titleSize: CGFloat = logicalH < 2100 ? 72 : 86
    drawText(shot.title, x: contentX, top: titleTop * S, w: contentW, h: (logicalH * 0.13) * S, font: .systemFont(ofSize: titleSize * S, weight: .heavy), color: primaryText, align: align, rtl: rtl, lineSpacing: 6 * S, canvasH: H)
    drawText(shot.body, x: contentX, top: bodyTop * S, w: contentW * 0.94, h: (logicalH * 0.12) * S, font: .systemFont(ofSize: 42 * S, weight: .regular), color: mutedText, align: align, rtl: rtl, lineSpacing: 10 * S, canvasH: H)

    let cardTopLogical = logicalH * 0.42
    let cardBottomMargin = logicalH * 0.07
    let cardW = W - 140 * S
    let cardH = (logicalH - cardTopLogical - cardBottomMargin) * S
    let cardX = 70 * S
    let cardTop = cardTopLogical * S
    rounded(ctx, x: cardX, top: cardTop, w: cardW, h: cardH, r: 56 * S, fill: cardBg, stroke: cardBorder, lineWidth: 2 * S, canvasH: H)

    let innerX = cardX + 60 * S
    let innerW = cardW - 120 * S
    let cardScale = min(1.0, (cardH / S) / 1500.0)
    let cs = S * max(0.55, cardScale)

    if isPlayer {
        let titleTopInCard = cardTop + 66 * cs
        drawText(shot.cardTitle ?? "", x: innerX, top: titleTopInCard, w: innerW, h: 80 * cs, font: .systemFont(ofSize: 50 * cs, weight: .bold), color: cardText, align: .center, rtl: rtl, canvasH: H)
        drawText(shot.cardSubtitle ?? "", x: innerX, top: titleTopInCard + 88 * cs, w: innerW, h: 64 * cs, font: .systemFont(ofSize: 30 * cs, weight: .medium), color: accent, align: .center, rtl: rtl, canvasH: H)
        let centerY = cardTop + cardH * 0.43
        let radius = min(innerW * 0.17, 150 * cs)
        ctx.setFillColor(color("#123C3B").cgColor)
        ctx.fillEllipse(in: CGRect(x: W / 2 - radius * 1.55, y: H - centerY - radius * 1.55, width: radius * 3.1, height: radius * 3.1))
        drawPlay(ctx, centerX: W / 2, centerTop: centerY, radius: radius, bg: accent, fg: isPrivacy ? color("#3B2408") : color("#062019"), canvasH: H)
        let items = shot.items ?? []
        let rowH = 96 * cs
        let startTop = cardTop + cardH * 0.67
        for (index, item) in items.enumerated() {
            let top = startTop + CGFloat(index) * (rowH + 16 * cs)
            let width = innerW - 40 * cs
            rounded(ctx, x: innerX + 20 * cs, top: top, w: width, h: rowH, r: rowH / 2, fill: color("#152536"), canvasH: H)
            drawText(item, x: innerX + 20 * cs, top: top + (rowH - 42 * cs) / 2, w: width, h: rowH, font: .systemFont(ofSize: 30 * cs, weight: .medium), color: cardText, align: .center, rtl: rtl, canvasH: H)
        }
    } else {
        let headerTop = cardTop + 60 * cs
        drawText(shot.cardTitle ?? "", x: innerX, top: headerTop, w: innerW, h: 78 * cs, font: .systemFont(ofSize: 48 * cs, weight: .bold), color: cardText, align: align, rtl: rtl, canvasH: H)
        drawText(shot.cardSubtitle ?? "", x: innerX, top: headerTop + 78 * cs, w: innerW, h: 56 * cs, font: .systemFont(ofSize: 30 * cs, weight: .regular), color: cardMuted, align: align, rtl: rtl, canvasH: H)
        let items = shot.items ?? []
        let available = cardH - 240 * cs
        let rowGap = 22 * cs
        let rowH = min(150 * cs, (available - rowGap * CGFloat(max(0, items.count - 1))) / CGFloat(max(1, items.count)))
        let rowStart = headerTop + 156 * cs
        let accents = [color("#38BDF8"), color("#2DD4BF"), color("#7DE8D1"), color("#F0B476")]
        for (index, item) in items.enumerated() {
            let top = rowStart + CGFloat(index) * (rowH + rowGap)
            let rowX = innerX
            let rowW = innerW
            rounded(ctx, x: rowX, top: top, w: rowW, h: rowH, r: 32 * cs, fill: isPrivacy ? color("#0F3A30") : color("#F8FBF9"), stroke: isPrivacy ? color("#2A6355") : color("#E3EAE6"), lineWidth: 2 * cs, canvasH: H)
            let iconSize = min(84 * cs, rowH * 0.62)
            let iconX = rtl ? rowX + rowW - 32 * cs - iconSize : rowX + 32 * cs
            let iconY = top + (rowH - iconSize) / 2
            let tile = accents[index % accents.count]
            if isPrivacy {
                drawCheck(ctx, x: iconX, top: iconY, size: iconSize, bg: tile.withAlphaComponent(0.25), fg: tile, canvasH: H)
            } else {
                rounded(ctx, x: iconX, top: iconY, w: iconSize, h: iconSize, r: iconSize * 0.3, fill: tile.withAlphaComponent(0.2), canvasH: H)
                let miniBars: [CGFloat] = [0.4, 0.8, 0.55]
                for (i, f) in miniBars.enumerated() {
                    let bw = iconSize * 0.1
                    let bh = iconSize * 0.5 * f
                    rounded(ctx, x: iconX + iconSize * (0.3 + CGFloat(i) * 0.2) - bw / 2, top: iconY + (iconSize - bh) / 2, w: bw, h: bh, r: bw / 2, fill: tile, canvasH: H)
                }
            }
            let labelX = rtl ? rowX + 32 * cs : iconX + iconSize + 28 * cs
            let labelW = rowW - iconSize - 92 * cs
            drawText(item, x: labelX, top: top + (rowH - 46 * cs) / 2, w: labelW, h: rowH, font: .systemFont(ofSize: 38 * cs, weight: .semibold), color: cardText, align: align, rtl: rtl, canvasH: H)
            if !isPrivacy && index == 0 {
                // Filled heart hint on the first favorite-able row.
                let heartText = "♥"
                let heartX = rtl ? rowX + 26 * cs : rowX + rowW - 70 * cs
                drawText(heartText, x: heartX, top: top + (rowH - 48 * cs) / 2, w: 46 * cs, h: rowH, font: .systemFont(ofSize: 34 * cs, weight: .bold), color: accent, align: .center, canvasH: H)
            }
        }
    }
    try save(rep, to: path)
}

let metaDir = root.appendingPathComponent("store/metadata")
let files = try fm.contentsOfDirectory(at: metaDir, includingPropertiesForKeys: nil)
    .filter { $0.pathExtension == "json" }
    .sorted { $0.lastPathComponent < $1.lastPathComponent }

let iosSizes: [(String, Int, Int)] = [
    ("iphone-6.9", 1320, 2868),
    ("iphone-dynamic-island", 1206, 2622),
    ("ipad-13", 2064, 2752),
]

for file in files {
    let meta = try JSONDecoder().decode(StoreMeta.self, from: Data(contentsOf: file))
    for (name, width, height) in iosSizes {
        for shot in meta.screenshots {
            try render(meta: meta, shot: shot, width: width, height: height, path: "store/screenshots/ios/\(name)/\(meta.locale)/\(shot.id).jpg")
        }
    }
    for shot in meta.screenshots {
        try render(meta: meta, shot: shot, width: 1080, height: 1920, path: "store/screenshots/android/\(meta.locale)/\(shot.id).jpg")
    }
}
print("Generated Duskfern store screenshots for \(files.count) locales.")
