export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateSave = async (action, ms = 800, failRate = 0.1) => {
  await delay(ms);
  if (Math.random() < failRate) throw new Error("Gagal menyimpan (simulasi). Coba lagi.");
  return action();
};
