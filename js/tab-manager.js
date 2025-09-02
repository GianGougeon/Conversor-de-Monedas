export class TabManager {
    constructor() {
        this.tabManual = document.getElementById("tab-manual");
        this.tabApi = document.getElementById("tab-api");
        this.manualSection = document.getElementById("manual-section");
        this.apiSection = document.getElementById("api-section");
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.tabManual.addEventListener("click", () => this.switchToManual());
        this.tabApi.addEventListener("click", () => this.switchToApi());
    }

    switchToManual() {
        this.manualSection.classList.remove("hidden");
        this.apiSection.classList.add("hidden");
        this.tabManual.classList.add("text-blue-600", "border-blue-600");
        this.tabManual.classList.remove("text-gray-600");
        this.tabApi.classList.remove("text-green-600", "border-green-600");
        this.tabApi.classList.add("text-gray-600");
    }

    switchToApi() {
        this.manualSection.classList.add("hidden");
        this.apiSection.classList.remove("hidden");
        this.tabApi.classList.add("text-green-600", "border-green-600");
        this.tabApi.classList.remove("text-gray-600");
        this.tabManual.classList.remove("text-blue-600", "border-blue-600");
        this.tabManual.classList.add("text-gray-600");
    }
}