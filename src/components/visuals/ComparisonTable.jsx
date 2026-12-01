import React from 'react';
import { Check, Minus, X } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    capability: 'Public Business & Trade Discovery',
    directories: { label: 'Primary Focus', status: 'yes' },
    legacyErp: { label: 'Not Supported', status: 'no' },
    pointPm: { label: 'Not Supported', status: 'no' },
    builtraa: { label: 'Verified Directory', status: 'yes-bold' },
  },
  {
    capability: 'Contractor Portfolio Showcases',
    directories: { label: 'Basic Profiles', status: 'partial' },
    legacyErp: { label: 'Not Supported', status: 'no' },
    pointPm: { label: 'Internal Only', status: 'partial' },
    builtraa: { label: 'Full Project Portfolios', status: 'yes-bold' },
  },
  {
    capability: 'Daily Jobsite Project Management',
    directories: { label: 'Not Supported', status: 'no' },
    legacyErp: { label: 'Complex / Heavy', status: 'partial' },
    pointPm: { label: 'Primary Focus', status: 'yes' },
    builtraa: { label: 'Integrated Field Suite', status: 'yes-bold' },
  },
  {
    capability: 'Drawings, RFIs & Submittals',
    directories: { label: 'Not Supported', status: 'no' },
    legacyErp: { label: 'Module Add-on', status: 'partial' },
    pointPm: { label: 'Supported', status: 'yes' },
    builtraa: { label: 'Native Workflow', status: 'yes-bold' },
  },
  {
    capability: 'Workforce & Attendance Tracking',
    directories: { label: 'Not Supported', status: 'no' },
    legacyErp: { label: 'High Setup Cost', status: 'partial' },
    pointPm: { label: 'Limited / Third-party', status: 'partial' },
    builtraa: { label: 'Built-in HR & Attendance', status: 'yes-bold' },
  },
  {
    capability: 'Material Procurement & Warehouse GRN',
    directories: { label: 'Not Supported', status: 'no' },
    legacyErp: { label: 'Heavy Back-Office', status: 'partial' },
    pointPm: { label: 'Rarely Included', status: 'no' },
    builtraa: { label: 'Connected PO, GRN & Stock', status: 'yes-bold' },
  },
];

export default function ComparisonTable() {
  const renderStatus = (cell) => {
    if (cell.status === 'yes-bold') {
      return (
        <div className="flex items-center gap-1.5 font-bold text-brand text-xs">
          <div className="w-4 h-4 rounded-full bg-brand text-white flex items-center justify-center flex-shrink-0">
            <Check size={10} strokeWidth={3} />
          </div>
          <span>{cell.label}</span>
        </div>
      );
    }
    if (cell.status === 'yes') {
      return (
        <div className="flex items-center gap-1.5 text-xs text-gray-700">
          <Check size={13} className="text-emerald-600 flex-shrink-0" />
          <span>{cell.label}</span>
        </div>
      );
    }
    if (cell.status === 'partial') {
      return (
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Minus size={13} className="text-amber-500 flex-shrink-0" />
          <span>{cell.label}</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <X size={13} className="text-gray-300 flex-shrink-0" />
        <span>{cell.label}</span>
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/90 border-b border-gray-200 text-[11px] font-mono uppercase tracking-wider text-gray-500">
              <th className="py-3 px-4 font-bold">Platform Capability</th>
              <th className="py-3 px-3">Trade Directories</th>
              <th className="py-3 px-3">Legacy ERP</th>
              <th className="py-3 px-3">Point PM Apps</th>
              <th className="py-3 px-4 bg-brand/5 text-brand font-bold border-l border-brand/20">
                Builtraa Platform
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-150">
            {COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                <td className="py-2.5 px-4 font-heading font-semibold text-xs text-ink">
                  {row.capability}
                </td>
                <td className="py-2.5 px-3">{renderStatus(row.directories)}</td>
                <td className="py-2.5 px-3">{renderStatus(row.legacyErp)}</td>
                <td className="py-2.5 px-3">{renderStatus(row.pointPm)}</td>
                <td className="py-2.5 px-4 bg-brand/[0.03] border-l border-brand/20">
                  {renderStatus(row.builtraa)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
