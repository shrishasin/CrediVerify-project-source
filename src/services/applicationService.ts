import { FormData, UploadedFiles } from '@/pages/ApplicationForm';

interface ScoreData {
  total: number; income: number; employment: number; utility: number;
  banking: number; risk: string; status: string; loanAmount: string;
}
const APPLICATION_KEY = 'crediverify_demo_application';
const SCORE_KEY = 'crediverify_demo_score';
const DOCUMENTS_KEY = 'crediverify_demo_documents';

export const saveApplication = async (formData: FormData): Promise<string> => {
  const id = `demo-${Date.now()}`;
  localStorage.setItem(APPLICATION_KEY, JSON.stringify({ id, ...formData, createdAt: new Date().toISOString() }));
  return id;
};

export const saveCreditScore = async (applicationId: string, scores: ScoreData): Promise<void> => {
  localStorage.setItem(SCORE_KEY, JSON.stringify({ applicationId, ...scores, createdAt: new Date().toISOString() }));
};

export const uploadDocuments = async (applicationId: string, uploads: UploadedFiles): Promise<void> => {
  const categories: (keyof UploadedFiles)[] = ['electricityBills', 'waterBills', 'rechargeBills', 'salarySlips'];
  const metadata = categories.flatMap((category) =>
    uploads[category].map(({ file }) => ({
      applicationId, category, name: file.name, type: file.type, size: file.size,
    }))
  );
  localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(metadata));
};

export const getLatestApplication = async () => {
  try { return JSON.parse(localStorage.getItem(APPLICATION_KEY) || 'null'); }
  catch { return null; }
};

export const getLatestCreditScore = async (_applicationId: string) => {
  try { return JSON.parse(localStorage.getItem(SCORE_KEY) || 'null'); }
  catch { return null; }
};
