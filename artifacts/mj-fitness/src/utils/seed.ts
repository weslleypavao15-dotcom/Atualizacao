import { Student, Transaction } from '../types';
import { getTodayISO, addDays } from './dates';

export const SEED_STUDENTS: Student[] = [
  {
    id: "1e4f5a3d-8b8b-4a55-8d5c-112233445566",
    name: "Carlos Silva",
    cpf: "111.222.333-44",
    phone: "(11) 98888-7777",
    plan: "Plano Mensal – R$ 100,00",
    paymentMethod: "💠 Pix",
    enrollmentDate: addDays(getTodayISO(), -65),
    dueDate: addDays(getTodayISO(), -5), // Atrasado
    status: "Atrasado"
  },
  {
    id: "2b4f5a3d-8b8b-4a55-8d5c-112233445577",
    name: "Mariana Costa",
    cpf: "222.333.444-55",
    phone: "(21) 97777-6666",
    plan: "Plano Mensal – R$ 100,00",
    paymentMethod: "💳 Cartão de Crédito",
    enrollmentDate: addDays(getTodayISO(), -10),
    dueDate: addDays(getTodayISO(), 20), // Em Dia
    status: "Em Dia"
  },
  {
    id: "3c4f5a3d-8b8b-4a55-8d5c-112233445588",
    name: "Roberto Almeida",
    cpf: "333.444.555-66",
    phone: "(31) 96666-5555",
    plan: "Plano Mensal – R$ 100,00",
    paymentMethod: "💵 Dinheiro",
    enrollmentDate: addDays(getTodayISO(), -40),
    dueDate: addDays(getTodayISO(), -10), // Atrasado
    status: "Atrasado"
  },
  {
    id: "4d4f5a3d-8b8b-4a55-8d5c-112233445599",
    name: "Fernanda Souza",
    cpf: "444.555.666-77",
    phone: "(41) 95555-4444",
    plan: "Plano Mensal – R$ 100,00",
    paymentMethod: "💳 Cartão de Débito",
    enrollmentDate: addDays(getTodayISO(), -15),
    dueDate: addDays(getTodayISO(), 15), // Em Dia
    status: "Em Dia"
  },
  {
    id: "5e4f5a3d-8b8b-4a55-8d5c-112233445500",
    name: "Lucas Pereira",
    cpf: "555.666.777-88",
    phone: "(51) 94444-3333",
    plan: "Plano Mensal – R$ 100,00",
    paymentMethod: "💠 Pix",
    enrollmentDate: getTodayISO(),
    dueDate: addDays(getTodayISO(), 30), // Em Dia
    status: "Em Dia"
  }
];

export const SEED_TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    studentId: "1e4f5a3d-8b8b-4a55-8d5c-112233445566",
    studentName: "Carlos Silva",
    amount: 100,
    paymentMethod: "💠 Pix",
    date: addDays(getTodayISO(), -65),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t2",
    studentId: "1e4f5a3d-8b8b-4a55-8d5c-112233445566",
    studentName: "Carlos Silva",
    amount: 100,
    paymentMethod: "💠 Pix",
    date: addDays(getTodayISO(), -35),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t3",
    studentId: "2b4f5a3d-8b8b-4a55-8d5c-112233445577",
    studentName: "Mariana Costa",
    amount: 100,
    paymentMethod: "💳 Cartão de Crédito",
    date: addDays(getTodayISO(), -10),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t4",
    studentId: "3c4f5a3d-8b8b-4a55-8d5c-112233445588",
    studentName: "Roberto Almeida",
    amount: 100,
    paymentMethod: "💵 Dinheiro",
    date: addDays(getTodayISO(), -40),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t5",
    studentId: "4d4f5a3d-8b8b-4a55-8d5c-112233445599",
    studentName: "Fernanda Souza",
    amount: 100,
    paymentMethod: "💳 Cartão de Débito",
    date: addDays(getTodayISO(), -15),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t6",
    studentId: "5e4f5a3d-8b8b-4a55-8d5c-112233445500",
    studentName: "Lucas Pereira",
    amount: 100,
    paymentMethod: "💠 Pix",
    date: getTodayISO(),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t7",
    studentId: "1e4f5a3d-8b8b-4a55-8d5c-112233445566",
    studentName: "Carlos Silva",
    amount: 100,
    paymentMethod: "💠 Pix",
    date: addDays(getTodayISO(), -95),
    description: "Mensalidade – Plano Mensal"
  },
  {
    id: "t8",
    studentId: "2b4f5a3d-8b8b-4a55-8d5c-112233445577",
    studentName: "Mariana Costa",
    amount: 100,
    paymentMethod: "💳 Cartão de Crédito",
    date: addDays(getTodayISO(), -40),
    description: "Mensalidade – Plano Mensal"
  }
];