export const validate = ({ name, amount, type, email }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Nama wajib diisi";
  if (!(amount > 0)) errors.amount = "Nominal harus lebih dari 0";
  if (!type) errors.type = "Pilih jenis";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "Format email tidak valid";
  return errors;
};

export const formatRupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;

export const summarize = (debts) => {
  const total = (jenis) =>
    debts
      .filter(({ type, status }) => type === jenis && status === "Belum lunas")
      .map(({ amount }) => amount)
      .reduce((a, b) => a + b, 0);
  return { utang: total("Utang saya"), piutang: total("Piutang") };
};
