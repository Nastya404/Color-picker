import React, { useState } from "react";
import styles from "./ColorConverter.module.scss";

//  Утилиты конвертации 

function rgbToXyz(r, g, b) {
  let rn = r / 255, gn = g / 255, bn = b / 255;
  rn = rn > 0.04045 ? Math.pow((rn + 0.055) / 1.055, 2.4) : rn / 12.92;
  gn = gn > 0.04045 ? Math.pow((gn + 0.055) / 1.055, 2.4) : gn / 12.92;
  bn = bn > 0.04045 ? Math.pow((bn + 0.055) / 1.055, 2.4) : bn / 12.92;
  rn *= 100; gn *= 100; bn *= 100;
  return {
    x: rn * 0.412453 + gn * 0.357580 + bn * 0.180423,
    y: rn * 0.212671 + gn * 0.715160 + bn * 0.072169,
    z: rn * 0.019334 + gn * 0.119193 + bn * 0.950227,
  };
}

function xyzToRgb(x, y, z) {
  let rn = x * 3.2406 + y * -1.5372 + z * -0.4986;
  let gn = x * -0.9689 + y * 1.8758 + z * 0.0415;
  let bn = x * 0.0557 + y * -0.2040 + z * 1.0570;
  rn /= 100; gn /= 100; bn /= 100;
  rn = rn > 0.0031308 ? 1.055 * Math.pow(rn, 1 / 2.4) - 0.055 : 12.92 * rn;
  gn = gn > 0.0031308 ? 1.055 * Math.pow(gn, 1 / 2.4) - 0.055 : 12.92 * gn;
  bn = bn > 0.0031308 ? 1.055 * Math.pow(bn, 1 / 2.4) - 0.055 : 12.92 * bn;
  return {
    r: Math.max(0, Math.min(255, Math.round(rn * 255))),
    g: Math.max(0, Math.min(255, Math.round(gn * 255))),
    b: Math.max(0, Math.min(255, Math.round(bn * 255))),
  };
}

function rgbToHls(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  let h, s, l = (mx + mn) / 2;
  if (mx === mn) {
    h = s = 0;
  } else {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    switch (mx) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: h * 360, l, s };
}

function hlsToRgb(h, l, s) {
  h /= 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function hexToRgb(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) }
    : null;
}

function clamp(v, mn, mx) {
  return Math.max(mn, Math.min(mx, v));
}


function SliderRow({ label, value, min, max, step = 1, decimals = 0, onChange }) {
  const fmt = (v) =>
    decimals > 0 ? parseFloat(v).toFixed(decimals) : String(Math.round(v));

  return (
    <div className={styles.inputGroup}>
      <label className={styles.label}>{label}</label>
      <input
        type="range"
        className={styles.slider}
        min={min}
        max={max}
        step={step}
        value={parseFloat(value) || 0}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
      <input
        type="number"
        className={styles.number}
        min={min}
        max={max}
        step={step}
        value={fmt(value)}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      />
    </div>
  );
}

function ModelPanel({ title, children }) {
  return (
    <div className={styles.modelPanel}>
      <h3 className={styles.panelTitle}>{title}</h3>
      {children}
    </div>
  );
}

