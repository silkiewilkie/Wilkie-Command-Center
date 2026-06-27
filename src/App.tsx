import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './state/AppContext'
import { AppShell, MorePage } from './components/layout/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { DomainsPage } from './pages/DomainsPage'
import { DomainDetailPage } from './pages/DomainDetailPage'
import { ExamenPage } from './pages/ExamenPage'
import { ReviewPage } from './pages/ReviewPage'
import { FoundationPage } from './pages/FoundationPage'
import { HistoryPage } from './pages/HistoryPage'
import { EntryDetailPage } from './pages/EntryDetailPage'
import { TrendsPage } from './pages/TrendsPage'
import { IntegrationsPage } from './pages/IntegrationsPage'
import { DataPage } from './pages/DataPage'

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="domains" element={<DomainsPage />} />
            <Route path="domains/:domainId" element={<DomainDetailPage />} />
            <Route path="examen" element={<ExamenPage />} />
            <Route path="review/:cadence" element={<ReviewPage />} />
            <Route path="foundation" element={<FoundationPage />} />
            <Route path="trends" element={<TrendsPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="history/:entryType/:id" element={<EntryDetailPage />} />
            <Route path="integrations" element={<IntegrationsPage />} />
            <Route path="more" element={<MorePage />} />
            <Route path="data" element={<DataPage />} />
            <Route path="*" element={<DashboardPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}
