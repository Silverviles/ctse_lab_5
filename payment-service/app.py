from flask import Flask, jsonify, request

app = Flask(__name__)


class PaymentStore:
    def __init__(self):
        self._payments = []
        self._next_id = 1

    def all(self):
        return self._payments

    def create(self, order_id, amount, method):
        payment = {
            "id": self._next_id,
            "orderId": order_id,
            "amount": amount,
            "method": method,
            "status": "SUCCESS",
        }
        self._next_id += 1
        self._payments.append(payment)
        return payment

    def get(self, payment_id):
        for payment in self._payments:
            if payment["id"] == payment_id:
                return payment
        return None


store = PaymentStore()


@app.get("/payments")
def get_payments():
    return jsonify(store.all())


@app.post("/payments/process")
def process_payment():
    data = request.get_json(silent=True) or {}

    if not {"orderId", "amount", "method"}.issubset(data.keys()):
        return (
            jsonify({"error": "Invalid payment payload. Expected orderId, amount, method"}),
            400,
        )

    try:
        order_id = int(data["orderId"])
        amount = float(data["amount"])
    except (TypeError, ValueError):
        return jsonify({"error": "orderId must be int and amount must be numeric"}), 400

    method = str(data["method"])

    payment = store.create(order_id=order_id, amount=amount, method=method)
    return jsonify(payment), 201


@app.get("/payments/<int:payment_id>")
def get_payment(payment_id: int):
    payment = store.get(payment_id)
    if payment is None:
        return jsonify({"error": "Payment not found"}), 404
    return jsonify(payment)


if __name__ == "__main__":
    import os

    port = int(os.getenv("PORT", "8083"))
    app.run(host="0.0.0.0", port=port)

