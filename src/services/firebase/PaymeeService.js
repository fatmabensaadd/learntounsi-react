const DOMAIN = "https://untravelling-fatima-untotalled.ngrok-free.dev";

const PaymeeService = {
  apiKey: "9034cf8dfbd8aa3b88376aed80fd5c7928257a76",
  baseUrl: "https://sandbox.paymee.tn/api/v2",

  async initiatePayment({ amount, note, firstName, lastName, email, phone, orderId, title, realCourseId,type }) {
    try {
      amount = parseInt(amount);

      // ID propre pour Paymee (mais NE REMPLACE PAS realCourseId)
      const cleanOrderId = orderId.replace(/[^A-Za-z0-9]/g, "").substring(0, 12);

      const body = {
        amount,
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        order_id: cleanOrderId,
        note,

        // 🔥 On passe LE VRAI ID DU COURS + LE TITRE
        return_url:
          type === "panier"
            ? `${DOMAIN}/payment-success-panier?price=${amount}`
            : type === "matiere"
              ? `${DOMAIN}/paymentsuccm?matiere_id=${realCourseId}&price=${amount}`
              : `${DOMAIN}/payment-success?course_id=${realCourseId}&price=${amount}`,
      

        cancel_url: `${DOMAIN}/payment-cancel`,
        webhook_url: `${DOMAIN}/webhook`,
      };

      console.log("📤 PAYMEE REQUEST:", body);

      const response = await fetch(`${this.baseUrl}/payments/create`, {
        method: "POST",
        headers: {
          Authorization: `Token ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const json = await response.json();
      console.log("📥 PAYMEE RESPONSE:", json);

      return json;

    } catch (err) {
      console.error("❌ Paymee ERROR:", err);
      return null;
    }
  }
};

export default PaymeeService;
