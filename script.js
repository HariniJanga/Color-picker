document.addEventListener('DOMContentLoaded', () => {
    const colorPicker = document.getElementById('colorPicker');
    const selectedColor = document.getElementById('selectedColor');
    const hexValue = document.getElementById('hexValue');
    const rgbValue = document.getElementById('rgbValue');
    const hslValue = document.getElementById('hslValue');
    const generatePaletteBtn = document.getElementById('generatePalette');
    const colorPalette = document.getElementById('colorPalette');

    // Function to update color information with animation
    function updateColorInfo(color) {
        // Animate the color display
        selectedColor.style.transition = 'background-color 0.5s ease';
        selectedColor.style.backgroundColor = color;
        
        // Animate text changes
        animateTextChange(hexValue, color.toUpperCase());
        
        // Convert hex to RGB
        const r = parseInt(color.substr(1, 2), 16);
        const g = parseInt(color.substr(3, 2), 16);
        const b = parseInt(color.substr(5, 2), 16);
        animateTextChange(rgbValue, `rgb(${r}, ${g}, ${b})`);

        // Convert RGB to HSL
        const r1 = r / 255;
        const g1 = g / 255;
        const b1 = b / 255;

        const max = Math.max(r1, g1, b1);
        const min = Math.min(r1, g1, b1);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r1: h = (g1 - b1) / d + (g1 < b1 ? 6 : 0); break;
                case g1: h = (b1 - r1) / d + 2; break;
                case b1: h = (r1 - g1) / d + 4; break;
            }
            h /= 6;
        }

        h = Math.round(h * 360);
        s = Math.round(s * 100);
        l = Math.round(l * 100);

        animateTextChange(hslValue, `hsl(${h}, ${s}%, ${l}%)`);
    }

    // Function to animate text changes
    function animateTextChange(element, newText) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            element.textContent = newText;
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200);
    }

    // Function to generate random color
    function generateRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Function to generate harmonious color palette
    function generateHarmoniousPalette(baseColor) {
        const palette = [baseColor];
        
        // Convert hex to HSL for easier manipulation
        const r = parseInt(baseColor.substr(1, 2), 16) / 255;
        const g = parseInt(baseColor.substr(3, 2), 16) / 255;
        const b = parseInt(baseColor.substr(5, 2), 16) / 255;
        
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
        
        // Generate complementary, analogous, and triadic colors
        const hDeg = h * 360;
        
        // Complementary color (opposite on the color wheel)
        const complementaryH = (hDeg + 180) % 360 / 360;
        palette.push(hslToHex(complementaryH, s, l));
        
        // Analogous colors (30° apart)
        const analogous1H = (hDeg + 30) % 360 / 360;
        const analogous2H = (hDeg - 30 + 360) % 360 / 360;
        palette.push(hslToHex(analogous1H, s, l));
        palette.push(hslToHex(analogous2H, s, l));
        
        // Triadic color (120° apart)
        const triadicH = (hDeg + 120) % 360 / 360;
        palette.push(hslToHex(triadicH, s, l));
        
        return palette;
    }
    
    // Function to convert HSL to HEX
    function hslToHex(h, s, l) {
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        const toHex = x => {
            const hex = Math.round(x * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }

    // Function to generate color palette with animation
    function generatePalette() {
        // Add loading animation to button
        generatePaletteBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Generating...';
        generatePaletteBtn.disabled = true;
        
        // Clear existing palette with fade out
        const existingColors = colorPalette.querySelectorAll('.palette-color');
        existingColors.forEach(color => {
            color.style.opacity = '0';
            color.style.transform = 'scale(0.8)';
        });
        
        setTimeout(() => {
            colorPalette.innerHTML = '';
            const baseColor = generateRandomColor();
            const paletteColors = generateHarmoniousPalette(baseColor);
            
            // Generate colors for the palette with staggered animation
            paletteColors.forEach((color, index) => {
                const colorDiv = document.createElement('div');
                colorDiv.className = 'palette-color';
                colorDiv.style.backgroundColor = color;
                colorDiv.textContent = color.toUpperCase();
                colorDiv.style.opacity = '0';
                colorDiv.style.transform = 'scale(0.8)';
                
                // Add click event to copy color
                colorDiv.addEventListener('click', () => {
                    navigator.clipboard.writeText(color);
                    colorDiv.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    setTimeout(() => {
                        colorDiv.textContent = color.toUpperCase();
                    }, 1000);
                });
                
                colorPalette.appendChild(colorDiv);
                
                // Staggered animation
                setTimeout(() => {
                    colorDiv.style.opacity = '1';
                    colorDiv.style.transform = 'scale(1)';
                }, 100 * index);
            });
            
            // Reset button
            generatePaletteBtn.innerHTML = '<i class="fas fa-random me-2"></i>Generate New Palette';
            generatePaletteBtn.disabled = false;
        }, 500);
    }

    // Event listeners
    colorPicker.addEventListener('input', (e) => {
        updateColorInfo(e.target.value);
    });

    generatePaletteBtn.addEventListener('click', generatePalette);

    // Initialize with a random color
    const initialColor = generateRandomColor();
    colorPicker.value = initialColor;
    updateColorInfo(initialColor);
    generatePalette();
    
    // Add hover effect to color info
    const colorInfoElements = document.querySelectorAll('#colorInfo p');
    colorInfoElements.forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });
}); 