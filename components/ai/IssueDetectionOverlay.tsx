'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, AlertCircle, Info } from 'lucide-react';

export interface DetectedIssue {
  id: string;
  type: string;
  severity: 'high' | 'medium' | 'low';
  location: string;
  description: string;
  recommendation: string;
  estimatedCost: {
    min: number;
    max: number;
  };
  boundingBox: {
    x: number; // percentage from left
    y: number; // percentage from top
    width: number; // percentage of image width
    height: number; // percentage of image height
  };
}

interface IssueDetectionOverlayProps {
  imageUrl: string;
  detectedIssues: DetectedIssue[];
  currencySymbol?: string;
}

const severityConfig = {
  high: {
    color: 'bg-red-500',
    borderColor: 'border-red-500',
    textColor: 'text-red-600',
    bgColor: 'bg-red-50',
    icon: AlertTriangle,
    label: 'High Severity'
  },
  medium: {
    color: 'bg-yellow-500',
    borderColor: 'border-yellow-500',
    textColor: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    icon: AlertCircle,
    label: 'Medium Severity'
  },
  low: {
    color: 'bg-green-500',
    borderColor: 'border-green-500',
    textColor: 'text-green-600',
    bgColor: 'bg-green-50',
    icon: Info,
    label: 'Low Severity'
  }
};

export default function IssueDetectionOverlay({
  imageUrl,
  detectedIssues,
  currencySymbol = '€'
}: IssueDetectionOverlayProps) {
  const [selectedIssue, setSelectedIssue] = useState<DetectedIssue | null>(null);
  const [hoveredIssue, setHoveredIssue] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* Image with Overlay */}
      <div className="relative rounded-xl overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt="Pool analysis"
          className="w-full h-auto"
        />

        {/* Bounding Boxes */}
        {detectedIssues.map((issue, index) => {
          const config = severityConfig[issue.severity];
          const isHovered = hoveredIssue === issue.id;
          const isSelected = selectedIssue?.id === issue.id;

          return (
            <div key={issue.id}>
              {/* Bounding Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: isHovered || isSelected ? 1.02 : 1,
                }}
                className={`absolute border-2 ${config.borderColor} rounded-lg cursor-pointer transition-all duration-200 ${
                  isHovered || isSelected ? 'shadow-lg' : ''
                }`}
                style={{
                  left: `${issue.boundingBox.x}%`,
                  top: `${issue.boundingBox.y}%`,
                  width: `${issue.boundingBox.width}%`,
                  height: `${issue.boundingBox.height}%`,
                  backgroundColor: isHovered || isSelected
                    ? `${config.color.replace('bg-', 'rgba(').replace('-500', ', 0.2)')}`
                    : 'transparent'
                }}
                onClick={() => setSelectedIssue(issue)}
                onMouseEnter={() => setHoveredIssue(issue.id)}
                onMouseLeave={() => setHoveredIssue(null)}
              >
                {/* Corner Markers */}
                <div className={`absolute -top-1 -left-1 w-3 h-3 ${config.color} rounded-full`} />
                <div className={`absolute -top-1 -right-1 w-3 h-3 ${config.color} rounded-full`} />
                <div className={`absolute -bottom-1 -left-1 w-3 h-3 ${config.color} rounded-full`} />
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${config.color} rounded-full`} />
              </motion.div>

              {/* Issue Number Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`absolute ${config.color} text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shadow-lg cursor-pointer`}
                style={{
                  left: `${issue.boundingBox.x}%`,
                  top: `${issue.boundingBox.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onClick={() => setSelectedIssue(issue)}
                onMouseEnter={() => setHoveredIssue(issue.id)}
                onMouseLeave={() => setHoveredIssue(null)}
              >
                {index + 1}
              </motion.div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-slate-600">High</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="text-slate-600">Medium</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-slate-600">Low</span>
            </div>
          </div>
        </div>
      </div>

      {/* Issues List */}
      <div className="space-y-2">
        {detectedIssues.map((issue, index) => {
          const config = severityConfig[issue.severity];
          const Icon = config.icon;
          const isSelected = selectedIssue?.id === issue.id;

          return (
            <motion.div
              key={issue.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected
                  ? `${config.bgColor} ${config.borderColor}`
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
              onClick={() => setSelectedIssue(isSelected ? null : issue)}
              onMouseEnter={() => setHoveredIssue(issue.id)}
              onMouseLeave={() => setHoveredIssue(null)}
            >
              <div className="flex items-start gap-3">
                {/* Number Badge */}
                <div className={`${config.color} text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-slate-900">{issue.type}</h4>
                    <span className={`flex items-center gap-1 text-xs font-medium ${config.textColor}`}>
                      <Icon className="w-3.5 h-3.5" />
                      {config.label}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{issue.location}</p>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 mt-3 border-t border-slate-200 space-y-2">
                          <p className="text-sm text-slate-600">{issue.description}</p>
                          <div className="flex items-center justify-between">
                            <p className="text-sm">
                              <span className="text-slate-500">Recommended: </span>
                              <span className="font-medium text-slate-900">{issue.recommendation}</span>
                            </p>
                            <p className="text-sm font-semibold text-pool-blue">
                              {currencySymbol}{issue.estimatedCost.min} - {currencySymbol}{issue.estimatedCost.max}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Click instruction */}
      <p className="text-sm text-slate-500 text-center">
        Click on markers or issues to see details
      </p>
    </div>
  );
}
