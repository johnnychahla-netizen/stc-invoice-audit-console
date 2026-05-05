# STC Invoice Audit Console

Professional invoice review and approval console for Saudi Telecom Company auditors to review, correct, and approve/reject AI-extracted telecom invoices with bilingual support, PDF comparison, and integrated Action Center task completion.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/johnnychahla-netizen/stc-invoice-audit-console)

## Overview

The STC Invoice Audit Console is an enterprise-grade web application built for Saudi Telecom Company auditors who review invoices that AI agents have already extracted from PDF bills. The application provides a comprehensive two-pane interface for reviewing AI-extracted invoice data against original PDF documents, with full support for Arabic and English locales, real-time validation, editable extracted fields, and integrated approval/rejection workflows.

### Key Features

- **Bilingual Support**: Full Arabic and English locale support with Arabic-Indic digit rendering
- **Two-Pane Review Interface**: PDF viewer on the left, editable data tabs on the right
- **Real-Time Validation**: Live total recalculation and validation flag display
- **Immutable Audit Trail**: Every action logged to UiPath Data Fabric
- **Action Center Integration**: Embedded HITL task completion for Maestro workflows
- **Email Notifications**: Automated approval/rejection emails to customers
- **Admin Settings**: Configurable workflow parameters and validation rules

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS 4** for styling
- **shadcn/ui** component library
- **Zustand** for state management
- **React Router** for navigation

### Backend Integration
- **UiPath SDK** (`@uipath/uipath-typescript`) for all backend interactions
- **UiPath Data Fabric** for data persistence (8 interconnected entities)
- **UiPath Orchestrator** for process execution
- **UiPath Action Center** for HITL tasks
- **UiPath Storage Buckets** for PDF access

### Deployment
- **Cloudflare Pages** for hosting
- **OAuth 2.0** for authentication

## Prerequisites

- [Bun](https://bun.sh/) runtime (v1.0.0 or higher)
- UiPath Cloud account with appropriate licenses
- Access to UiPath Data Fabric with the required entities configured
- OAuth client credentials for UiPath authentication

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd stc-invoice-audit-console
```

2. **Install dependencies**
```bash
bun install
```

3. **Configure environment variables**

Create a `.env` file in the root directory (or update the existing one):

```env
VITE_UIPATH_BASE_URL=https://api.uipath.com
VITE_UIPATH_ORG_NAME=your-org-name
VITE_UIPATH_TENANT_NAME=your-tenant-name
VITE_UIPATH_CLIENT_ID=your-client-id
VITE_UIPATH_REDIRECT_URI=http://localhost:3000
VITE_UIPATH_SCOPE=OR.Administration.Read OR.Assets.Read OR.Execution.Read OR.Folders OR.Jobs OR.Queues.Read OR.Tasks PIMS Traces.Api DataFabric.Data.Read DataFabric.Data.Write DataFabric.Schema.Read
```

4. **Start the development server**
```bash
bun run dev
```

The application will be available at `http://localhost:3000`

## Data Fabric Setup

The application requires the following entities to be configured in UiPath Data Fabric:

- `Telco_Invoice` - Root record for invoice cases
- `Telco_ExtractedTable` - Extracted tables from invoices
- `Telco_ExtractedRow` - Individual rows from extracted tables
- `Telco_CallDetailSection` - Groups of call records
- `Telco_CallRecord` - Individual call records
- `Telco_TaxInvoiceLine` - Tax invoice line items
- `Telco_TaxInvoiceSummary` - Financial summary from tax page
- `Telco_AuditEvent` - Immutable audit trail

Ensure all entities are created with the exact field names specified in the blueprint before running the application.

## Usage

### Standalone Mode

1. **Login**: Click the login button to authenticate with UiPath
2. **Overview Screen**: View all invoices with KPI tiles and filters
3. **Select Invoice**: Click any invoice row to open the detail view
4. **Review Data**: 
   - View the original PDF on the left
   - Review extracted data in tabs on the right
   - Edit any incorrect values inline
   - Check validation flags and warnings
5. **Approve or Reject**:
   - Click "Approve & send" to confirm and notify customer
   - Click "Reject & reprocess" to send rejection with reasons

### Action Center Mode

When opened from a Maestro HITL task:
1. The application auto-loads with the specific invoice
2. Review and edit as needed
3. Approve or reject to complete the task and resume the workflow

### Admin Settings

Access via the Settings link (visible only to AuditAdmins group members):
- Configure email templates
- Set agent version thresholds
- Define validation rules
- Manage audit retention policies

## Development

### Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   └── layout/      # Layout components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── pages/           # Page components
└── stores/          # Zustand state stores
```

### Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint

### Code Quality

The project follows strict TypeScript and React best practices:
- No `any` types without justification
- Proper error handling with ErrorBoundary
- Zustand stores with individual primitive selectors
- Flicker-free polling with accumulated state
- Locale-aware input parsing and formatting

## Deployment

### Cloudflare Pages

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/johnnychahla-netizen/stc-invoice-audit-console)

#### Manual Deployment

1. **Build the application**
```bash
bun run build
```

2. **Deploy to Cloudflare Pages**
```bash
npx wrangler pages deploy dist
```

3. **Configure environment variables** in Cloudflare Pages dashboard:
   - Add all `VITE_*` variables from your `.env` file
   - Update `VITE_UIPATH_REDIRECT_URI` to your production URL

#### Automatic Deployment

Connect your repository to Cloudflare Pages for automatic deployments:

1. Go to Cloudflare Pages dashboard
2. Create a new project from your Git repository
3. Configure build settings:
   - **Build command**: `bun run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`
4. Add environment variables
5. Deploy

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## License

This project is proprietary software developed for Saudi Telecom Company.

## Support

For issues, questions, or feature requests, please contact the development team or create an issue in the repository.