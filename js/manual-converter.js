export class ManualConverter {
    constructor() {
        this.usdInput = document.getElementById("usd");
        this.uyuInput = document.getElementById("uyu");
        this.arsInput = document.getElementById("ars");
        this.rateUsdUyuInput = document.getElementById("rate-usd-uyu");
        this.rateUsdArsInput = document.getElementById("rate-usd-ars");
        this.resetBtn = document.getElementById("reset-manual");
        
        this.usdToUyu = null;
        this.usdToArs = null;
        this.lastChangedField = null;
        
        this.init();
    }

    init() {
        this.loadManualRates();
        this.setupEventListeners();
    }

    loadManualRates() {
        const savedRates = JSON.parse(localStorage.getItem("manualRates"));
        if (savedRates) {
            this.rateUsdUyuInput.value = savedRates.usdToUyu;
            this.rateUsdArsInput.value = savedRates.usdToArs;
            this.usdToUyu = savedRates.usdToUyu;
            this.usdToArs = savedRates.usdToArs;
        } else {
            // Valores por defecto
            this.rateUsdUyuInput.value = 41;
            this.rateUsdArsInput.value = 1300;
            this.usdToUyu = 41;
            this.usdToArs = 1300;
        }
    }

    saveManualRates() {
        localStorage.setItem("manualRates", JSON.stringify({
            usdToUyu: this.usdToUyu,
            usdToArs: this.usdToArs
        }));
    }

    convert(from, value) {
        // Guardar qué campo fue el último modificado
        this.lastChangedField = from;

        if (from === "usd") {
            this.uyuInput.value = (value * this.usdToUyu).toFixed(2);
            this.arsInput.value = (value * this.usdToArs).toFixed(2);
        } else if (from === "uyu") {
            const usd = value / this.usdToUyu;
            this.usdInput.value = usd.toFixed(2);
            this.arsInput.value = (usd * this.usdToArs).toFixed(2);
        } else if (from === "ars") {
            const usd = value / this.usdToArs;
            this.usdInput.value = usd.toFixed(2);
            this.uyuInput.value = (usd * this.usdToUyu).toFixed(2);
        }
    }

    updateAllConversions() {
        // Si hay un último campo modificado, usarlo como referencia
        if (this.lastChangedField === "usd" && this.usdInput.value) {
            this.convert("usd", parseFloat(this.usdInput.value));
        } else if (this.lastChangedField === "uyu" && this.uyuInput.value) {
            this.convert("uyu", parseFloat(this.uyuInput.value));
        } else if (this.lastChangedField === "ars" && this.arsInput.value) {
            this.convert("ars", parseFloat(this.arsInput.value));
        } else if (this.usdInput.value) {
            // Por defecto, usar USD como referencia
            this.convert("usd", parseFloat(this.usdInput.value));
        } else if (this.uyuInput.value) {
            this.convert("uyu", parseFloat(this.uyuInput.value));
        } else if (this.arsInput.value) {
            this.convert("ars", parseFloat(this.arsInput.value));
        }
    }

    clearFields() {
        this.usdInput.value = "";
        this.uyuInput.value = "";
        this.arsInput.value = "";
        this.lastChangedField = null;
    }

    setupEventListeners() {
        this.usdInput.addEventListener("input", e => this.convert("usd", parseFloat(e.target.value) || 0));
        this.uyuInput.addEventListener("input", e => this.convert("uyu", parseFloat(e.target.value) || 0));
        this.arsInput.addEventListener("input", e => this.convert("ars", parseFloat(e.target.value) || 0));

        this.rateUsdUyuInput.addEventListener("input", e => {
            this.usdToUyu = parseFloat(e.target.value) || 1;
            this.saveManualRates();
            this.updateAllConversions();
        });

        this.rateUsdArsInput.addEventListener("input", e => {
            this.usdToArs = parseFloat(e.target.value) || 1;
            this.saveManualRates();
            this.updateAllConversions();
        });

        this.resetBtn.addEventListener("click", () => {
            localStorage.removeItem("manualRates");
            this.loadManualRates();
            this.clearFields();
        });
    }
}