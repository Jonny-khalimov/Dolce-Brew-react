import './Help.css';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useState } from 'react';
import type { SyntheticEvent } from 'react';

type HelpTab = 'terms' | 'faq' | 'contact';

const faq = [
  {
    q: 'Do you offer decaffeinated experimental lots?',
    a: 'Yes — our lab crafts CO₂ and sugarcane decafs that still carry florals. Night service only.',
  },
  {
    q: 'Can I book the private tasting room?',
    a: 'Mock concierge: send a note via the contact tab and we will echo a fantasy confirmation.',
  },
  {
    q: 'Is there a loyalty program?',
    a: 'Stampless digital ledger — every sixth pour receives a caramel coin (visual only in this demo).',
  },
];

export function Help() {
  const [tab, setTab] = useState<HelpTab>('terms');

  const handleTabs = (_e: SyntheticEvent, v: HelpTab) => setTab(v);

  return (
    <Box>
      <section className="db-help-hero">
        <Typography variant="overline" sx={{ opacity: 0.75, letterSpacing: '0.3em' }}>
          Guidance
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: 'inherit', mt: 1 }}>
          Help — terms, answers, a quiet inbox.
        </Typography>
        <Typography sx={{ maxWidth: 560, mt: 2, opacity: 0.85, lineHeight: 1.7 }}>
          Three calm tabs with understated hierarchy, the way luxury support
          should whisper.
        </Typography>
      </section>

      <div className="db-help-shell">
        <Tabs
          value={tab}
          onChange={handleTabs}
          textColor="secondary"
          indicatorColor="secondary"
          variant="fullWidth"
          sx={{ mb: 3 }}
        >
          <Tab label="Terms" value="terms" sx={{ fontWeight: 700 }} />
          <Tab label="FAQ" value="faq" sx={{ fontWeight: 700 }} />
          <Tab label="Contact" value="contact" sx={{ fontWeight: 700 }} />
        </Tabs>

        <Card className="db-panel-card" elevation={0}>
          {tab === 'terms' && (
            <div className="db-terms">
              <Typography variant="h6" gutterBottom>
                Brewer&apos;s compact (mock)
              </Typography>
              <p>
                By visiting Dolce Brew digital ateliers you agree to savor every
                pixel responsibly. This is a frontend-only exhibit — no accounts,
                no payments, no beans shipped.
              </p>
              <p>
                Photography travels courtesy of Unsplash collaborators. Typography
                pairs Playfair Display with Montserrat for cinematic contrast.
              </p>
              <p>
                Experimental layouts may jitter on older browsers; we optimize for
                modern evergreen clients and theatrical widescreens.
              </p>
            </div>
          )}

          {tab === 'faq' && (
            <Box sx={{ px: 1.5, pt: 1 }}>
              {faq.map((item) => (
                <Accordion
                  key={item.q}
                  disableGutters
                  elevation={0}
                  sx={{
                    background: 'transparent',
                    '&:before': { display: 'none' },
                    borderBottom: '1px solid rgba(44,34,26,0.08)',
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography fontWeight={700}>{item.q}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography color="text.secondary">{item.a}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          )}

          {tab === 'contact' && (
            <Stack spacing={2} sx={{ p: 3 }}>
              <TextField label="Name" fullWidth />
              <TextField label="Phone number" fullWidth />
              <TextField label="Note" fullWidth multiline minRows={4} />
              <Stack direction="row" justifyContent="flex-end">
                <Button variant="contained" color="primary">
                  Send
                </Button>
              </Stack>
            </Stack>
          )}
        </Card>
      </div>
    </Box>
  );
}
