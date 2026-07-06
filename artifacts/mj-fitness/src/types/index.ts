export type PaymentMethod = "💠 Pix" | "💵 Dinheiro" | "💳 Cartão de Crédito" | "💳 Cartão de Débito";

export type Student = {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  plan: "Plano Mensal – R$ 100,00";
  paymentMethod: PaymentMethod;
  enrollmentDate: string; // ISO date YYYY-MM-DD
  dueDate: string; // ISO date YYYY-MM-DD
  status: "Em Dia" | "Atrasado";
};

export type Transaction = {
  id: string;
  studentId: string;
  studentName: string;
  amount: 100;
  paymentMethod: PaymentMethod;
  date: string; // ISO date YYYY-MM-DD
  description: string;
};
