// Servicio para obtener tasas de cambio desde APIs externas
export class ApiService {
    static async fetchRates() {
        try {
            const [resAR, resUY] = await Promise.all([
                fetch("https://api.bluelytics.com.ar/v2/latest"),
                fetch("https://uy.dolarapi.com/v1/cotizaciones/usd")
            ]);

            const dataAR = await resAR.json();
            const dataUY = await resUY.json();

            return {
                usdToArs: dataAR.blue.value_avg,
                usdToUyu: dataUY.venta
            };
        } catch (err) {
            console.error("Error fetching rates:", err);
            throw new Error("Error cargando cotizaciones. Verifica tu conexión.");
        }
    }
}