import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import { firebaseDb } from "@/integrations/firebase/client";

export interface ChildRecord {
  id: string;
  name: string;
  age: string;
  gender: "M" | "F";
  weight: string;
  height: string;
  guardianName: string;
  mobileNo: string;
  address: string;
  status: "Normal" | "Moderate" | "Severe";
  awwUserId: string;
  createdAt: string;
}

interface CreateChildInput {
  name: string;
  age: string;
  gender: "M" | "F";
  weight: string;
  height: string;
  guardianName: string;
  mobileNo: string;
  address: string;
  awwUserId: string;
}

export async function createChild(input: CreateChildInput) {
  await addDoc(collection(firebaseDb, "children"), {
    ...input,
    status: "Normal",
    createdAt: new Date().toISOString(),
  });
}

export async function listChildrenByAww(awwUserId: string) {
  const childrenQuery = query(collection(firebaseDb, "children"), where("awwUserId", "==", awwUserId));
  const snapshot = await getDocs(childrenQuery);
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as ChildRecord)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listChildrenForParent(parentPhoneNumber: string) {
  const normalized = parentPhoneNumber.replace(/\D/g, "").slice(-10);
  const childrenQuery = query(collection(firebaseDb, "children"), where("mobileNo", "==", normalized));
  const snapshot = await getDocs(childrenQuery);
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as ChildRecord)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listAllChildren() {
  const snapshot = await getDocs(collection(firebaseDb, "children"));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as ChildRecord)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
