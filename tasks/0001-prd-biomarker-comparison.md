# Product Requirements Document (PRD)

## Biomarker Comparison Platform

**Version:** 1.0  

**Date:** November 2, 2025  

**Status:** Draft  

---

## 1. Introduction/Overview

### Product Overview

A web-based comparison tool that enables health-conscious consumers to compare biomarker test panels offered by companies advertising "100+ tests." The platform provides transparent side-by-side comparisons, educational tooltips, and helps users make informed decisions about which health testing service best meets their needs.

### Problem Statement

Health testing companies market comprehensive panels with "100+ biomarkers," but consumers struggle to:

- Understand what biomarkers are actually included in each panel
- Compare offerings across different companies
- Learn what specific biomarkers measure and why they matter
- Identify which company offers the best coverage for their health concerns

---

## 2. Goals

### Primary Goals

1. **Transparency**: Enable clear, objective comparison of biomarker test panels
2. **Education**: Help users understand what biomarkers are and why they matter
3. **Decision Support**: Guide users to the testing company that best fits their needs

### Secondary Goals

1. Identify gaps in test coverage across companies
2. Build trust as an unbiased educational resource
3. Create foundation for potential future monetization (affiliate links)

### Success Metrics

- User engagement: Time spent comparing companies, number of comparisons made
- Educational value: Tooltip interaction rate, biomarker searches performed
- Conversion indicators: Click-through rate to company websites (future affiliate tracking)
- User satisfaction: Return visitor rate, social shares

---

## 3. User Stories

### Primary User Persona

**Health-Conscious Consumer**

- Researching which at-home or preventive health test to purchase
- Interested in proactive health monitoring and longevity
- Willing to invest in health testing but wants to understand value
- May have specific health concerns (heart health, hormones, etc.)
- Needs education on biomarkers to make informed decisions

### User Journey

1. User arrives with question: "Which testing company offers the best panel?"
2. Selects 2-3 companies they're considering (Function Health, Superpower, Mito Health)
3. Reviews side-by-side comparison across health categories
4. Hovers over unfamiliar biomarkers to learn what they test
5. Identifies which company best covers their health priorities
6. May bookmark comparison or share with others
7. Makes informed purchase decision

### User Scenarios

**Scenario 1: First-Time Comparison**

**User**: Sarah, 35, interested in preventive health testing

**Goal**: Compare Function Health vs. Superpower to decide which to purchase

**Flow**:
1. Lands on homepage
2. Clicks Function Health and Superpower buttons
3. Clicks "Compare"
4. Reviews category breakdown view
5. Expands "Hormones" category (her main concern)
6. Hovers over "Estradiol" to learn what it tests
7. Sees Function Health offers more hormone tests
8. Clicks link to Function Health website

**Scenario 2: Specific Biomarker Search**

**User**: James, 42, doctor recommended checking his "lipid panel"

**Goal**: Find which companies test the specific lipid markers he needs

**Flow**:
1. Selects all three companies to compare
2. Uses search bar to type "LDL"
3. System highlights LDL-related biomarkers with fuzzy matching
4. Sees all three companies test basic LDL
5. Searches "ApoB" (advanced marker)
6. Discovers only Function Health and Mito test ApoB
7. Clicks tooltip to learn why ApoB matters

**Scenario 3: Category Exploration**

**User**: Lisa, 29, generally health-conscious, no specific concerns

**Goal**: Browse to understand what types of tests are available

**Flow**:
1. Selects 2-3 companies
2. Browses through category list
3. Expands "Vitamins & Minerals" category
4. Surprised to learn about different vitamin tests available
5. Clicks tooltips to learn about Vitamin D, B12, etc.
6. Switches to Venn diagram view to see overlap
7. Bookmarks page for later reference

---

## 4. Functional Requirements

### 4.1 Company Selection

**Feature Description:**  

Users select 2-3 companies from available options to generate a side-by-side comparison.

**Requirements:**

1. The system must display company options as clickable buttons/cards with logos
2. The system must support initial companies: Function Health, Superpower, Mito Health
3. The system must require users to select at least 2 companies before comparison can be generated
4. The system must limit selection to a maximum of 3 companies simultaneously
5. The system must provide a "Compare" button that triggers the comparison view
6. The system must provide clear visual feedback for selected vs. unselected companies
7. The system must handle cases where company data is incomplete or missing gracefully (display "Data unavailable" for missing fields, prevent errors from incomplete data)

