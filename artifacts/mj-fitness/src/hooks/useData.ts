import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';
import { Student, Transaction, PaymentMethod } from '../types';
import { getTodayISO, isLate } from '../utils/dates';
import { showToast } from '../components/Toast';

// Add exactly 1 month to a date string (YYYY-MM-DD)
function addOneMonth(dateString: string): string {
  const date = new Date(dateString + 'T12:00:00Z');
  date.setMonth(date.getMonth() + 1);
  return date.toISOString().split('T')[0];
}

// Map Supabase snake_case row → Student type
function rowToStudent(row: Record<string, unknown>): Student {
  const dueDate = row.due_date as string;
  return {
    id: row.id as string,
    name: row.name as string,
    cpf: row.cpf as string,
    phone: row.phone as string,
    plan: row.plan as "Plano Mensal – R$ 100,00",
    paymentMethod: row.payment_method as PaymentMethod,
    enrollmentDate: row.enrollment_date as string,
    dueDate,
    status: isLate(dueDate) ? 'Atrasado' : 'Em Dia',
  };
}

// Map Supabase snake_case row → Transaction type
function rowToTransaction(row: Record<string, unknown>): Transaction {
  return {
    id: row.id as string,
    studentId: row.student_id as string,
    studentName: row.student_name as string,
    amount: row.amount as 100,
    paymentMethod: row.payment_method as PaymentMethod,
    date: row.date as string,
    description: row.description as string,
  };
}

export function useData() {
  const [students, setStudents] = useState<Student[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const [studentsRes, transactionsRes] = await Promise.all([
      supabase.from('students').select('*').order('name', { ascending: true }),
      supabase.from('transactions').select('*').order('date', { ascending: false }),
    ]);

    if (studentsRes.data) {
      setStudents(studentsRes.data.map(rowToStudent));
    }
    if (transactionsRes.data) {
      setTransactions(transactionsRes.data.map(rowToTransaction));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // INSERT new student + initial transaction
  const addStudent = async (
    studentData: Omit<Student, 'id' | 'status' | 'dueDate'>
  ): Promise<void> => {
    const dueDate = addOneMonth(studentData.enrollmentDate);

    const { data: newStudent, error } = await supabase
      .from('students')
      .insert({
        name: studentData.name,
        cpf: studentData.cpf,
        phone: studentData.phone,
        plan: studentData.plan,
        payment_method: studentData.paymentMethod,
        enrollment_date: studentData.enrollmentDate,
        due_date: dueDate,
      })
      .select()
      .single();

    if (error || !newStudent) {
      alert('Erro do Banco: ' + (error?.message ?? 'Resposta vazia do servidor'));
      showToast('Erro ao cadastrar aluno.');
      return;
    }

    await supabase.from('transactions').insert({
      student_id: newStudent.id,
      student_name: newStudent.name,
      amount: 100,
      payment_method: newStudent.payment_method,
      date: newStudent.enrollment_date,
      description: 'Mensalidade – Plano Mensal',
    });

    await fetchData();
    showToast('Aluno cadastrado com sucesso!');
  };

  // UPDATE student due_date + INSERT renewal transaction
  const renewStudent = async (
    studentId: string,
    paymentMethod: PaymentMethod
  ): Promise<void> => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const newDueDate = addOneMonth(getTodayISO());

    const { error: updateError } = await supabase
      .from('students')
      .update({ due_date: newDueDate, payment_method: paymentMethod })
      .eq('id', studentId);

    if (updateError) {
      showToast('Erro ao renovar assinatura.');
      return;
    }

    await supabase.from('transactions').insert({
      student_id: studentId,
      student_name: student.name,
      amount: 100,
      payment_method: paymentMethod,
      date: getTodayISO(),
      description: 'Mensalidade – Plano Mensal',
    });

    await fetchData();
    showToast('Assinatura renovada com sucesso!');
  };

  // DELETE student and all their transactions
  const deleteStudent = async (studentId: string): Promise<void> => {
    await supabase.from('transactions').delete().eq('student_id', studentId);
    await supabase.from('students').delete().eq('id', studentId);
    await fetchData();
    showToast('Aluno removido com sucesso!');
  };

  // DELETE a single transaction
  const deleteTransaction = async (transactionId: string): Promise<void> => {
    await supabase.from('transactions').delete().eq('id', transactionId);
    await fetchData();
    showToast('Registro de pagamento apagado com sucesso!');
  };

  return {
    students,
    transactions,
    loading,
    addStudent,
    renewStudent,
    deleteStudent,
    deleteTransaction,
  };
}
