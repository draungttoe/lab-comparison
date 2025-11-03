/**
 * VennDiagramView component
 * Interactive Venn diagram visualization showing overlapping biomarkers
 */

import { useState, useMemo } from 'react';
import { useComparison } from '../../context/ComparisonContext';
import { getCompanyById, loadBiomarkers } from '../../utils/dataLoader';
import type { Company, Biomarker } from '../../types/data';
import { BiomarkerTooltip } from '../Tooltip/BiomarkerTooltip';

interface VennData {
  uniqueToCompany: Map<string, Biomarker[]>;
  overlapping: Map<string, Biomarker[]>; // Key format: "company1,company2" or "company1,company2,company3"
  allOverlapping: Biomarker[]; // Biomarkers tested by ALL selected companies
}

export function VennDiagramView() {
  const { selectedCompanies } = useComparison();
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const companies = selectedCompanies
    .map((id) => getCompanyById(id))
    .filter((company): company is Company => company !== undefined);

  const biomarkers = loadBiomarkers();

  // Calculate Venn diagram data
  const vennData = useMemo<VennData>(() => {
    const uniqueToCompany = new Map<string, Biomarker[]>();
    const overlapping = new Map<string, Biomarker[]>();
    const allOverlapping: Biomarker[] = [];

    if (companies.length === 0) {
      return { uniqueToCompany, overlapping, allOverlapping };
    }

    // Find biomarkers tested by each company
    const companyBiomarkers = new Map<string, Set<string>>();
    companies.forEach((company) => {
      companyBiomarkers.set(company.id, new Set(company.biomarkers));
    });

    // Find unique biomarkers per company
    companies.forEach((company) => {
      const companySet = companyBiomarkers.get(company.id)!;
      const unique: Biomarker[] = [];

      biomarkers.forEach((biomarker) => {
        if (companySet.has(biomarker.id)) {
          // Check if this biomarker is unique to this company
          let isUnique = true;
          companies.forEach((otherCompany) => {
            if (
              otherCompany.id !== company.id &&
              companyBiomarkers.get(otherCompany.id)?.has(biomarker.id)
            ) {
              isUnique = false;
            }
          });

          if (isUnique) {
            unique.push(biomarker);
          }
        }
      });

      uniqueToCompany.set(company.id, unique);
    });

    // Find overlapping biomarkers
    if (companies.length === 2) {
      // Two-way overlap
      const [company1, company2] = companies;
      const set1 = companyBiomarkers.get(company1.id)!;
      const set2 = companyBiomarkers.get(company2.id)!;

      const overlap: Biomarker[] = [];
      set1.forEach((biomarkerId) => {
        if (set2.has(biomarkerId)) {
          const biomarker = biomarkers.find((b) => b.id === biomarkerId);
          if (biomarker) overlap.push(biomarker);
        }
      });

      const key = [company1.id, company2.id].sort().join(',');
      overlapping.set(key, overlap);
      allOverlapping.push(...overlap);
    } else if (companies.length === 3) {
      // Three companies: all overlapping, two-way overlaps, and unique
      const [company1, company2, company3] = companies;
      const set1 = companyBiomarkers.get(company1.id)!;
      const set2 = companyBiomarkers.get(company2.id)!;
      const set3 = companyBiomarkers.get(company3.id)!;

      // All three overlap
      const allThree: Biomarker[] = [];
      set1.forEach((biomarkerId) => {
        if (set2.has(biomarkerId) && set3.has(biomarkerId)) {
          const biomarker = biomarkers.find((b) => b.id === biomarkerId);
          if (biomarker) allThree.push(biomarker);
        }
      });
      allOverlapping.push(...allThree);

      // Two-way overlaps
      // Company1 & Company2 (but not Company3)
      const overlap12: Biomarker[] = [];
      set1.forEach((biomarkerId) => {
        if (set2.has(biomarkerId) && !set3.has(biomarkerId)) {
          const biomarker = biomarkers.find((b) => b.id === biomarkerId);
          if (biomarker) overlap12.push(biomarker);
        }
      });
      overlapping.set([company1.id, company2.id].sort().join(','), overlap12);

      // Company1 & Company3 (but not Company2)
      const overlap13: Biomarker[] = [];
      set1.forEach((biomarkerId) => {
        if (set3.has(biomarkerId) && !set2.has(biomarkerId)) {
          const biomarker = biomarkers.find((b) => b.id === biomarkerId);
          if (biomarker) overlap13.push(biomarker);
        }
      });
      overlapping.set([company1.id, company3.id].sort().join(','), overlap13);

      // Company2 & Company3 (but not Company1)
      const overlap23: Biomarker[] = [];
      set2.forEach((biomarkerId) => {
        if (set3.has(biomarkerId) && !set1.has(biomarkerId)) {
          const biomarker = biomarkers.find((b) => b.id === biomarkerId);
          if (biomarker) overlap23.push(biomarker);
        }
      });
      overlapping.set([company2.id, company3.id].sort().join(','), overlap23);
    }

    return { uniqueToCompany, overlapping, allOverlapping };
  }, [companies, biomarkers]);

  if (selectedCompanies.length < 2) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Please select at least 2 companies to compare.</p>
      </div>
    );
  }

  // Edge case: No overlapping biomarkers at all
  const hasAnyOverlap =
    vennData.allOverlapping.length > 0 ||
    Array.from(vennData.overlapping.values()).some((arr) => arr.length > 0);
  const hasUniqueBiomarkers = Array.from(vennData.uniqueToCompany.values()).some(
    (arr) => arr.length > 0
  );

  if (!hasAnyOverlap && !hasUniqueBiomarkers) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto bg-amber-50 border border-amber-200 rounded-lg p-6">
          <svg
            className="mx-auto h-12 w-12 text-amber-500 mb-4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <p className="text-lg font-medium text-amber-900 mb-2">No biomarkers found</p>
          <p className="text-sm text-amber-700">
            The selected companies don't appear to have any biomarkers in common or unique to
            display. This may indicate incomplete data.
          </p>
        </div>
      </div>
    );
  }

  const totalPerCompany = companies.map((company) => ({
    company,
    total: company.biomarkers.length,
  }));

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {totalPerCompany.map(({ company, total }) => (
          <div
            key={company.id}
            className="p-4 bg-blue-50 rounded-lg border border-blue-200"
          >
            <p className="text-sm font-medium text-blue-900">{company.name}</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{total}</p>
            <p className="text-xs text-blue-700 mt-1">total biomarkers</p>
          </div>
        ))}

        {companies.length >= 2 && vennData.allOverlapping.length > 0 && (
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm font-medium text-green-900">All Companies</p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {vennData.allOverlapping.length}
            </p>
            <p className="text-xs text-green-700 mt-1">shared biomarkers</p>
          </div>
        )}
      </div>

      {/* Venn Diagram Visualization */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Biomarker Overlap Visualization
        </h3>

        {companies.length === 2 ? (
          <TwoWayVenn
            companies={companies}
            vennData={vennData}
            selectedRegion={selectedRegion}
            onRegionSelect={setSelectedRegion}
          />
        ) : (
          <ThreeWayVenn
            companies={companies}
            vennData={vennData}
            selectedRegion={selectedRegion}
            onRegionSelect={setSelectedRegion}
          />
        )}

        {/* Selected Region Details */}
        {selectedRegion && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2">
              Biomarkers in selected region:
            </h4>
            <div className="max-h-48 overflow-y-auto space-y-1">
              {(() => {
                let biomarkers: Biomarker[] = [];
                if (selectedRegion === 'all') {
                  biomarkers = vennData.allOverlapping;
                } else if (vennData.uniqueToCompany.has(selectedRegion)) {
                  biomarkers = vennData.uniqueToCompany.get(selectedRegion)!;
                } else if (vennData.overlapping.has(selectedRegion)) {
                  biomarkers = vennData.overlapping.get(selectedRegion)!;
                }

                return biomarkers.length > 0 ? (
                  biomarkers.map((biomarker) => (
                    <div key={biomarker.id} className="text-sm text-gray-700">
                      •{' '}
                      <BiomarkerTooltip biomarker={biomarker} placement="right">
                        {biomarker.name}
                      </BiomarkerTooltip>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No biomarkers in this region</p>
                );
              })()}
            </div>
          </div>
        )}
      </div>

      {/* Unique Biomarkers List */}
      <div className="space-y-4">
        {Array.from(vennData.uniqueToCompany.entries()).map(
          ([companyId, uniqueBiomarkers]) => {
            const company = companies.find((c) => c.id === companyId);
            if (!company || uniqueBiomarkers.length === 0) return null;

            return (
              <div
                key={companyId}
                className="p-4 bg-amber-50 rounded-lg border border-amber-200"
              >
                <h4 className="font-semibold text-amber-900 mb-2">
                  Unique to {company.name} ({uniqueBiomarkers.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {uniqueBiomarkers.map((biomarker) => (
                    <BiomarkerTooltip key={biomarker.id} biomarker={biomarker} placement="top">
                      <span className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 border border-amber-200 cursor-help">
                        {biomarker.name}
                      </span>
                    </BiomarkerTooltip>
                  ))}
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}

// Two-way Venn diagram component
function TwoWayVenn({
  companies,
  vennData,
  selectedRegion,
  onRegionSelect,
}: {
  companies: Company[];
  vennData: VennData;
  selectedRegion: string | null;
  onRegionSelect: (region: string | null) => void;
}) {
  const [company1, company2] = companies;
  const unique1 = vennData.uniqueToCompany.get(company1.id)?.length || 0;
  const unique2 = vennData.uniqueToCompany.get(company2.id)?.length || 0;
  const overlap = vennData.allOverlapping.length;

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
      {/* SVG Visualization */}
      <div className="flex-shrink-0">
        <svg width="300" height="200" viewBox="0 0 300 200" className="w-full max-w-md">
          {/* Company 1 circle */}
          <circle
            cx="100"
            cy="100"
            r="70"
            fill={selectedRegion === company1.id ? '#60A5FA' : '#DBEAFE'}
            stroke="#3B82F6"
            strokeWidth="2"
            className="cursor-pointer transition-all"
            onClick={() =>
              onRegionSelect(selectedRegion === company1.id ? null : company1.id)
            }
          />
          {/* Company 2 circle */}
          <circle
            cx="200"
            cy="100"
            r="70"
            fill={selectedRegion === company2.id ? '#60A5FA' : '#DBEAFE'}
            stroke="#3B82F6"
            strokeWidth="2"
            className="cursor-pointer transition-all"
            onClick={() =>
              onRegionSelect(selectedRegion === company2.id ? null : company2.id)
            }
          />
          {/* Overlap region */}
          <circle
            cx="150"
            cy="100"
            r="35"
            fill={selectedRegion === 'all' ? '#34D399' : '#D1FAE5'}
            stroke="#10B981"
            strokeWidth="2"
            className="cursor-pointer transition-all"
            onClick={() => onRegionSelect(selectedRegion === 'all' ? null : 'all')}
          />

          {/* Labels */}
          <text
            x="60"
            y="95"
            className="text-xs font-semibold fill-gray-700"
            textAnchor="middle"
          >
            {company1.name}
          </text>
          <text
            x="60"
            y="110"
            className="text-xs fill-gray-600"
            textAnchor="middle"
          >
            {unique1}
          </text>

          <text
            x="240"
            y="95"
            className="text-xs font-semibold fill-gray-700"
            textAnchor="middle"
          >
            {company2.name}
          </text>
          <text
            x="240"
            y="110"
            className="text-xs fill-gray-600"
            textAnchor="middle"
          >
            {unique2}
          </text>

          <text
            x="150"
            y="100"
            className="text-xs font-semibold fill-gray-700"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {overlap}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-200 border border-blue-400 rounded-full"></div>
          <span className="text-black">
            {company1.name} only: <strong>{unique1}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-200 border border-green-400 rounded-full"></div>
          <span className="text-black">
            Both companies: <strong>{overlap}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-200 border border-blue-400 rounded-full"></div>
          <span className="text-black">
            {company2.name} only: <strong>{unique2}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

// Three-way Venn diagram component (simplified for mobile)
function ThreeWayVenn({
  companies,
  vennData,
  selectedRegion,
  onRegionSelect,
}: {
  companies: Company[];
  vennData: VennData;
  selectedRegion: string | null;
  onRegionSelect: (region: string | null) => void;
}) {
  const allOverlap = vennData.allOverlapping.length;

  return (
    <div className="space-y-4">
      {/* Simplified three-way visualization - using a list format for clarity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">Overlap Breakdown</h4>
          
          {/* All three overlap */}
          <div
            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
              selectedRegion === 'all'
                ? 'bg-green-100 border-green-400'
                : 'bg-green-50 border-green-200 hover:bg-green-100'
            }`}
            onClick={() => onRegionSelect(selectedRegion === 'all' ? null : 'all')}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                All three companies
              </span>
              <span className="text-lg font-bold text-green-600">{allOverlap}</span>
            </div>
          </div>

          {/* Two-way overlaps */}
          {Array.from(vennData.overlapping.entries()).map(([key, biomarkers]) => {
            const [id1, id2] = key.split(',');
            const names = [
              companies.find((c) => c.id === id1)?.name || id1,
              companies.find((c) => c.id === id2)?.name || id2,
            ].join(' & ');

            return (
              <div
                key={key}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedRegion === key
                    ? 'bg-blue-100 border-blue-400'
                    : 'bg-blue-50 border-blue-200 hover:bg-blue-100'
                }`}
                onClick={() => onRegionSelect(selectedRegion === key ? null : key)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{names}</span>
                  <span className="text-lg font-bold text-blue-600">
                    {biomarkers.length}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3">
          <h4 className="font-semibold text-gray-900">Unique to Each Company</h4>
          
          {companies.map((company) => {
            const unique = vennData.uniqueToCompany.get(company.id)?.length || 0;
            return (
              <div
                key={company.id}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedRegion === company.id
                    ? 'bg-amber-100 border-amber-400'
                    : 'bg-amber-50 border-amber-200 hover:bg-amber-100'
                }`}
                onClick={() =>
                  onRegionSelect(selectedRegion === company.id ? null : company.id)
                }
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    {company.name} only
                  </span>
                  <span className="text-lg font-bold text-amber-600">{unique}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
