'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Upload, X, ArrowLeft, ArrowRight, CheckCircle, Eye, Search, Loader2 } from 'lucide-react';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useRouter } from 'next/navigation';
import IssueDetectionOverlay, { DetectedIssue } from '@/components/ai/IssueDetectionOverlay';
import EquipmentRecommendations from '@/components/ai/EquipmentRecommendations';

type Step = 1 | 2 | 3;

// Mock detection data generator based on selected issues
const generateMockDetections = (selectedIssues: string[]): DetectedIssue[] => {
  const issueConfigs: Record<string, Partial<DetectedIssue>> = {
    'Algae buildup': {
      type: 'Algae Buildup',
      severity: 'medium',
      location: 'Pool wall - right side',
      description: 'Green algae growth detected on the pool wall surface. This typically occurs due to inadequate chlorine levels or poor circulation.',
      recommendation: 'Algae treatment + shock treatment',
      estimatedCost: { min: 80, max: 150 },
      boundingBox: { x: 60, y: 30, width: 25, height: 20 }
    },
    'Cloudy water': {
      type: 'Cloudy Water',
      severity: 'medium',
      location: 'Entire pool area',
      description: 'Water clarity issues detected. This could be caused by poor filtration, chemical imbalance, or early algae growth.',
      recommendation: 'Water clarifier + filter cleaning',
      estimatedCost: { min: 40, max: 80 },
      boundingBox: { x: 30, y: 40, width: 40, height: 30 }
    },
    'pH imbalance': {
      type: 'pH Imbalance',
      severity: 'medium',
      location: 'Water chemistry',
      description: 'Water pH levels appear to be outside optimal range (7.2-7.6). This can cause skin irritation and equipment damage.',
      recommendation: 'pH balancing chemicals',
      estimatedCost: { min: 30, max: 60 },
      boundingBox: { x: 45, y: 50, width: 20, height: 15 }
    },
    'Calcium buildup': {
      type: 'Calcium Deposits',
      severity: 'low',
      location: 'Pool edge - waterline',
      description: 'White calcium scale deposits visible along the waterline. Common in areas with hard water.',
      recommendation: 'Scale remover treatment',
      estimatedCost: { min: 50, max: 100 },
      boundingBox: { x: 10, y: 25, width: 30, height: 8 }
    },
    'Equipment malfunction': {
      type: 'Equipment Issue',
      severity: 'high',
      location: 'Pump/Filter area',
      description: 'Potential equipment malfunction detected. May require professional inspection and repair.',
      recommendation: 'Professional equipment inspection',
      estimatedCost: { min: 150, max: 400 },
      boundingBox: { x: 5, y: 70, width: 20, height: 25 }
    },
    'Cracks or leaks': {
      type: 'Crack Detected',
      severity: 'high',
      location: 'Pool floor - bottom left',
      description: 'Visible crack in the pool surface. This could lead to water loss and structural damage if not addressed.',
      recommendation: 'Professional crack repair',
      estimatedCost: { min: 200, max: 500 },
      boundingBox: { x: 15, y: 60, width: 18, height: 12 }
    }
  };

  return selectedIssues.map((issue, index) => {
    const config = issueConfigs[issue] || {};
    // Adjust bounding box positions to avoid overlap
    const adjustedBox = config.boundingBox ? {
      ...config.boundingBox,
      y: Math.min(config.boundingBox.y + (index * 5), 75)
    } : { x: 20 + (index * 15), y: 30 + (index * 10), width: 20, height: 15 };

    return {
      id: `issue-${index}`,
      type: config.type || issue,
      severity: config.severity || 'medium',
      location: config.location || 'Pool area',
      description: config.description || 'Issue detected by AI analysis',
      recommendation: config.recommendation || 'Professional inspection recommended',
      estimatedCost: config.estimatedCost || { min: 50, max: 150 },
      boundingBox: adjustedBox
    } as DetectedIssue;
  });
};

const allIssueKeys = [
  'Algae buildup',
  'Cloudy water',
  'pH imbalance',
  'Calcium buildup',
  'Equipment malfunction',
  'Cracks or leaks'
];

