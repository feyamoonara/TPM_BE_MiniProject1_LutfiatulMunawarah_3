import { formatRupiah, summarize } from "../utils/helpers.js";
export const renderList = (debts, { onEdit, onDelete }) => {
  const list = document.querySelector("#debt-list");
  list.replaceChildren();
  debts.forEach(({ id, name, amount, type, status, email }) => {
    const li = document.createElement("li");
    if (status === "Lunas") li.classList.add("done");
    const text = document.createElement("span");
    text.textContent = `${name} - ${formatRupiah(amount)} - ${type} - ${status}${email ? ` - ${email}` : ""}`;
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit(id));
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => onDelete(id));
    li.append(text, editBtn, delBtn);
    list.append(li);
  });
  const { utang, piutang } = summarize(debts);
  document.querySelector("#summary").textContent =
    `Total utang saya: ${formatRupiah(utang)} | Total piutang: ${formatRupiah(piutang)} (belum lunas)`;
};
export const showErrors = (errors) => {
  document.querySelectorAll(".error").forEach((el) => {
    el.textContent = errors[el.dataset.for] ?? "";
  });
};
export const setStatus = (msg) => {
  document.querySelector("#status").textContent = msg;
};
