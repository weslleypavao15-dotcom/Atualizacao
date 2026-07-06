import { useLocalStorage } from './useLocalStorage';
import { Student, Transaction } from '../types';
import { SEED_STUDENTS, SEED_TRANSACTIONS } from '../utils/seed';
import { getTodayISO, addDays, isLate } from '../utils/dates';
import { showToast } from '../components/Toast';

export function useData() {
  const [students, setStudents] = useLocalStorage<Student[]>('mj-students', SEED_STUDENTS);
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('mj-transactions', SEED_TRANSACTIONS);

  // Computed status for students
  const activeStudents = students.map(s => ({
    ...s,
    status: isLate(s.dueDate) ? "Atrasado" : "Em Dia"
  })) as Student[];

  const addStudent = (studentData: Omit<Student, 'id' | 'status' | 'dueDate'>) => {
    const id = crypto.randomUUID();
    const dueDate = addDays(studentData.enrollmentDate, 30);
    
    const newStudent: Student = {
      ...studentData,
      id,
      dueDate,
      status: "Em Dia"
    };

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      studentId: id,
      studentName: newStudent.name,
      amount: 100,
      paymentMethod: newStudent.paymentMethod,
      date: newStudent.enrollmentDate,
      description: "Mensalidade – Plano Mensal"
    };

    setStudents([...students, newStudent]);
    setTransactions([...transactions, newTransaction]);
    showToast("Aluno cadastrado com sucesso!");
  };

  const renewStudent = (studentId: string, paymentMethod: Student['paymentMethod']) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newDueDate = addDays(getTodayISO(), 30); // 30 days from today
    
    setStudents(students.map(s => 
      s.id === studentId 
        ? { ...s, dueDate: newDueDate, paymentMethod } 
        : s
    ));

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      studentId,
      studentName: student.name,
      amount: 100,
      paymentMethod,
      date: getTodayISO(),
      description: "Mensalidade – Plano Mensal"
    };

    setTransactions([...transactions, newTransaction]);
    showToast("Assinatura renovada com sucesso!");
  };

  const deleteStudent = (studentId: string) => {
    setStudents(students.filter(s => s.id !== studentId));
    setTransactions(transactions.filter(t => t.studentId !== studentId));
    showToast("Aluno removido com sucesso!");
  };

  const deleteTransaction = (transactionId: string) => {
    setTransactions(transactions.filter(t => t.id !== transactionId));
    showToast("Registro de pagamento apagado com sucesso!");
  };

  return {
    students: activeStudents,
    transactions,
    addStudent,
    renewStudent,
    deleteStudent,
    deleteTransaction
  };
}
