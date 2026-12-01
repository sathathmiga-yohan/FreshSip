import { flavours } from './flavours.js'

const methods = {
  'classic-orange': {
    minutes: 5,
    ingredients: ['4 medium oranges', 'Ice, to serve (optional)'],
    steps: ['Halve the oranges and squeeze them into a jug.', 'Strain if you prefer a smoother juice, then pour into two chilled glasses. Add ice if you like.'],
  },
  'orange-fizz': {
    minutes: 5,
    ingredients: ['200 ml fresh orange juice', '200 ml chilled sparkling water', '1 tbsp lime juice', 'Ice and 2 orange wheels'],
    steps: ['Fill two tall glasses with ice. Divide the orange and lime juices between the glasses.', 'Top with sparkling water, stir gently once, and garnish with an orange wheel.'],
  },
  'blood-orange': {
    minutes: 8,
    ingredients: ['5 blood oranges', '1 tsp lemon juice', '2 thin blood orange wheels'],
    steps: ['Squeeze the blood oranges into a jug. Stir in the lemon juice and taste.', 'Divide between two cold glasses and garnish with the orange wheels.'],
  },
  'orange-smoothie': {
    minutes: 8,
    ingredients: ['2 oranges, peeled and roughly chopped', '1 frozen banana, sliced', '150 g plain yogurt or oat yogurt', '60 ml cold water'],
    steps: ['Add the oranges, frozen banana, yogurt, and water to a blender.', 'Blend until smooth. Add a little more water if needed, then divide between two glasses.'],
  },
  'orange-mint-cooler': {
    minutes: 7,
    ingredients: ['240 ml orange juice', '120 ml chilled water', '1 tbsp lime juice', '8 mint leaves, plus 2 sprigs to serve', 'Crushed ice'],
    steps: ['Lightly press the mint leaves with the lime juice in a jug. Stir in the orange juice and chilled water.', 'Divide over crushed ice and finish each glass with a mint sprig.'],
  },
  'orange-ginger': {
    minutes: 10,
    ingredients: ['300 ml fresh orange juice', '1 tsp finely grated fresh ginger', '2 tsp lemon juice', 'Ice, to serve'],
    steps: ['Stir the ginger and lemon juice into the orange juice. Let it stand for five minutes.', 'Taste, strain through a fine sieve, and pour over ice.'],
  },
}

export const recipes = flavours.map(({ id }) => ({
  id, servings: 2, ...methods[id],
}))
