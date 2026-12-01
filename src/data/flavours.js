export const categories = ['Juice', 'Sparkling', 'Smoothie', 'Cooler']

export const flavours = [
  { id: 'classic-orange', name: 'Classic Orange', category: 'Juice', colour: '#de8b4c', description: 'Bright, familiar citrus with a gently tart finish.', ingredients: ['Oranges'], serving: 'Serve chilled in a short glass with a slice of orange.' },
  { id: 'orange-fizz', name: 'Orange Fizz', category: 'Sparkling', colour: '#e8af66', description: 'Fresh orange and fine bubbles make for a light, crisp sip.', ingredients: ['Orange juice', 'Sparkling water', 'Lime'], serving: 'Pour over ice in a tall glass and top with cold sparkling water.' },
  { id: 'blood-orange', name: 'Blood Orange', category: 'Juice', colour: '#b65d4c', description: 'Deep ruby citrus with a rounded, berry-like edge.', ingredients: ['Blood oranges', 'Lemon'], serving: 'Serve cold with a thin wheel of blood orange.' },
  { id: 'orange-smoothie', name: 'Orange Smoothie', category: 'Smoothie', colour: '#e9bd83', description: 'Soft orange brightness in a creamy, blended drink.', ingredients: ['Orange', 'Banana', 'Plain yogurt or oat yogurt'], serving: 'Pour straight from the blender into a chilled glass.' },
  { id: 'orange-mint-cooler', name: 'Orange Mint Cooler', category: 'Cooler', colour: '#a9ad80', description: 'Juicy orange lifted by fresh mint and a squeeze of lime.', ingredients: ['Orange juice', 'Mint', 'Lime', 'Cold water'], serving: 'Serve over crushed ice with a sprig of mint.' },
  { id: 'orange-ginger', name: 'Orange Ginger', category: 'Juice', colour: '#bc885b', description: 'Sweet citrus with a warm, peppery ginger finish.', ingredients: ['Orange juice', 'Fresh ginger', 'Lemon'], serving: 'Serve chilled, or pour over ice and stir before sipping.' },
]

export function drinkPhoto(id) {
  return `${import.meta.env.BASE_URL}images/carousel/${id}.webp`
}

export function searchDrinks(query, category = '') {
  const term = query.trim().toLowerCase()
  return flavours.filter(({ name, description, category: type, ingredients }) =>
    (!category || type === category) &&
    [name, description, type, ...ingredients].some((text) => text.toLowerCase().includes(term))
  )
}
