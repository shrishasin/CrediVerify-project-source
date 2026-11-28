import { supabase } from '@/integrations/supabase/client';
import { FormData, UploadedFiles } from '@/pages/ApplicationForm';
import { UploadedFile } from '@/components/FileUploadBox';

interface ScoreData {
  total: number;
  income: number;
  employment: number;
  utility: number;
  banking: number;
  risk: string;
  status: string;
  loanAmount: string;
}

export const saveApplication = async (formData: FormData): Promise<string> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase.from('applications').insert({
    user_id: user.id,
    full_name: formData.fullName,
    age: formData.age,
    address: formData.address,
    aadhaar: formData.aadhaar,
    mobile: formData.mobile,
    income: formData.income,
    employment: formData.employment,
    employment_other: formData.employmentOther,
    experience: formData.experience,
    electricity: formData.electricity,
    water: formData.water,
    recharge: formData.recharge,
    savings: formData.savings,
    bank_years: formData.bankYears,
    loans: formData.loans,
    emi: formData.emi,
  }).select('id').single();

  if (error) throw error;
  return data.id;
};

export const saveCreditScore = async (applicationId: string, scores: ScoreData) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { error } = await supabase.from('credit_scores').insert({
    user_id: user.id,
    application_id: applicationId,
    total_score: scores.total,
    income_score: scores.income,
    employment_score: scores.employment,
    utility_score: scores.utility,
    banking_score: scores.banking,
    risk_level: scores.risk,
    status: scores.status,
    loan_amount: scores.loanAmount,
  });

  if (error) throw error;
};

export const uploadDocuments = async (applicationId: string, uploads: UploadedFiles) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const categories: { key: keyof UploadedFiles; label: string }[] = [
    { key: 'electricityBills', label: 'electricity' },
    { key: 'waterBills', label: 'water' },
    { key: 'rechargeBills', label: 'recharge' },
    { key: 'salarySlips', label: 'salary' },
  ];

  for (const cat of categories) {
    for (const uf of uploads[cat.key]) {
      const filePath = `${user.id}/${applicationId}/${cat.label}/${Date.now()}_${uf.file.name}`;
      
      const { error: uploadError } = await supabase.storage
        .from('application-docs')
        .upload(filePath, uf.file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        continue;
      }

      await supabase.from('application_documents').insert({
        user_id: user.id,
        application_id: applicationId,
        category: cat.label,
        file_name: uf.file.name,
        file_path: filePath,
        file_type: uf.file.type,
      });
    }
  }
};

export const getLatestApplication = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from('applications')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  return data;
};

export const getLatestCreditScore = async (applicationId: string) => {
  const { data } = await supabase
    .from('credit_scores')
    .select('*')
    .eq('application_id', applicationId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  return data;
};
