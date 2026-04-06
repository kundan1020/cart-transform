function run(input) {
  const operations = [];

  for (const line of input.cart.lines) {
    if (line.merchandise.__typename !== "ProductVariant") continue;

    const currentUnitPrice = Number(line.cost?.amountPerQuantity?.amount);
    if (!Number.isFinite(currentUnitPrice)) continue;

    const optionPrices = line.merchandise.product?.optionPrices?.jsonValue;
    if (!optionPrices) continue;

    const selectedRaw = line.selectedIds?.value;
    if (!selectedRaw) continue;

    let totalExtra = 0;
    for (const id of selectedRaw.split(',').map(s => s.trim())) {
      if (!id) continue;

      // Full GID banao
      const fullId = id.startsWith('gid://') 
        ? id 
        : `gid://shopify/Metaobject/${id}`;

      const price = Number(optionPrices[fullId] || 0);
      totalExtra += price;
    }

    if (totalExtra <= 0) continue;

    const updatedPrice = (currentUnitPrice + totalExtra).toFixed(2);

    operations.push({
      lineUpdate: {
        cartLineId: line.id,
        price: {
          adjustment: {
            fixedPricePerUnit: {
              amount: updatedPrice,
            },
          },
        },
      },
    });
  }

  return { operations };
}

export { run };