**User Flow:**

1. Landing page displays all available companies as selection buttons
2. User clicks to select/deselect companies (2-3 required)
3. User clicks "Compare" button
4. System generates comparison view

---

### 4.2 Biomarker Comparison View

**Feature Description:**  

Multiple visualization modes showing which biomarkers each company tests, organized by health category.

**Requirements:**

**Three Comparison Views:**

**View 1: Side-by-Side Table**

1. The system must display a column for each selected company
2. The system must organize rows by health category (expandable/collapsible)
3. The system must show checkmarks/indicators showing which company tests each biomarker
4. The system must visually highlight unique biomarkers only offered by one company
5. The system must display category summary stats (e.g., "Function Health: 18/25 Heart Health tests")
6. The system must handle missing biomarker data gracefully (show "N/A" or "Data unavailable" instead of errors)

**View 2: Venn Diagram / Visual Overlap**

1. The system must display an interactive visual showing shared vs. unique biomarkers
2. The system must show total count of tests per company
3. The system must display count of overlapping tests between companies
4. The system must display count of unique tests per company
5. The system must make regions clickable to see which specific biomarkers are in each section
6. The system must handle edge cases where companies have no overlapping tests

**View 3: Category Breakdown**

1. The system must display accordion-style expandable categories
2. Each category must show:
   - Category name and icon
   - Summary: "X of Y companies test this category"
   - Expanded view: Individual biomarkers with company indicators
3. Categories must remain sticky/visible while scrolling for easy navigation
4. The system must handle cases where a category has no biomarkers gracefully

**UI Recommendation (UX Best Practice):**

- Default view: Category breakdown (View 3) with categories collapsed showing summary stats
- Users expand categories to see individual biomarkers
- Tabs or toggle to switch between all three views
- Search highlights work across all views
- Mobile: Stack companies vertically in table view, simplify Venn diagram

**Health Categories:**

The following categories should organize all biomarkers:

1. **Heart & Vascular Health** (lipid panel, cardiac markers, blood pressure indicators)
2. **Liver Health** (liver enzymes, function tests)
3. **Kidney Health** (creatinine, eGFR, kidney function markers)
4. **Metabolic Health** (glucose, HbA1c, insulin, diabetes markers)
5. **Hormones** (thyroid, sex hormones, cortisol, etc.)
6. **Vitamins & Minerals** (vitamin D, B12, iron, magnesium, etc.)
7. **Immune Function** (white blood cell counts, immune markers)
8. **Thyroid Function** (TSH, T3, T4, thyroid antibodies)
9. **Inflammation Markers** (CRP, ESR, inflammatory cytokines)
10. **Blood Health** (complete blood count components, hemoglobin, platelets)
11. **Bone Health** (calcium, vitamin D, bone density markers)
12. **Digestive Health** (digestive enzymes, gut health markers if applicable)
13. **Cancer Screening** (tumor markers, if included in panels)
14. **Other/Advanced** (any biomarkers not fitting above categories)

---

### 4.3 Biomarker Search

**Feature Description:**  

Search functionality to quickly find specific biomarkers across all companies with fuzzy matching capabilities.

**Requirements:**

1. The system must display a search bar prominently placed above comparison view
2. The system must provide real-time search (results update as user types)
3. The system must support fuzzy matching for biomarker names:
   - Partial word matching (e.g., "vit D" matches "Vitamin D")
   - Common abbreviations (e.g., "hba1c" matches "HbA1c")
   - Case-insensitive matching
   - Handles variations and common misspellings
4. The system must highlight matching biomarkers across all categories when match found
5. The system must auto-expand categories containing search results
6. The system must display a clear search button to reset view
7. The system must show "No results found" if search doesn't match any biomarkers
8. The system must handle special characters and edge cases gracefully

---

### 4.4 Interactive Biomarker Tooltips

**Feature Description:**  

Educational hover tooltips explaining each biomarker when users hover over or click on biomarker names.

**Requirements:**

