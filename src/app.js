import { getDebts, findDebt, addDebt, updateDebt, deleteDebt } from "./data/state.js";
import { renderList, showErrors, setStatus } from "./ui/render.js";
import { validate } from "./utils/helpers.js";
import { simulateSave } from "./utils/asyncSim.js";
const form = document.querySelector("#debt-form");
let editingId = null;
const refresh = () =>
  renderList(getDebts(), { onEdit: startEdit, onDelete: remove });
function startEdit(id) {
  const { name, amount, type, status, email } = findDebt(id);
  form.elements.name.value = name;
  form.elements.amount.value = amount;
  form.elements.type.value = type;
  form.elements.status.value = status;
  form.elements.email.value = email;
  editingId = id;
  setStatus("Mode edit: ubah data lalu klik Simpan");
}
async function remove(id) {
  try {
    setStatus("Menghapus...");
    await simulateSave(() => deleteDebt(id));
    setStatus("Data dihapus");
  } catch (err) {
    setStatus(err.message);
  } finally {
    refresh();
  }
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    name: form.elements.name.value.trim(),
    amount: Number(form.elements.amount.value),
    type: form.elements.type.value,
    status: form.elements.status.value,
    email: form.elements.email.value.trim(),
  };
  const errors = validate(data);
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;
  try {
    setStatus("Menyimpan...");
    await simulateSave(() =>
      editingId ? updateDebt(editingId, data) : addDebt(data)
    );
    setStatus("Tersimpan");
    editingId = null;
    form.reset();
  } catch (err) {
    setStatus(err.message);
  } finally {
    refresh();
  }
});

refresh();
