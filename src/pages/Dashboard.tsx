import { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, RefreshCw, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { FormData, UploadedFiles } from './ApplicationForm';
import { UploadedFile } from '@/components/FileUploadBox';
import { saveCreditScore, getLatestApplication } from '@/services/applicationService';
import jsPDF from 'jspdf';

interface DashboardProps {
  formData: FormData | null;
  uploadedFiles: UploadedFiles | null;
}

const calcScore = (data: FormData | null) => {
  if (!data) return { total: 660, income: 100, employment: 90, utility: 180, banking: 50 };

  // Income Score (I): max 150
  let income = 80;
  if (data.income === '50k-1l') income = 100;
  else if (data.income === '1l-3l') income = 120;
  else if (data.income === '3l-5l') income = 135;
  else if (data.income === 'above5l') income = 150;

  // Employment Score (E): max 150
  let employment = 50; // unemployed default
  if (data.employment === 'student') employment = 70;
  else if (data.employment === 'daily') employment = 90;
  else if (data.employment === 'self') employment = 110;
  else if (data.employment === 'private') employment = 150;

  // Utility Behaviour Score (U): max 220
  // Count "regular" vs "irregular" vs "none" across electricity, water, recharge
  const bills = [data.electricity, data.water, data.recharge];
  const regularCount = bills.filter(b => b === 'regular').length;
  const irregularCount = bills.filter(b => b === 'irregular').length;
  let utility = 70; // frequent delays default
  if (regularCount === 3) utility = 220; // all on time
  else if (regularCount >= 2 && irregularCount <= 1) utility = 180; // 1-2 late
  else if (irregularCount >= 2) utility = 130; // 3-4 late

  // Banking Activity Score (B): max 80
  // Evaluate from savings, bankYears, loans answers
  const hasActiveBanking = data.savings === 'yes' && parseInt(data.bankYears) >= 3;
  const hasModerateBanking = data.savings === 'yes' || parseInt(data.bankYears) >= 1;
  let banking = 30; // low activity
  if (hasActiveBanking && data.loans === 'yes') banking = 80; // active
  else if (hasModerateBanking) banking = 50; // moderate

  // BehaviourScore = I + E + U + B (max 600 = 150+130+220+80 capped)
  const behaviourScore = Math.min(600, income + employment + utility + banking);
  const total = 300 + behaviourScore;
  return { total, income, employment, utility, banking };
};

// Score is already in 300-900 range
const toDisplayScore = (score: number) => Math.min(900, Math.max(300, score));

interface SchemeRecommendation {
  nameKey: string;
  status: 'approved' | 'conditional' | 'rejected';
}

const getSchemeRecommendations = (displayScore: number): SchemeRecommendation[] => {
  if (displayScore >= 750) {
    return [
      { nameKey: 'scheme.pmmy.name', status: 'approved' },
      { nameKey: 'scheme.pmjdy.name', status: 'approved' },
      { nameKey: 'scheme.mudra.name', status: 'approved' },
      { nameKey: 'scheme.standup.name', status: 'approved' },
      { nameKey: 'scheme.pmegp.name', status: 'approved' },
      { nameKey: 'scheme.pmay.name', status: 'approved' },
      { nameKey: 'scheme.kcc.name', status: 'approved' },
      { nameKey: 'scheme.edu_nbcfdc.name', status: 'approved' },
      { nameKey: 'scheme.ambedkar.name', status: 'approved' },
      { nameKey: 'scheme.cegs_sc.name', status: 'approved' },
      { nameKey: 'scheme.entre_nbcfdc.name', status: 'approved' },
      { nameKey: 'scheme.nsfdc.name', status: 'approved' },
      { nameKey: 'scheme.nskfdc.name', status: 'approved' },
      { nameKey: 'scheme.daysrlm.name', status: 'approved' },
    ];
  } else if (displayScore >= 650) {
    return [
      { nameKey: 'scheme.pmmy.name', status: 'approved' },
      { nameKey: 'scheme.pmjdy.name', status: 'approved' },
      { nameKey: 'scheme.mudra.name', status: 'approved' },
      { nameKey: 'scheme.standup.name', status: 'approved' },
      { nameKey: 'scheme.pmegp.name', status: 'approved' },
      { nameKey: 'scheme.pmay.name', status: 'approved' },
      { nameKey: 'scheme.kcc.name', status: 'approved' },
      { nameKey: 'scheme.edu_nbcfdc.name', status: 'approved' },
      { nameKey: 'scheme.cegs_sc.name', status: 'approved' },
      { nameKey: 'scheme.nsfdc.name', status: 'conditional' },
      { nameKey: 'scheme.entre_nbcfdc.name', status: 'conditional' },
      { nameKey: 'scheme.ambedkar.name', status: 'conditional' },
    ];
  } else if (displayScore >= 550) {
    return [
      { nameKey: 'scheme.pmjdy.name', status: 'approved' },
      { nameKey: 'scheme.mudra.name', status: 'conditional' },
      { nameKey: 'scheme.pmegp.name', status: 'conditional' },
      { nameKey: 'scheme.daysrlm.name', status: 'conditional' },
      { nameKey: 'scheme.pmay.name', status: 'conditional' },
      { nameKey: 'scheme.nsfdc.name', status: 'conditional' },
      { nameKey: 'scheme.nskfdc.name', status: 'conditional' },
      { nameKey: 'scheme.kcc.name', status: 'rejected' },
    ];
  } else {
    return [
      { nameKey: 'scheme.pmjdy.name', status: 'conditional' },
      { nameKey: 'scheme.daysrlm.name', status: 'conditional' },
      { nameKey: 'scheme.pmmy.name', status: 'rejected' },
      { nameKey: 'scheme.mudra.name', status: 'rejected' },
      { nameKey: 'scheme.standup.name', status: 'rejected' },
      { nameKey: 'scheme.pmegp.name', status: 'rejected' },
    ];
  }
};

const statusIcon = {
  approved: { Icon: CheckCircle, cls: 'text-[hsl(var(--success))]', bg: 'bg-[hsl(var(--success)/0.1)]', border: 'border-[hsl(var(--success)/0.3)]' },
  conditional: { Icon: AlertTriangle, cls: 'text-[hsl(var(--warning))]', bg: 'bg-[hsl(var(--warning)/0.1)]', border: 'border-[hsl(var(--warning)/0.3)]' },
  rejected: { Icon: XCircle, cls: 'text-[hsl(var(--destructive))]', bg: 'bg-[hsl(var(--destructive)/0.1)]', border: 'border-[hsl(var(--destructive)/0.3)]' },
};

const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwjNhFKxK1hZ8225R6A7lH7lpuNfandewt0qjVjydnmYhmbjWONEoz17DuDpf4cWeoqPA/exec';

const Dashboard = ({ formData, uploadedFiles }: DashboardProps) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [animatedScore, setAnimatedScore] = useState(0);

  const scores = calcScore(formData);
  const displayScore = toDisplayScore(scores.total);
  const status = displayScore >= 750 ? 'approved' : displayScore >= 650 ? 'conditional' : displayScore >= 550 ? 'review' : 'rejected';
  const risk = displayScore >= 750 ? 'low' : displayScore >= 650 ? 'medium' : displayScore >= 550 ? 'medium' : 'high';
  const loanAmount = displayScore >= 750 ? '₹2,00,000 – ₹5,00,000' : displayScore >= 650 ? '₹1,00,000 – ₹2,00,000' : displayScore >= 550 ? '₹25,000 – ₹1,00,000' : '₹0 (Not Eligible)';
  const schemeRecs = getSchemeRecommendations(displayScore);

  const readFileAsDataURL = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const downloadSummary = useCallback(async () => {
    const doc = new jsPDF();
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    let y = 20;

    const addTitle = (text: string) => {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(33, 37, 41);
      doc.text(text, pageW / 2, y, { align: 'center' });
      y += 10;
    };

    const addSection = (title: string) => {
      if (y > 260) { doc.addPage(); y = 20; }
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(44, 62, 80);
      doc.text(title, 14, y);
      y += 2;
      doc.setDrawColor(52, 152, 219);
      doc.setLineWidth(0.5);
      doc.line(14, y, pageW - 14, y);
      y += 7;
    };

    const addRow = (label: string, value: string) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(100, 100, 100);
      doc.text(label, 14, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(33, 37, 41);
      doc.text(value || 'N/A', 80, y);
      y += 7;
    };

    // Header
    addTitle('Credit Score Summary Report');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(130, 130, 130);
    doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, pageW / 2, y, { align: 'center' });
    y += 12;

    // Personal Details
    addSection(t('step.personal'));
    if (formData) {
      addRow(t('form.fullname'), formData.fullName);
      addRow(t('form.age'), formData.age);
      addRow(t('form.mobile'), formData.mobile);
      addRow(t('form.address'), formData.address);
      addRow(t('form.aadhaar'), formData.aadhaar);
    }

    // Employment & Income
    addSection(t('step.income'));
    if (formData) {
      addRow(t('form.income'), formData.income);
      addRow(t('form.employment'), formData.employment === 'other' ? formData.employmentOther : formData.employment);
      addRow(t('form.experience'), formData.experience + ' years');
    }

    // Utility
    addSection(t('step.utility'));
    if (formData) {
      addRow(t('form.electricity'), formData.electricity);
      addRow(t('form.water'), formData.water);
      addRow(t('form.recharge'), formData.recharge);
    }

    // Banking & Debt
    addSection(t('step.banking'));
    if (formData) {
      addRow(t('form.savings'), formData.savings);
      addRow(t('form.bankyears'), formData.bankYears + ' years');
      addRow(t('form.loans'), formData.loans);
      if (formData.loans === 'yes') addRow(t('form.emi'), formData.emi);
    }

    // Credit Score
    y += 4;
    addSection(t('dash.title'));
    addRow('Credit Score', `${displayScore} / 900`);
    addRow(t('dash.risk'), risk === 'low' ? t('dash.low') : risk === 'medium' ? t('dash.medium') : t('dash.high'));
    addRow('Status', status === 'approved' ? t('dash.approved') : status === 'conditional' ? t('dash.conditional') : t('dash.rejected'));
    addRow(t('dash.loan'), loanAmount);

    // Status Badge
    y += 2;
    const badgeColor = status === 'approved' ? [39, 174, 96] : status === 'conditional' ? [241, 196, 15] : status === 'review' ? [52, 152, 219] : [231, 76, 60];
    doc.setFillColor(badgeColor[0], badgeColor[1], badgeColor[2]);
    doc.roundedRect(pageW / 2 - 30, y - 4, 60, 10, 3, 3, 'F');
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    const badgeText = status === 'approved' ? '✓ EXCELLENT' : status === 'conditional' ? '⚠ GOOD' : status === 'review' ? '⏳ UNDER REVIEW' : '✗ REJECTED';
    doc.text(badgeText, pageW / 2, y + 2, { align: 'center' });
    y += 14;

    // Score Breakdown
    addSection(t('dash.breakdown'));
    const breakdownItems = [
      { label: t('dash.income'), score: scores.income, max: 150 },
      { label: t('dash.employment'), score: scores.employment, max: 150 },
      { label: t('dash.utility'), score: scores.utility, max: 220 },
      { label: t('dash.banking'), score: scores.banking, max: 80 },
    ];
    breakdownItems.forEach(item => addRow(item.label, `${item.score} / ${item.max}`));

    // Scheme Recommendations
    y += 4;
    addSection(t('dash.schemes'));
    schemeRecs.forEach(scheme => {
      const label = scheme.status === 'approved' ? '✓ ' + t('dash.approved') : scheme.status === 'conditional' ? '⚠ ' + t('dash.conditional') : '✗ ' + t('dash.rejected');
      addRow(t(scheme.nameKey), label);
    });

    // Attached Documents
    if (uploadedFiles) {
      const docSections: { title: string; files: { file: File; preview: string | null }[] }[] = [
        { title: 'Electricity Bill Records', files: uploadedFiles.electricityBills },
        { title: 'Water Bill Records', files: uploadedFiles.waterBills },
        { title: 'Mobile Recharge / Bill Records', files: uploadedFiles.rechargeBills },
        { title: 'Payment Slip / Salary Proof', files: uploadedFiles.salarySlips },
      ];

      for (const section of docSections) {
        const imageFiles = section.files.filter(f => f.file.type.startsWith('image/'));
        if (imageFiles.length === 0) continue;

        doc.addPage();
        y = 20;
        addSection(`📎 ${section.title}`);

        for (const uf of imageFiles) {
          try {
            const dataUrl = await readFileAsDataURL(uf.file);
            const imgProps = doc.getImageProperties(dataUrl);
            const maxW = pageW - 28;
            const maxH = pageH - y - 20;
            let imgW = maxW;
            let imgH = (imgProps.height / imgProps.width) * imgW;
            if (imgH > maxH) {
              imgH = maxH;
              imgW = (imgProps.width / imgProps.height) * imgH;
            }
            if (y + imgH > pageH - 15) {
              doc.addPage();
              y = 20;
            }
            doc.addImage(dataUrl, 'JPEG', 14, y, imgW, imgH);
            y += imgH + 5;
            doc.setFontSize(8);
            doc.setTextColor(130, 130, 130);
            doc.text(uf.file.name, 14, y);
            y += 8;
          } catch {
            // skip unreadable files
          }
        }
      }
    }

    const fileName = `Credit_Summary_${formData?.fullName?.replace(/\s+/g, '_') || 'Report'}.pdf`;
    doc.save(fileName);
  }, [formData, uploadedFiles, displayScore, status, risk, loanAmount, scores, schemeRecs, t]);

  // Save credit score and send to Google Sheets on mount
  useEffect(() => {
    if (formData) {
      // Save credit score to backend
      const saveScore = async () => {
        try {
          const app = await getLatestApplication();
          if (app) {
            await saveCreditScore(app.id, {
              total: displayScore,
              income: scores.income,
              employment: scores.employment,
              utility: scores.utility,
              banking: scores.banking,
              risk,
              status,
              loanAmount,
            });
          }
        } catch (err) {
          console.error('Failed to save credit score:', err);
        }
      };
      saveScore();

      // Google Sheets sync
      const enrichedData = {
        fullName: formData.fullName,
        age: formData.age,
        mobile: formData.mobile,
        address: formData.address,
        aadhaar: formData.aadhaar,
        incomeRange: formData.income,
        employmentStatus: formData.employment === 'other' ? formData.employmentOther : formData.employment,
        workExperience: formData.experience,
        electricityStatus: formData.electricity,
        waterGasStatus: formData.water,
        rechargeConsistency: formData.recharge,
        billLink: '',
        hasSavings: formData.savings === 'yes' ? 'Yes' : 'No',
        yearsWithBank: formData.bankYears,
        hasLoans: formData.loans === 'yes' ? 'Yes' : 'No',
        emiRange: formData.emi,
        creditScore: displayScore,
        riskLevel: risk === 'low' ? 'Low Risk' : risk === 'medium' ? 'Medium Risk' : 'High Risk',
        loanAmount,
      };

      fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enrichedData),
      }).catch(err => console.error('Google Sheets sync error:', err));
    }
  }, [formData]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      let start = 0;
      const end = displayScore;
      const duration = 1500;
      const stepTime = duration / end;
      const interval = setInterval(() => {
        start += 3;
        if (start > end) start = end;
        setAnimatedScore(start);
        if (start >= end) clearInterval(interval);
      }, stepTime);
      return () => clearInterval(interval);
    }
  }, [loading, displayScore]);

  const statusConfig: Record<string, { label: string; emoji: string; colorCls: string }> = {
    approved: { label: t('dash.approved'), emoji: '✅', colorCls: 'text-success' },
    conditional: { label: t('dash.conditional'), emoji: '🟡', colorCls: 'text-warning' },
    review: { label: t('dash.review') || 'Under Review', emoji: '⏳', colorCls: 'text-primary' },
    rejected: { label: t('dash.rejected'), emoji: '❌', colorCls: 'text-destructive' },
  };

  const riskConfig: Record<string, { label: string; colorCls: string }> = {
    low: { label: t('dash.low'), colorCls: 'bg-success/20 text-success' },
    medium: { label: t('dash.medium'), colorCls: 'bg-warning/20 text-warning' },
    high: { label: t('dash.high'), colorCls: 'bg-destructive/20 text-destructive' },
  };

  const circumference = 2 * Math.PI * 45;
  const progress = (animatedScore - 300) / 600;
  const offset = circumference - progress * circumference;
  const scoreColor = displayScore >= 750 ? 'hsl(145, 63%, 42%)' : displayScore >= 650 ? 'hsl(38, 92%, 50%)' : displayScore >= 550 ? 'hsl(200, 70%, 50%)' : 'hsl(0, 72%, 55%)';

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center gap-4">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
          <RefreshCw size={40} className="text-primary" />
        </motion.div>
        <p className="text-muted-foreground font-medium">{t('step.submit')}...</p>
      </div>
    );
  }

  const breakdownItems = [
    { label: t('dash.income'), score: scores.income, max: 150 },
    { label: t('dash.employment'), score: scores.employment, max: 150 },
    { label: t('dash.utility'), score: scores.utility, max: 220 },
    { label: t('dash.banking'), score: scores.banking, max: 80 },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-8">
      <div className="container mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-foreground text-center mb-10"
        >
          {t('dash.title')}
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Score Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card glow p-8 flex flex-col items-center"
          >
            <div className="relative w-40 h-40 mb-6">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(215, 20%, 85%)" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="45" fill="none"
                  stroke={scoreColor}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-foreground">{animatedScore}</span>
                <span className="text-xs text-muted-foreground">/900</span>
              </div>
            </div>

            <div className={`text-xl font-bold ${statusConfig[status].colorCls} mb-2`}>
              {statusConfig[status].emoji} {statusConfig[status].label}
            </div>
            <span className={`px-4 py-1.5 rounded-full text-xs font-semibold ${riskConfig[risk].colorCls}`}>
              {t('dash.risk')}: {riskConfig[risk].label}
            </span>
            <div className="mt-4 text-center">
              <p className="text-xs text-muted-foreground">{t('dash.loan')}</p>
              <p className="text-2xl font-bold text-foreground">{loanAmount}</p>
            </div>
          </motion.div>

          {/* Breakdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">{t('dash.breakdown')}</h3>
            <div className="space-y-5">
              {breakdownItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-semibold text-foreground">{item.score}/{item.max}</span>
                  </div>
                  <div className="h-2.5 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.score / item.max) * 100}%` }}
                      transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recommended Schemes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <h3 className="text-xl font-bold text-foreground text-center mb-6">{t('dash.schemes')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {schemeRecs.map((scheme, i) => {
              const cfg = statusIcon[scheme.status];
              const Icon = cfg.Icon;
              return (
                <motion.div
                  key={scheme.nameKey}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.05 }}
                  onClick={() => navigate(`/schemes?expand=${scheme.nameKey.split('.')[1]}`)}
                  className={`relative cursor-pointer rounded-2xl border-2 ${cfg.border} ${cfg.bg} p-4 flex items-center gap-3 hover:shadow-md transition-shadow overflow-hidden`}
                >
                  {/* Indian flag gradient at top */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(30,100%,50%)] via-[hsl(0,0%,100%)] to-[hsl(120,60%,40%)]" />
                  <Icon className={`${cfg.cls} shrink-0`} size={20} />
                  <div>
                    <p className="font-semibold text-foreground text-sm">{t(scheme.nameKey)}</p>
                    <p className={`text-xs font-medium ${cfg.cls} mt-0.5`}>
                      {scheme.status === 'approved' ? t('dash.approved') : scheme.status === 'conditional' ? t('dash.conditional') : t('dash.rejected')}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-4 justify-center mt-8"
        >
          <button onClick={downloadSummary} className="gradient-btn flex items-center gap-2 px-6 py-3">
            <Download size={18} /> {t('dash.download')}
          </button>
          <button
            onClick={() => navigate('/schemes')}
            className="glass-card-hover px-6 py-3 font-semibold text-foreground"
          >
            {t('dash.viewSchemes')}
          </button>
          <button
            onClick={() => navigate('/application')}
            className="glass-card-hover px-6 py-3 font-semibold text-foreground"
          >
            {t('dash.newapp')}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
