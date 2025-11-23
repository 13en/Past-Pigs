export const rolls = {
  'Sider': { score: 1, text: 'Sider' },
  'Razorback': { score: 5, text: 'Razorback' },
  'Trotter': { score: 5, text: 'Trotter' },
  'Snouter': { score: 10, text: 'Snouter' },
  'Leaning Jowler': { score: 15, text: 'Leaning Jowler' },
  'Double Razorback': { score: 20, text: 'Double Razorback' },
  'Double Trotter': { score: 20, text: 'Double Trotter' },
  'Double Snouter': { score: 40, text: 'Double Snouter' },
  'Double Leaning Jowler': { score: 60, text: 'Double Leaning Jowler' },
  'Pig Out': { score: 0, text: 'Pig Out', action: 'pig_out' },
  'Makin\' Bacon': { score: 0, text: 'Makin\' Bacon', action: 'makin_bacon' },
  'Piggyback': { score: 0, text: 'Piggyback', action: 'piggyback' },
};

export function calculateScore(rollName) {
  return rolls[rollName] || { score: 0, text: 'Invalid Roll' };
}
