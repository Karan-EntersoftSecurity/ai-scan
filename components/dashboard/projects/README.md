# Projects Components Refactoring

This directory contains the extracted components from the large projects page (3646 lines).

## Components Structure

### Completed
- ✅ `types.ts` - All TypeScript interfaces and types
- ✅ `utils.ts` - Helper functions (getStatusBadgeVariant, getPriorityBadgeVariant)
- ✅ `projects-header.tsx` - Header with title, view mode toggle, and action buttons
- ✅ `projects-filters.tsx` - Search and filter controls
- ✅ `delete-project-dialog.tsx` - Delete confirmation dialog

### To Be Created
- ⏳ `project-card.tsx` - Individual project card component
- ⏳ `projects-card-view.tsx` - Cards view wrapper with pagination
- ⏳ `projects-table-view.tsx` - Table view component
- ⏳ `project-form-dialog.tsx` - Add/Edit form dialog with mentions (~600 lines)
- ⏳ `project-details-dialog.tsx` - View project details dialog (~250 lines)
- ⏳ `client-form-dialog.tsx` - Add client dialog (~100 lines)
- ⏳ `project-summary-dialog.tsx` - Project summary with PDF generation (~1300 lines)
- ⏳ `index.ts` - Barrel export for clean imports

## Estimated Reduction
Original: 3646 lines
Target: ~800-1000 lines (70%+ reduction)

