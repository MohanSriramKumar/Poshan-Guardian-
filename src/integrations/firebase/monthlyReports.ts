import {
  addDoc,
  collection,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { firebaseDb } from "@/integrations/firebase/client";

export interface MonthlyReport {
  id: string;
  awwUserId: string;
  awwName: string;
  category: string;
  description: string;
  photoUrls: string[];
  reportMonth: number;
  reportYear: number;
  status: "pending" | "accepted" | "rejected";
  score: number;
  reviewerId?: string | null;
  reviewerName?: string;
  reviewerNotes?: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateMonthlyReportInput {
  awwUserId: string;
  awwName: string;
  category: string;
  description: string;
  evidenceText?: string;
  reportMonth: number;
  reportYear: number;
}

interface ReviewMonthlyReportInput {
  id: string;
  reviewerId: string;
  reviewerName: string;
  status: "accepted" | "rejected";
  reviewerNotes: string;
  score: number;
}

function sortNewestFirst(reports: MonthlyReport[]) {
  return [...reports].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listMonthlyReportsForUser(userId: string, reportMonth: number, reportYear: number) {
  const reportsQuery = query(
    collection(firebaseDb, "monthlyReports"),
    where("awwUserId", "==", userId),
    where("reportMonth", "==", reportMonth),
    where("reportYear", "==", reportYear),
  );

  const snapshot = await getDocs(reportsQuery);
  const reports = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as MonthlyReport[];

  return sortNewestFirst(reports);
}

export async function listMonthlyReports(reportMonth: number, reportYear: number) {
  const reportsQuery = query(
    collection(firebaseDb, "monthlyReports"),
    where("reportMonth", "==", reportMonth),
    where("reportYear", "==", reportYear),
  );

  const snapshot = await getDocs(reportsQuery);
  const reports = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as MonthlyReport[];

  return sortNewestFirst(reports);
}

export async function createMonthlyReport(input: CreateMonthlyReportInput) {
  const timestamp = new Date().toISOString();

  await addDoc(collection(firebaseDb, "monthlyReports"), {
    awwUserId: input.awwUserId,
    awwName: input.awwName,
    category: input.category,
    description: input.description,
    photoUrls: [],
    evidenceText: input.evidenceText ?? "",
    reportMonth: input.reportMonth,
    reportYear: input.reportYear,
    status: "pending",
    score: 0,
    reviewerId: null,
    reviewerName: "",
    reviewerNotes: "",
    createdAt: timestamp,
    updatedAt: timestamp,
  });
}

export async function reviewMonthlyReport(input: ReviewMonthlyReportInput) {
  await updateDoc(doc(firebaseDb, "monthlyReports", input.id), {
    reviewerId: input.reviewerId,
    reviewerName: input.reviewerName,
    reviewerNotes: input.reviewerNotes,
    score: input.status === "accepted" ? input.score : 0,
    status: input.status,
    updatedAt: new Date().toISOString(),
  });
}