**Tiered Information Disclosure:**

1. The system must display brief 1-2 sentence explanation of what the biomarker measures on hover (default)
2. The system must provide expanded information on click ("Learn More" in tooltip) including:
   - What the test measures (detailed)
   - Why it's important for health
   - Normal/optimal ranges (if applicable)
   - What abnormal results might indicate
   - Related health conditions

**Tooltip Behavior:**

1. Desktop: Hover to see brief tooltip, click "Learn More" for expanded info
2. Mobile: Tap to see brief tooltip, tap "Learn More" for expanded info
3. The system must ensure tooltips do not obscure other biomarkers in the comparison
4. The system must include a small "info" icon next to each biomarker name to indicate interactivity
5. The system must ensure tooltips are consistent across all three comparison views
6. The system must handle cases where tooltip content is missing gracefully (show "Information coming soon" instead of blank/error)

**Content Guidelines:**

- Use plain language, avoid excessive medical jargon
- When technical terms are necessary, explain them simply
- Cite sources for normal ranges when possible
- Include disclaimer: "This is educational information only, not medical advice"

---

### 4.5 Additional Company Information

**Feature Description:**  

Display key details beyond just biomarker lists to aid decision-making.

**Requirements:**

For each company, the system must display:

1. **Total number of biomarkers tested** (prominently shown)
2. **Pricing information** (package pricing if available)
3. **Sample collection method** (blood draw at lab, at-home finger prick, mobile phlebotomy, etc.)
4. **Turnaround time** for results (e.g., "7-10 days")
5. **Link to company website** (clearly labeled, opens in new tab)

**Display Location:**

- Company cards/headers at top of comparison view
- Summary sidebar or info panel accessible throughout comparison
- Should not clutter the biomarker comparison itself

**Error Handling:**

1. The system must handle missing information gracefully (e.g., show "Pricing: Not available" instead of error)
2. The system must prevent broken links or missing website URLs from causing errors

---

### 4.6 Error Handling & Edge Cases

**Requirements:**

1. The system must handle missing or incomplete scraped data gracefully:
   - Display "Data unavailable" or "N/A" for missing fields
   - Prevent application errors from incomplete data structures
   - Show appropriate fallback messages instead of blank spaces
2. The system must handle network errors gracefully when loading data
3. The system must validate company selection (minimum 2, maximum 3)
4. The system must handle empty search results with user-friendly messaging
5. The system must handle cases where no biomarkers match a search query
6. The system must handle missing tooltip content gracefully

---

## 5. Non-Goals (Out of Scope)

**Out of Scope for V1:**

1. User accounts or saved comparisons
2. Price comparison calculators or ROI analysis
3. Review/rating system for companies
4. Integration with actual test results or health records
5. Appointment booking or direct purchasing
6. Full feature parity on mobile devices (mobile will be functional but simplified)
7. Advanced admin interface for data updates (V1 will use manual JSON file updates)

---

## 6. Design Considerations

### Design Direction

**Modern, Consumer-Friendly Aesthetic**

- Colorful but not overwhelming
- Approachable and friendly (not clinical/sterile)
- Clear visual hierarchy
- Generous white space
- Vibrant accent colors for categories and interactive elements

### Design Principles

1. **Clarity First**: Information should be scannable and easy to digest
2. **Progressive Disclosure**: Show summaries, allow users to drill down for details
3. **Consistency**: Visual indicators (checkmarks, colors) should be consistent throughout
4. **Accessibility**: Ensure color contrast, readable fonts, keyboard navigation
5. **Mobile-Responsive**: Desktop-first design, mobile-functional (stacked layouts, simplified visualizations)

### Key UI Elements

- **Color coding**: Each health category has its own color for quick visual scanning
- **Icons**: Simple, recognizable icons for each health category
- **Typography**: Clear hierarchy (large category headers, readable biomarker names)
- **Interactive states**: Clear hover, active, and selected states for all clickable elements
- **Visual indicators**: 
  - ✓ Checkmark for "company offers this test"
  - ✗ or empty for "company doesn't offer this test"
  - ★ or highlight for "unique to this company"

### Mobile Considerations