export default function MaintenanceEstimationPage() {
  const t = useTranslations('aiEstimation.maintenance');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const [dimensionUnit, setDimensionUnit] = useState<'metric' | 'imperial'>('metric');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiDetectedIssues, setAiDetectedIssues] = useState<string[]>([]);
  const [poolDetails, setPoolDetails] = useState({
    length: '',
    width: '',
    depth: '',
    type: 'in-ground',
    issues: [] as string[]
  });

  // AI auto-detection: when entering Step 2, simulate analysis
  useEffect(() => {
    if (currentStep === 2 && aiDetectedIssues.length === 0 && !isAnalyzing) {
      setIsAnalyzing(true);
      const timer = setTimeout(() => {
        // Randomly pick 2-4 issues
        const shuffled = [...allIssueKeys].sort(() => Math.random() - 0.5);
        const count = 2 + Math.floor(Math.random() * 3); // 2 to 4
        const picked = shuffled.slice(0, count);
        setAiDetectedIssues(picked);
        setPoolDetails(prev => ({ ...prev, issues: picked }));
        setIsAnalyzing(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, aiDetectedIssues.length, isAnalyzing]);

  // Generate mock detections based on selected issues
  const detectedIssues = useMemo(() => {
    return generateMockDetections(poolDetails.issues);
  }, [poolDetails.issues]);

  // Get currency symbol from translations
  const currencySymbol = tCommon('currencySymbol');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setUploadedFiles([...uploadedFiles, ...newFiles]);

      // Create preview URLs for images
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreviewUrls(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
    setImagePreviewUrls(imagePreviewUrls.filter((_, i) => i !== index));
  };

  // Dimension placeholders and labels based on unit
  const unitLabel = dimensionUnit === 'metric' ? 'm' : 'ft';
  const placeholders = dimensionUnit === 'metric'
    ? { length: '5', width: '10', depth: '1.8' }
    : { length: '16', width: '33', depth: '6' };

  const progress = (currentStep / 3) * 100;

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-pool-blue hover:text-pool-dark font-semibold mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToDashboard')}
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t('title')}</h1>
          <p className="text-slate-600">{t('description')}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">{t('step')} {currentStep} {t('of')} 3</span>
            <span className="text-sm text-slate-600">{Math.round(progress)}% {t('complete')}</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-primary"
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-md p-8">
          {/* Step 1: Upload Photos */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('uploadTitle')}</h2>
                <p className="text-slate-600">{t('uploadDesc')}</p>
              </div>

              {/* Upload Area */}
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-pool-blue transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-700 font-semibold mb-1">{t('uploadClick')}</p>
                  <p className="text-sm text-slate-500">{t('uploadFileTypes')}</p>
                </label>
              </div>

              {/* Uploaded Files with Preview */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-3">
                  <p className="font-semibold text-slate-900">{uploadedFiles.length} {t('filesUploaded')}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="relative group">
                        {imagePreviewUrls[index] && (
                          <img
                            src={imagePreviewUrls[index]}
                            alt={file.name}
                            className="w-full h-32 object-cover rounded-lg border border-slate-200"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                          <button
                            onClick={() => removeFile(index)}
                            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 truncate">{file.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Pool Details */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('poolDetails')}</h2>
                <p className="text-slate-600">{t('poolDetailsDesc')}</p>
              </div>

              {/* Unit Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-700">{t('dimensionUnit')}:</span>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setDimensionUnit('metric')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      dimensionUnit === 'metric'
                        ? 'bg-pool-blue text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t('meters')}
                  </button>
                  <button
                    onClick={() => setDimensionUnit('imperial')}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                      dimensionUnit === 'imperial'
                        ? 'bg-pool-blue text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t('feet')}
                  </button>
                </div>
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t('length')} ({unitLabel})</label>
                  <input
                    type="number"
                    value={poolDetails.length}
                    onChange={(e) => setPoolDetails({ ...poolDetails, length: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                    placeholder={placeholders.length}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t('width')} ({unitLabel})</label>
                  <input
                    type="number"
                    value={poolDetails.width}
                    onChange={(e) => setPoolDetails({ ...poolDetails, width: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                    placeholder={placeholders.width}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t('depth')} ({unitLabel})</label>
                  <input
                    type="number"
                    value={poolDetails.depth}
                    onChange={(e) => setPoolDetails({ ...poolDetails, depth: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pool-blue focus:border-transparent outline-none"
                    placeholder={placeholders.depth}
                  />
                </div>
              </div>

              {/* Pool Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('poolType')}</label>
                <div className="grid grid-cols-2 gap-3">
                  {['in-ground', 'above-ground'].map(type => (
                    <button
                      key={type}
                      onClick={() => setPoolDetails({ ...poolDetails, type })}
                      className={`p-4 rounded-lg border-2 font-semibold capitalize transition-all ${
                        poolDetails.type === type
                          ? 'border-pool-blue bg-pool-blue/5 text-pool-blue'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Detected Issues (read-only) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">{t('aiDetectedIssues')}</label>
                {isAnalyzing ? (
                  <div className="flex items-center gap-3 p-6 bg-blue-50 rounded-lg border border-blue-200">
                    <Loader2 className="w-6 h-6 text-pool-blue animate-spin" />
                    <div>
                      <p className="font-semibold text-slate-900">{t('analyzingPhotos')}</p>
                      <p className="text-sm text-slate-600">AI is analyzing your pool photos for issues...</p>
                    </div>
                  </div>
                ) : aiDetectedIssues.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {aiDetectedIssues.map(issue => (
                      <div
                        key={issue}
                        className="flex items-center gap-3 p-3 rounded-lg border border-green-200 bg-green-50"
                      >
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-slate-900 font-medium">{issue}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">{t('noIssues')}</p>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 3: Results */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{t('analysisComplete')}</h2>
                <p className="text-slate-600">{t('healthReportDesc')}</p>
              </div>

              {/* Health Score */}
              <div className="bg-gradient-to-br from-pool-blue to-pool-cyan rounded-xl p-6 text-white text-center">
                <p className="text-sm font-semibold mb-2">{t('healthScore')}</p>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="text-5xl font-bold mb-2"
                >
                  {Math.max(100 - (detectedIssues.length * 10) - (detectedIssues.filter(i => i.severity === 'high').length * 8), 45)}
                </motion.p>
                <p className="text-white/90">
                  {detectedIssues.length === 0 ? 'Good' :
                   detectedIssues.some(i => i.severity === 'high') ? 'Needs Immediate Attention' :
                   t('fairStatus')}
                </p>
              </div>

              {/* Visual Issue Detection */}
              {imagePreviewUrls.length > 0 && detectedIssues.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Eye className="w-5 h-5 text-pool-blue" />
                    <h3 className="text-lg font-bold text-slate-900">{t('issuesDetected')}</h3>
                  </div>
                  <IssueDetectionOverlay
                    imageUrl={imagePreviewUrls[0]}
                    detectedIssues={detectedIssues}
                    currencySymbol={currencySymbol}
                  />
                </div>
              )}

              {/* Severity-only issue summary (no costs) */}
              {detectedIssues.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{t('issuesDetected')}</h3>
                  <div className="space-y-2">
                    {detectedIssues.map((issue, index) => (
                      <div
                        key={issue.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border ${
                          issue.severity === 'high' ? 'bg-red-50 border-red-200' :
                          issue.severity === 'medium' ? 'bg-yellow-50 border-yellow-200' :
                          'bg-green-50 border-green-200'
                        }`}
                      >
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                          issue.severity === 'high' ? 'bg-red-500' :
                          issue.severity === 'medium' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}>
                          {index + 1}
                        </span>
                        <div className="flex-1">
                          <span className="text-slate-900 font-medium">{issue.type}</span>
                          <span className="text-slate-500 text-sm ml-2">- {issue.location}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                          issue.severity === 'high' ? 'bg-red-100 text-red-700' :
                          issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {issue.severity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No issues */}
              {detectedIssues.length === 0 && (
                <div className="text-center py-8 bg-green-50 rounded-xl">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-green-700 font-semibold">No issues detected!</p>
                  <p className="text-green-600 text-sm">Your pool appears to be in good condition.</p>
                </div>
              )}

              {/* Equipment Recommendations */}
              {detectedIssues.length > 0 && (
                <EquipmentRecommendations
                  detectedIssues={poolDetails.issues}
                  poolType={poolDetails.type as 'in-ground' | 'above-ground'}
                  currencySymbol={currencySymbol}
                  maxItems={3}
                />
              )}
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
            {currentStep > 1 && (
              <motion.button
                whileHover={{ x: -4 }}
                onClick={() => setCurrentStep((currentStep - 1) as Step)}
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                {tCommon('back')}
              </motion.button>
            )}

            {currentStep < 3 ? (
              <motion.button
                whileHover={{ x: 4 }}
                onClick={() => setCurrentStep((currentStep + 1) as Step)}
                disabled={currentStep === 1 && uploadedFiles.length === 0}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                {tCommon('continue')}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            ) : (
              <div className="flex flex-wrap gap-3 ml-auto">
                <Link href="/find-providers?serviceType=maintenance">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-primary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Search className="w-4 h-4" />
                    {t('findMaintenanceProviders')}
                  </motion.button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
