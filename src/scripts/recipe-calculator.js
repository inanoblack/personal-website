export function calculateRecipe(ingredients, multiplierInput) {
  const rawMultiplier = String(multiplierInput ?? "").trim();
  const multiplier = Number(rawMultiplier);

  if (
    rawMultiplier === "" ||
    !Number.isFinite(multiplier) ||
    multiplier <= 0
  ) {
    return { valid: false, error: "multiplier" };
  }

  let flourMass = 0;
  let waterMass = 0;
  let totalMass = 0;
  const scaledMasses = [];

  for (const ingredient of ingredients) {
    const rawMass = String(ingredient.mass ?? "").trim();

    if (rawMass === "") {
      scaledMasses.push(null);
      continue;
    }

    const mass = Number(rawMass);
    if (!Number.isFinite(mass) || mass < 0) {
      return { valid: false, error: "mass" };
    }

    const scaledMass = mass * multiplier;
    if (!Number.isFinite(scaledMass)) {
      return { valid: false, error: "result" };
    }

    if (ingredient.category === "flour") flourMass += mass;
    if (ingredient.category === "water") waterMass += mass;
    totalMass += mass;
    scaledMasses.push(scaledMass);
  }

  const scaledFlour = flourMass * multiplier;
  const scaledWater = waterMass * multiplier;
  const scaledTotalMass = totalMass * multiplier;

  if (
    !Number.isFinite(scaledFlour) ||
    !Number.isFinite(scaledWater) ||
    !Number.isFinite(scaledTotalMass)
  ) {
    return { valid: false, error: "result" };
  }

  const hydration = scaledFlour > 0 ? (scaledWater / scaledFlour) * 100 : null;
  if (hydration !== null && !Number.isFinite(hydration)) {
    return { valid: false, error: "result" };
  }

  return {
    valid: true,
    scaledMasses,
    flourMass: scaledFlour,
    waterMass: scaledWater,
    doughMass: scaledTotalMass,
    hydration,
  };
}
