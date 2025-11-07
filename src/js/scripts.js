async function main() {
  
  let cost = Number(await input("Total Cost: "));
  let payment = Number(await input("Cash Payment: "));
  let discountCode = Number(await input("Discount Code: "));
  let price = calculatePrice(cost, discountCode);
  
  if(price < 0){
    return;
  } else  if(price > payment){
    output("Insufficient Payment!");
  } else {
    output("Change $" + (payment - price).toFixed(2));
  }

  /* Function to calculate the price based on the cost of the product and the discount code. */
  function calculatePrice(cost, discountCode){
    let total = -1;
    switch (discountCode) {
      case 0:
        total = cost;
        break;
      case 1:
        total = cost - (cost * .1);
        break;
      case 2:
        total = cost - (cost * .15);
        break;
      case 3:
        total = cost - (cost * .25);
        break;
      case 4:
        total = cost - (cost * .35);
        break;
      case 5:
        total = cost - (cost * .40);
        break;
      default:
        output("Invalid discount code.");
    }
    return total;
  }  
}
