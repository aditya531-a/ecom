class PaymentMethod {
    constructor(name, fees, transactionSpeed, availability) {
        this.name = name;
        this.fees = fees;
        this.transactionSpeed = transactionSpeed;
        this.availability = availability;
    }
}

module.exports = PaymentMethod;