- Desktop-first approach: Primary design optimized for desktop screens
- Mobile functional: Core features work on mobile with simplified layouts
- Stack companies vertically in table view
- Simplify Venn diagram visualization for mobile (consider alternative visualizations)
- Touch-friendly tap targets (tooltips work via tap, not just hover)

---

## 7. Technical Considerations

### Technology Stack

- **Frontend Framework**: React (single-page application)
- **Styling**: Tailwind CSS or CSS-in-JS solution
- **State Management**: React hooks (useState, useContext) for comparison state
- **Data Format**: JSON structure for company/biomarker data
- **Hosting**: Static site hosting (Vercel, Netlify, or similar)

### Data Structure Requirements

The system should support a JSON data structure like:

```json
{
  "companies": [
    {
      "id": "function-health",
      "name": "Function Health",
      "logo": "url",
      "pricing": "$499/year",
      "collectionMethod": "Blood draw at Quest",
      "turnaroundTime": "7-10 days",
      "website": "url",
      "biomarkers": ["biomarker-id-1", "biomarker-id-2", ...]
    }
  ],
  "biomarkers": [
    {
      "id": "hba1c",
      "name": "HbA1c",
      "category": "metabolic-health",
      "shortDescription": "...",
      "fullDescription": "...",
      "normalRange": "...",
      "abnormalIndications": "..."
    }
  ],
  "categories": [...]
}
```

### Performance Requirements

1. Page load time: < 2 seconds
2. Search results: Real-time (< 100ms latency)
3. Smooth animations for expanding/collapsing categories
4. Optimized for 100+ biomarkers per company without lag

### Browser Support

- Chrome, Firefox, Safari, Edge (latest 2 versions)
- Mobile: iOS Safari, Chrome Mobile
- Desktop-first, mobile-functional

### Data Updates

- **V1 Approach**: Automated web scraping with manual verification
- Initial data collection via AI-powered scraping of company websites
- Manual verification step to ensure accuracy
- Quarterly data refresh process
- Data stored in JSON files (consider future admin interface post-V1)

---

## 8. Success Metrics

### Launch Criteria (MVP Ready)

- ✅ 3 companies fully loaded with accurate biomarker data
- ✅ All three comparison views functional
- ✅ Search working across all biomarkers with fuzzy matching
- ✅ Tooltips written for at least top 50 most common biomarkers
- ✅ Responsive design working on desktop and mobile
- ✅ Page load performance meets requirements (< 2 sec)
- ✅ Error handling implemented for missing/incomplete data

### Success Metrics (3 Months Post-Launch)

- **Engagement**: Average 3+ minutes on site, 2+ comparisons per visit
- **Education**: 30%+ of visitors interact with tooltips
- **Traffic**: Organic traffic growth, social shares
- **Feedback**: Positive user feedback via surveys or comments

### Future Enhancements (Post-V1)

- Add more companies (Vessel, InsideTracker, Quest, etc.)
- User accounts with saved comparisons
- Affiliate link integration for monetization
- Biomarker importance ratings or user priorities filter
- Comparison export (PDF download)
- Community features (comments, ratings)
- Integration with HSA/FSA eligibility information
- Full mobile feature parity
- Admin interface for easier data updates

---

## 9. Open Questions

1. Should we include any quality indicators (e.g., lab certifications, CLIA-certified)?
2. Do we want to show historical data (when companies added/removed tests)?
3. Should there be a "recommended for you" feature based on age/gender/concerns?
4. Do we want to include any cost-per-biomarker calculations?
5. Should we build in newsletter signup or ways to notify users of updates?
6. What fuzzy matching algorithm/library should be used for search functionality?
7. Should we include any analytics tracking (e.g., which biomarkers are searched most frequently)?

---

## Appendix

### Glossary

- **Biomarker**: A measurable biological indicator of health status
- **Panel**: A collection of related tests performed together
- **Phlebotomy**: The process of drawing blood
- **Fuzzy Matching**: A search technique that finds approximate matches rather than exact matches

### References

- Company websites: Function Health, Superpower, Mito Health
- Medical reference: Lab Tests Online, Mayo Clinic, CDC

---

**Document Status**: Ready for development  

**Next Steps**: Begin Phase 1 - Data collection via web scraping with manual verification
