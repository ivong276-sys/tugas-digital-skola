// Visual regression: membandingkan screenshot current dengan baseline (pixelmatch + pngjs)
const fs = require("fs");
const path = require("path");
const pixelmatch = require("pixelmatch");
const { PNG } = require("pngjs");

class VisualRegressionHelper {
  constructor(options = {}) {
    this.screenshotDir = path.join(__dirname, "..", "screenshots");
    this.baselineDir = path.join(this.screenshotDir, "baseline");
    this.currentDir = path.join(this.screenshotDir, "current");
    this.diffDir = path.join(this.screenshotDir, "diff");
    // threshold: kepekaan per pixel (0 - 1) untuk pixelmatch
    this.threshold = options.threshold ?? 0.1;
    // maxDiffPercentage: toleransi persentase pixel berbeda agar dianggap sama
    this.maxDiffPercentage = options.maxDiffPercentage ?? 0.5;
    [this.baselineDir, this.currentDir, this.diffDir].forEach((dir) => fs.mkdirSync(dir, { recursive: true }));
  }

  async compareImages(imageName) {
    const baselinePath = path.join(this.baselineDir, imageName);
    const currentPath = path.join(this.currentDir, imageName);
    const diffPath = path.join(this.diffDir, imageName);

    // Belum ada baseline (atau diminta update): current dijadikan baseline baru
    if (!fs.existsSync(baselinePath) || process.env.UPDATE_BASELINE === "true") {
      fs.copyFileSync(currentPath, baselinePath);
      return { hasBaseline: false, match: true, diffPixels: 0, matchPercentage: 100 };
    }

    const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
    const current = PNG.sync.read(fs.readFileSync(currentPath));

    // Ukuran gambar berbeda berarti tampilan pasti berubah
    if (baseline.width !== current.width || baseline.height !== current.height) {
      return {
        hasBaseline: true,
        match: false,
        diffPixels: null,
        matchPercentage: 0,
        message: `Ukuran berbeda: baseline ${baseline.width}x${baseline.height}, current ${current.width}x${current.height}`,
      };
    }

    const { width, height } = baseline;
    const diff = new PNG({ width, height });
    const diffPixels = pixelmatch(baseline.data, current.data, diff.data, width, height, {
      threshold: this.threshold,
    });
    fs.writeFileSync(diffPath, PNG.sync.write(diff));

    const diffPercentage = (diffPixels / (width * height)) * 100;
    const matchPercentage = Number((100 - diffPercentage).toFixed(2));
    const match = diffPercentage <= this.maxDiffPercentage;

    return { hasBaseline: true, match, diffPixels, matchPercentage };
  }
}

module.exports = VisualRegressionHelper;
