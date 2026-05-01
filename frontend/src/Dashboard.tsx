import { useState } from 'react';
import { Card, CardContent, Typography, TextField, List, ListItem, ListItemText, Box, Paper, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import PeopleIcon from '@mui/icons-material/People';
import DnsIcon from '@mui/icons-material/Dns';
import GavelIcon from '@mui/icons-material/Gavel';
import ReportIcon from '@mui/icons-material/Report';
import FolderIcon from '@mui/icons-material/Folder';
import BadgeIcon from '@mui/icons-material/Badge';
import HistoryIcon from '@mui/icons-material/History';
import { getToken } from './authProvider';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface SearchResult {
  type: string;
  id: string;
  _id?: string;
  name?: string;
  title?: string;
  email?: string;
}

interface NavCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
}

const NavCard = ({ title, description, icon, onClick }: NavCardProps) => (
  <Card 
    sx={{ 
      minWidth: 180, 
      cursor: 'pointer',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      }
    }} 
    onClick={onClick}
  >
    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box sx={{ color: 'primary.main' }}>{icon}</Box>
      <Box>
        <Typography variant="subtitle1" fontWeight="600">{title}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </Box>
    </CardContent>
  </Card>
);

export const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const response = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(query)}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (response.ok) {
        const data = await response.json();
        
        // Parse the search response structure
        const allResults: SearchResult[] = [];
        
        if (data.users) {
          data.users.forEach((u: any) => allResults.push({ ...u, type: 'User', id: u._id }));
        }
        if (data.servers) {
          data.servers.forEach((s: any) => allResults.push({ ...s, type: 'Server', id: s._id }));
        }
        if (data.reports) {
          data.reports.forEach((r: any) => allResults.push({ ...r, type: 'Report', id: r._id }));
        }
        if (data.cases) {
          data.cases.forEach((c: any) => allResults.push({ ...c, type: 'Case', id: c._id }));
        }
        if (data.strikes) {
          data.strikes.forEach((s: any) => allResults.push({ ...s, type: 'Strike', id: s._id }));
        }
        
        setResults(allResults);
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error('Search error:', err);
      setResults([]);
    }
    setLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const getResourcePath = (type: string) => {
    switch (type.toLowerCase()) {
      case 'user': return '/users';
      case 'users': return '/users';
      case 'server': return '/servers';
      case 'servers': return '/servers';
      case 'case': return '/cases';
      case 'cases': return '/cases';
      case 'report': return '/reports';
      case 'reports': return '/reports';
      case 'strike': return '/strikes';
      case 'strikes': return '/strikes';
      case 'person': return '/hr/people';
      case 'people': return '/hr/people';
      default: return '/';
    }
  };

  const getDisplayName = (result: SearchResult) => {
    return result.name || result.title || result.email || result.id;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>Dashboard</Typography>

      <Paper sx={{ p: 3, mb: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Global Search</Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search users, servers, cases, reports, strikes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <Button variant="contained" onClick={handleSearch} disabled={loading} startIcon={<SearchIcon />}>
            Search
          </Button>
        </Box>

        {searched && results.length === 0 && !loading && (
          <Typography variant="body2" color="text.secondary">No results found</Typography>
        )}

        {results.length > 0 && (
          <List dense sx={{ bgcolor: 'grey.50', borderRadius: 1 }}>
            {results.map((result, index) => (
              <ListItem
                key={`${result.type}-${result.id}-${index}`}
                component="button"
                onClick={() => navigate(`${getResourcePath(result.type)}/${result.id}`)}
                sx={{ 
                  cursor: 'pointer', 
                  borderBottom: '1px solid #eee',
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                <ListItemText
                  primary={getDisplayName(result)}
                  secondary={`${result.type} • ${result.id}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>

      <Typography variant="h6" sx={{ mb: 2 }}>Resources</Typography>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <NavCard title="Users" description="Manage users" icon={<PeopleIcon />} onClick={() => navigate('/users')} />
        <NavCard title="Servers" description="Manage servers" icon={<DnsIcon />} onClick={() => navigate('/servers')} />
        <NavCard title="Strikes" description="Safety strikes" icon={<GavelIcon />} onClick={() => navigate('/strikes')} />
        <NavCard title="Reports" description="Safety reports" icon={<ReportIcon />} onClick={() => navigate('/reports')} />
        <NavCard title="Cases" description="Safety cases" icon={<FolderIcon />} onClick={() => navigate('/cases')} />
        <NavCard title="HR" description="HR personnel" icon={<BadgeIcon />} onClick={() => navigate('/hr/people')} />
        <NavCard title="Changelog" description="Audit logs" icon={<HistoryIcon />} onClick={() => navigate('/changelog')} />
      </Box>
    </Box>
  );
};