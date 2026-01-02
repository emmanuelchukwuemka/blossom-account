export const normalizeProduct = (product: any) => {
  const variations: Record<string, any[]> = {}

  // ✅ SAFETY GUARD
  const units = Array.isArray(product?.units) ? product.units : []

  units.forEach((unit: any) => {
    if (!unit?.name) return

    if (!variations[unit.name]) {
      variations[unit.name] = []
    }

    variations[unit.name].push(unit)
  })

  return {
    id: product?.id,
    name: product?.name ?? '',
    description: product?.description ?? '',
    basePrice: Number(product?.base_price ?? 0),

    images:
      product?.productMedia
        ?.filter((m: any) => m.type === 'image')
        ?.map((m: any) => m.url) ?? [],

    variations
  }
}