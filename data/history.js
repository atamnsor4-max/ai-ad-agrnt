const usersHistory = {};

export function addToHistory(userId, prompt) {
  if (!usersHistory[userId]) {
    usersHistory[userId] = [];
  }

  usersHistory[userId].push({
    prompt: prompt,
    date: new Date().toISOString()
  });

  if (usersHistory[userId].length > 20) {
    usersHistory[userId].shift();
  }

  return usersHistory[userId];
}

export function getHistory(userId) {
  return usersHistory[userId] || [];
}
