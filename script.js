class ColorConverter {
    constructor() {
        this.initElements();
        this.bindEvents();
        this.updateAllFromRGB(255, 0, 0); 
    }

    initElements() {
        
        this.colorPreview = document.getElementById('color-preview');
        this.simpleColorPicker = document.getElementById('simple-color-picker');
        this.hexInput = document.getElementById('hex-input');

       
        this.rSlider = document.getElementById('r-slider');
        this.rInput = document.getElementById('r-input');
        this.gSlider = document.getElementById('g-slider');
        this.gInput = document.getElementById('g-input');
        this.bSlider = document.getElementById('b-slider');
        this.bInput = document.getElementById('b-input');

        
        this.xSlider = document.getElementById('x-slider');
        this.xInput = document.getElementById('x-input');
        this.ySlider = document.getElementById('y-slider');
        this.yInput = document.getElementById('y-input');
        this.zSlider = document.getElementById('z-slider');
        this.zInput = document.getElementById('z-input');

        
        this.hSlider = document.getElementById('h-slider');
        this.hInput = document.getElementById('h-input');
        this.lSlider = document.getElementById('l-slider');
        this.lInput = document.getElementById('l-input');
        this.sSlider = document.getElementById('s-slider');
        this.sInput = document.getElementById('s-input');
    }

    bindEvents() {
        
        this.simpleColorPicker.addEventListener('input', (e) => this.onColorPickerChange(e.target.value));
        this.hexInput.addEventListener('input', (e) => this.onHexChange(e.target.value));

        
        this.rSlider.addEventListener('input', (e) => {
            this.rInput.value = e.target.value;
            this.onRGBChange();
        });
        this.rInput.addEventListener('input', (e) => {
            this.rSlider.value = e.target.value;
            this.onRGBChange();
        });
        this.gSlider.addEventListener('input', (e) => {
            this.gInput.value = e.target.value;
            this.onRGBChange();
        });
        this.gInput.addEventListener('input', (e) => {
            this.gSlider.value = e.target.value;
            this.onRGBChange();
        });
        this.bSlider.addEventListener('input', (e) => {
            this.bInput.value = e.target.value;
            this.onRGBChange();
        });
        this.bInput.addEventListener('input', (e) => {
            this.bSlider.value = e.target.value;
            this.onRGBChange();
        });

        // События для XYZ - синхронизируем ползунки и поля ввода
        this.xSlider.addEventListener('input', (e) => {
            this.xInput.value = parseFloat(e.target.value).toFixed(2);
            this.onXYZChange();
        });
        this.xInput.addEventListener('input', (e) => {
            this.xSlider.value = e.target.value;
            this.onXYZChange();
        });
        this.ySlider.addEventListener('input', (e) => {
            this.yInput.value = parseFloat(e.target.value).toFixed(2);
            this.onXYZChange();
        });
        this.yInput.addEventListener('input', (e) => {
            this.ySlider.value = e.target.value;
            this.onXYZChange();
        });
        this.zSlider.addEventListener('input', (e) => {
            this.zInput.value = parseFloat(e.target.value).toFixed(2);
            this.onXYZChange();
        });
        this.zInput.addEventListener('input', (e) => {
            this.zSlider.value = e.target.value;
            this.onXYZChange();
        });

        // События для HLS - синхронизируем ползунки и поля ввода
        this.hSlider.addEventListener('input', (e) => {
            this.hInput.value = e.target.value;
            this.onHLSChange();
        });
        this.hInput.addEventListener('input', (e) => {
            this.hSlider.value = e.target.value;
            this.onHLSChange();
        });
        this.lSlider.addEventListener('input', (e) => {
            this.lInput.value = e.target.value;
            this.onHLSChange();
        });
        this.lInput.addEventListener('input', (e) => {
            this.lSlider.value = e.target.value;
            this.onHLSChange();
        });
        this.sSlider.addEventListener('input', (e) => {
            this.sInput.value = e.target.value;
            this.onHLSChange();
        });
        this.sInput.addEventListener('input', (e) => {
            this.sSlider.value = e.target.value;
            this.onHLSChange();
        });
    }

    // Обработчики событий
    onColorPickerChange(hex) {
        const rgb = this.hexToRgb(hex);
        if (rgb) {
            this.updateAllFromRGB(rgb.r, rgb.g, rgb.b);
        }
    }

    onHexChange(hex) {
        if (hex.length === 7 && hex.startsWith('#')) {
            const rgb = this.hexToRgb(hex);
            if (rgb) {
                this.updateAllFromRGB(rgb.r, rgb.g, rgb.b);
            }
        }
    }

    onRGBChange() {
        const r = Math.max(0, Math.min(255, parseInt(this.rInput.value) || 0));
        const g = Math.max(0, Math.min(255, parseInt(this.gInput.value) || 0));
        const b = Math.max(0, Math.min(255, parseInt(this.bInput.value) || 0));
        
        this.updateAllFromRGB(r, g, b);
    }

    onXYZChange() {
        const x = Math.max(0, Math.min(100, parseFloat(this.xInput.value) || 0));
        const y = Math.max(0, Math.min(100, parseFloat(this.yInput.value) || 0));
        const z = Math.max(0, Math.min(100, parseFloat(this.zInput.value) || 0));
        
        const rgb = this.xyzToRgb(x, y, z);
        this.updateAllFromRGB(rgb.r, rgb.g, rgb.b);
    }

    onHLSChange() {
        const h = Math.max(0, Math.min(360, parseInt(this.hInput.value) || 0));
        const l = Math.max(0, Math.min(100, parseInt(this.lInput.value) || 0));
        const s = Math.max(0, Math.min(100, parseInt(this.sInput.value) || 0));
        
        const rgb = this.hlsToRgb(h, l / 100, s / 100);
        this.updateAllFromRGB(rgb.r, rgb.g, rgb.b);
    }


    updateAllFromRGB(r, g, b) {

        r = Math.max(0, Math.min(255, Math.round(r)));
        g = Math.max(0, Math.min(255, Math.round(g)));
        b = Math.max(0, Math.min(255, Math.round(b)));

       
        this.updateRGBInputs(r, g, b);
        
        
        const xyz = this.rgbToXyz(r, g, b);
        this.updateXYZInputs(xyz.x, xyz.y, xyz.z);
        
        
        const hls = this.rgbToHls(r, g, b);
        this.updateHLSInputs(hls.h, hls.l, hls.s);
        
        
        const hex = this.rgbToHex(r, g, b);
        this.updateHexAndPicker(hex);
        
        
        this.updateColorPreview(r, g, b);
    }

    
    updateRGBInputs(r, g, b) {
        this.rSlider.value = r;
        this.rInput.value = r;
        this.gSlider.value = g;
        this.gInput.value = g;
        this.bSlider.value = b;
        this.bInput.value = b;
    }

    updateXYZInputs(x, y, z) {
        this.xSlider.value = x.toFixed(1);
        this.xInput.value = x.toFixed(2);
        this.ySlider.value = y.toFixed(1);
        this.yInput.value = y.toFixed(2);
        this.zSlider.value = z.toFixed(1);
        this.zInput.value = z.toFixed(2);
    }

    updateHLSInputs(h, l, s) {
        this.hSlider.value = Math.round(h);
        this.hInput.value = Math.round(h);
        this.lSlider.value = Math.round(l * 100);
        this.lInput.value = Math.round(l * 100);
        this.sSlider.value = Math.round(s * 100);
        this.sInput.value = Math.round(s * 100);
    }

    updateHexAndPicker(hex) {
        this.hexInput.value = hex;
        this.simpleColorPicker.value = hex;
    }

    updateColorPreview(r, g, b) {
        this.colorPreview.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }


    
    // RGB to XYZ
    rgbToXyz(r, g, b) {
        // Нормализация и гамма-коррекция
        let rn = r / 255;
        let gn = g / 255;
        let bn = b / 255;

        // Применяем функцию F(x)
        rn = rn > 0.04045 ? Math.pow((rn + 0.055) / 1.055, 2.4) : rn / 12.92;
        gn = gn > 0.04045 ? Math.pow((gn + 0.055) / 1.055, 2.4) : gn / 12.92;
        bn = bn > 0.04045 ? Math.pow((bn + 0.055) / 1.055, 2.4) : bn / 12.92;

        rn *= 100;
        gn *= 100;
        bn *= 100;

        // Матрица преобразования RGB -> XYZ (D65)
        const x = rn * 0.412453 + gn * 0.357580 + bn * 0.180423;
        const y = rn * 0.212671 + gn * 0.715160 + bn * 0.072169;
        const z = rn * 0.019334 + gn * 0.119193 + bn * 0.950227;

        return { x, y, z };
    }

    // XYZ to RGB
    xyzToRgb(x, y, z) {

        let rn = x * 3.2406 + y * (-1.5372) + z * (-0.4986);
        let gn = x * (-0.9689) + y * 1.8758 + z * 0.0415;
        let bn = x * 0.0557 + y * (-0.2040) + z * 1.0570;

        rn /= 100;
        gn /= 100;
        bn /= 100;


        rn = rn > 0.0031308 ? 1.055 * Math.pow(rn, 1 / 2.4) - 0.055 : 12.92 * rn;
        gn = gn > 0.0031308 ? 1.055 * Math.pow(gn, 1 / 2.4) - 0.055 : 12.92 * gn;
        bn = bn > 0.0031308 ? 1.055 * Math.pow(bn, 1 / 2.4) - 0.055 : 12.92 * bn;

        const r = Math.max(0, Math.min(255, Math.round(rn * 255)));
        const g = Math.max(0, Math.min(255, Math.round(gn * 255)));
        const b = Math.max(0, Math.min(255, Math.round(bn * 255)));

        return { r, g, b };
    }

    // RGB to HLS
    rgbToHls(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; 
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }

        return { h: h * 360, l, s };
    }

    // HLS to RGB
    hlsToRgb(h, l, s) {
        h /= 360;
        
        const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1/6) return p + (q - p) * 6 * t;
            if (t < 1/2) return q;
            if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
            return p;
        };

        let r, g, b;

        if (s === 0) {
            r = g = b = l; 
        } else {
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }

        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }


    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new ColorConverter();
});