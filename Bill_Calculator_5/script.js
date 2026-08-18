// Function to generate the supermarket bill
function generateBill() {

    // Read quantities and prices
    let quantity1 = Number(document.getElementById("qty1").value);
    let price1 = Number(document.getElementById("price1").value);

    let quantity2 = Number(document.getElementById("qty2").value);
    let price2 = Number(document.getElementById("price2").value);

    let quantity3 = Number(document.getElementById("qty3").value);
    let price3 = Number(document.getElementById("price3").value);

    // Validate the input values
    if (
        quantity1 < 0 || price1 < 0 ||
        quantity2 < 0 || price2 < 0 ||
        quantity3 < 0 || price3 < 0
    ) {
        alert("Please enter valid positive values.");
        return;
    }

    // Calculate the cost of each product
    let product1Total = quantity1 * price1;
    let product2Total = quantity2 * price2;
    let product3Total = quantity3 * price3;

    // Calculate total bill
    let total =
        product1Total +
        product2Total +
        product3Total;

    // Initialize discount
    let discount = 0;

    // Apply 10% discount if total exceeds ₹2000
    if (total > 2000) {
        discount = total * 0.10;
    }

    // Calculate final payable amount
    let finalAmount = total - discount;

    // Display the result
    document.getElementById("total").textContent =
        total.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalAmount").textContent =
        finalAmount.toFixed(2);
}