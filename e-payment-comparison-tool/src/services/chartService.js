class ChartService {
    constructor() {
        this.chartData = [];
    }

    generateComparisonChart(paymentMethods) {
        this.chartData = paymentMethods.map(method => ({
            name: method.name,
            fees: method.fees,
            transactionSpeed: method.transactionSpeed,
            availability: method.availability
        }));
        return this.chartData;
    }

    getChartData() {
        return this.chartData;
    }

    clearChartData() {
        this.chartData = [];
    }
}

module.exports = ChartService;