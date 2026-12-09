<!DOCTYPE html>
<html>
<head>
  <title>My Pi Shop - GCV</title>
  <script src="https://sdk.minepi.com/pi-sdk.js"></script>
</head>
<body>
  <h2>Product: Kape - $5</h2>
  <p>GCV Price: $314,159 / Pi</p>
  <button onclick="buyWithGCV()">Buy with Pi (GCV)</button>

<script>
// Init Pi SDK
Pi.init({ version: "2.0", sandbox: true });

// GCV Constant
const GCV = 314159; // $314,159 per 1 Pi

function buyWithGCV() {
  const productPriceUSD = 5; // $5 yung kape
  const piAmount = productPriceUSD / GCV; // compute Pi amount

  console.log("Babayaran sa Pi: ", piAmount);

  // Pi Payment Flow
  Pi.createPayment({
    amount: piAmount,
    memo: "Kape - GCV Payment",
    metadata: { product: "kape", gcv_used: GCV }
  }, {
    onReadyForServerApproval: function(paymentId) {
      console.log("Payment ID:", paymentId);
      // Dito mo ipapasa sa server mo para i-approve
      // fetch('/approve', { paymentId })
    },
    onReadyForServerCompletion: function(paymentId, txid) {
      console.log("Approved na! TX:", txid);
      // fetch('/complete', { paymentId, txid })
      alert("Success! Nabayaran ng " + piAmount + " Pi gamit GCV");
    },
    onCancel: function(paymentId) {
      alert("Cancelled");
    },
    onError: function(error, payment) {
      console.log(error);
    }
  });
}
</script>
</body>
</html>
