let debts = [];
let nextId = 1;

export const getDebts = () => [...debts];
export const findDebt = (id) => debts.find((d) => d.id === id);

export const addDebt = (data) => {
  const debt = { id: nextId++, ...data };
  debts.push(debt);
  return debt;
};

export const updateDebt = (id, changes) => {
  const idx = debts.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error("Data tidak ditemukan");
  debts[idx] = { ...debts[idx], ...changes };
  return debts[idx];
};

export const deleteDebt = (id) => {
  debts = debts.filter((d) => d.id !== id);
};
