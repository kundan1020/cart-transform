// cart_transform_run.js

function run(input) {
  const operations = [];

  for (const line of input.cart.lines) {
    const variant = line.merchandise;

    if (variant.__typename !== "ProductVariant") continue;

    const metafieldValue = variant.product?.addOnCost?.value;

    if (!metafieldValue) continue;

    const addOnAmount = parseFloat(metafieldValue);

    if (isNaN(addOnAmount) || addOnAmount <= 0) continue;

    const originalPrice = parseFloat(line.cost.amountPerQuantity.amount);
    const newPrice = (originalPrice + addOnAmount).toFixed(2);

    operations.push({
      update: {
        cartLineId: line.id,
        price: {
          adjustment: {
            fixedPricePerUnit: {
              amount: newPrice,
              currencyCode: line.cost.amountPerQuantity.currencyCode,
            },
          },
        },
      },
    });
  }

  return { operations };
}

export { run as default };