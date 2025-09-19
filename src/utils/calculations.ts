export function calculateNumberCraftableItems (craft: any) {
  const maxCrafts = craft.requirements.reduce((min, req) => {
    const possible = Math.floor(req.owned / req.required);
    return min === null ? possible : Math.min(min, possible);
  }, null);

  return maxCrafts
}