export default function ColorConverter() {
  const [rgb, setRgb] = useState({ r: 255, g: 0, b: 0 });

  const fromRgb = (r, g, b) =>
    setRgb({
      r: clamp(Math.round(r), 0, 255),
      g: clamp(Math.round(g), 0, 255),
      b: clamp(Math.round(b), 0, 255),
    });

  const xyz = rgbToXyz(rgb.r, rgb.g, rgb.b);
  const hls = rgbToHls(rgb.r, rgb.g, rgb.b);
  const hex = rgbToHex(rgb.r, rgb.g, rgb.b);

  const handleHexInput = (val) => {
    if (val.length === 7 && val.startsWith("#")) {
      const c = hexToRgb(val);
      if (c) fromRgb(c.r, c.g, c.b);
    }
  };

  return (
    <div className={styles.app}>
      {/* Шапка */}
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>Конвертер цветовых моделей</h1>
        <p className={styles.headerSubtitle}>
          Изменяйте значения — и наблюдайте за преобразованием цвета в реальном времени
        </p>
      </header>

      <main className={styles.main}>
        {/* Превью цвета */}
        <div
          className={styles.colorPreview}
          style={{ backgroundColor: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` }}
        />

        {/* Пикеры */}
        <section className={styles.colorPickers}>
          <div className={styles.controlGroup}>
            <label>Визуальный выбор:</label>
            <input
              type="color"
              className={styles.colorInput}
              value={hex}
              onChange={(e) => {
                const c = hexToRgb(e.target.value);
                if (c) fromRgb(c.r, c.g, c.b);
              }}
            />
          </div>
          <div className={styles.controlGroup}>
            <label>HEX-код:</label>
            <input
              type="text"
              className={styles.hexInput}
              value={hex}
              maxLength={7}
              onChange={(e) => handleHexInput(e.target.value)}
            />
          </div>
        </section>

        {/* Панели моделей */}
        <section className={styles.colorModels}>
          <ModelPanel title="RGB">
            <SliderRow label="R" value={rgb.r} min={0} max={255}
              onChange={(v) => fromRgb(v, rgb.g, rgb.b)} />
            <SliderRow label="G" value={rgb.g} min={0} max={255}
              onChange={(v) => fromRgb(rgb.r, v, rgb.b)} />
            <SliderRow label="B" value={rgb.b} min={0} max={255}
              onChange={(v) => fromRgb(rgb.r, rgb.g, v)} />
          </ModelPanel>

          <ModelPanel title="XYZ">
            <SliderRow label="X" value={xyz.x} min={0} max={100} step={0.1} decimals={2}
              onChange={(v) => { const c = xyzToRgb(v, xyz.y, xyz.z); fromRgb(c.r, c.g, c.b); }} />
            <SliderRow label="Y" value={xyz.y} min={0} max={100} step={0.1} decimals={2}
              onChange={(v) => { const c = xyzToRgb(xyz.x, v, xyz.z); fromRgb(c.r, c.g, c.b); }} />
            <SliderRow label="Z" value={xyz.z} min={0} max={100} step={0.1} decimals={2}
              onChange={(v) => { const c = xyzToRgb(xyz.x, xyz.y, v); fromRgb(c.r, c.g, c.b); }} />
          </ModelPanel>

          <ModelPanel title="HLS">
            <SliderRow label="H" value={hls.h} min={0} max={360}
              onChange={(v) => { const c = hlsToRgb(v, hls.l, hls.s); fromRgb(c.r, c.g, c.b); }} />
            <SliderRow label="L" value={Math.round(hls.l * 100)} min={0} max={100}
              onChange={(v) => { const c = hlsToRgb(hls.h, v / 100, hls.s); fromRgb(c.r, c.g, c.b); }} />
            <SliderRow label="S" value={Math.round(hls.s * 100)} min={0} max={100}
              onChange={(v) => { const c = hlsToRgb(hls.h, hls.l, v / 100); fromRgb(c.r, c.g, c.b); }} />
          </ModelPanel>
        </section>
      </main>

      {/* Футер */}
      <footer className={styles.footer}>
        <section className={styles.documentation}>
          <h2>Как пользоваться приложением?</h2>
          <p>Изменяйте значения любым удобным способом:</p>
          <ul>
            <li>Используйте визуальный пикер или введите HEX-код для быстрого выбора.</li>
            <li>
              Меняйте значения с помощью ползунков или точного ввода чисел в любой
              из трёх моделей (RGB, XYZ, HLS).
            </li>
            <li>При изменении одного значения все остальные автоматически пересчитываются.</li>
          </ul>
        </section>
      </footer>
    </div>
  );
}