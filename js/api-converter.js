import { ApiService } from './api-service.js';

export class ApiConverter {
    constructor() {
        this.usdApiInput = document.getElementById("usd-api");
        this.uyuApiInput = document.getElementById("uyu-api");
        this.arsApiInput = document.getElementById("ars-api");
        this.apiStatus = document.getElementById("api-status");
        
        this.usdToArs = null;
        this.usdToUyu = null;
        
        this.init();
    }

    async init() {
        await this.fetchRates();
        this.setupEventListeners();
    }

    async fetchRates() {
        try {
            const rates = await ApiService.fetchRates();
            this.usdToArs = rates.usdToArs;
            this.usdToUyu = rates.usdToUyu;
            
            this.apiStatus.textContent = `USD Blue: $${this.usdToArs} | USD UYU: $${this.usdToUyu}`;
        } catch (error) {
            this.apiStatus.textContent = error.message;
        }
    }

    convert(from, value) {
        if (!this.usdToArs || !this.usdToUyu) return;

        if (from === "usd") {
            this.uyuApiInput.value = (value * this.usdToUyu).toFixed(2);
            this.arsApiInput.value = (value * this.usdToArs).toFixed(2);
        } else if (from === "uyu") {
            const usd = value / this.usdToUyu;
            this.usdApiInput.value = usd.toFixed(2);
            this.arsApiInput.value = (usd * this.usdToArs).toFixed(2);
        } else if (from === "ars") {
            const usd = value / this.usdToArs;
            this.usdApiInput.value = usd.toFixed(2);
            this.uyuApiInput.value = (usd * this.usdToUyu).toFixed(2);
        }
    }

    clearFields() {
        this.usdApiInput.value = "";
        this.uyuApiInput.value = "";
        this.arsApiInput.value = "";
    }

    setupEventListeners() {
        this.usdApiInput.addEventListener("input", e => this.convert("usd", parseFloat(e.target.value) || 0));
        this.uyuApiInput.addEventListener("input", e => this.convert("uyu", parseFloat(e.target.value) || 0));
        this.arsApiInput.addEventListener("input", e => this.convert("ars", parseFloat(e.target.value) || 0));
        
        // Agregar el botón de limpiar en el HTML si no existe
        if (!document.getElementById('clear-api')) {
            const clearBtn = document.createElement('button');
            clearBtn.id = 'clear-api';
            clearBtn.className = 'w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 mt-4';
            clearBtn.textContent = 'Limpiar Campos';
            clearBtn.addEventListener('click', () => this.clearFields());
            this.usdApiInput.parentElement.parentElement.appendChild(clearBtn);
        } else {
            document.getElementById('clear-api').addEventListener('click', () => this.clearFields());
        }
    }
}