// Unit Converter Logic

document.addEventListener('DOMContentLoaded', function () {
    const fInput = document.getElementById('temp-f');
    const cInput = document.getElementById('temp-c');

    if (fInput && cInput) {
        fInput.addEventListener('input', function () {
            const f = parseFloat(this.value);
            if (!isNaN(f)) {
                const c = (f - 32) * (5 / 9);
                cInput.value = c.toFixed(1);
            } else {
                cInput.value = '';
            }
        });

        cInput.addEventListener('input', function () {
            const c = parseFloat(this.value);
            if (!isNaN(c)) {
                const f = (c * (9 / 5)) + 32;
                fInput.value = f.toFixed(1);
            } else {
                fInput.value = '';
            }
        });
    }
});
