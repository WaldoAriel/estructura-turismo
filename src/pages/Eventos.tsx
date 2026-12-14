import { Box, Typography, Container, Card, CardContent, Breadcrumbs, Link, Chip, Icon } from '@mui/material'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { introText, autumnIntroText, winterIntroText, springIntroText, summerEvents, autumnEvents, winterEvents, springEvents, getEventPlaceholder } from '../data/eventosData'
import { SPRING_STANDARD } from '../config/animations'
import { municipalGradients } from '../config/theme'
import Gallery from '../components/Gallery'
import Footer from '../components/Footer'

const MotionBox = motion(Box)

const seasonConfig: Record<string, { gradient: string; intro: string; heroGradient: string }> = {
  Verano: { gradient: 'linear-gradient(135deg, #F89C32, #F37335)', intro: '', heroGradient: municipalGradients.turquesa },
  Otoño: { gradient: 'linear-gradient(135deg, #F89C32, #F37335)', intro: autumnIntroText, heroGradient: municipalGradients.sunset },
  Invierno: { gradient: 'linear-gradient(135deg, #3AABB5, #0E98AE)', intro: winterIntroText, heroGradient: municipalGradients.principal },
  Primavera: { gradient: 'linear-gradient(135deg, #92C14A, #B9CF41)', intro: springIntroText, heroGradient: municipalGradients.forest },
}

const seasonOrder = ['Verano', 'Otoño', 'Invierno', 'Primavera']

const seasonEvents: Record<string, any[]> = {
  Verano: summerEvents,
  Otoño: autumnEvents,
  Invierno: winterEvents,
  Primavera: springEvents,
}

function SeasonSection({
  season,
  index,
}: {
  season: string
  index: number
}) {
  const config = seasonConfig[season]
  const events = (seasonEvents[season] || []).filter((e) => e.active !== false)

  return (
    <MotionBox
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SPRING_STANDARD, delay: index * 0.1 }}
      sx={{
        position: 'relative',
        background: config.heroGradient,
        color: '#FFFFFF',
        pt: { xs: 4, md: 6 },
        pb: { xs: 4, md: 6 },
        mb: { xs: 3, md: 6 },
        overflow: 'hidden',
      }}
    >
      {/* Decorative overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      {/* Full-width season header */}
      <Box sx={{ position: 'relative', zIndex: 2, px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center' }}>
        <Typography
          variant="h2"
          component="h3"
          sx={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            mb: 1,
            fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          {season}
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, mb: 3, maxWidth: 700, mx: 'auto', lineHeight: 1.7 }}>
          {config.intro || introText}
        </Typography>
        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Chip
            label={`${events.length} eventos`}
            size="small"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '0.75rem',
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          />
        </Box>
      </Box>

      {/* Events content (contained width) */}
      {events.length > 0 && (
        <Box sx={{ backgroundColor: 'var(--color-background)', py: { xs: 4, md: 6 } }}>
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
              {events.map((event) => (
                <Card
                  key={event.title}
                  sx={{
                    boxShadow: 'var(--shadow-md)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--border-radius-lg)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 'var(--shadow-lg)',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <Gallery images={[event.image ?? getEventPlaceholder(event.title)]} title={event.title} />
                  </Box>
                  <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {event.month && (
                      <Chip
                        label={event.month}
                        size="small"
                        sx={{
                          mb: 1,
                          alignSelf: 'flex-start',
                          backgroundColor: 'var(--color-primary)1A',
                          color: 'var(--color-primary-dark)',
                          fontWeight: 600,
                          fontSize: '0.75rem',
                        }}
                      />
                    )}
                    {event.location && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontStyle: 'italic' }}>
                        📍 {event.location}
                      </Typography>
                    )}
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{ fontWeight: 600, mb: 1.5, color: 'var(--color-text-primary)', fontFamily: 'var(--font-display)', flex: 1 }}
                    >
                      {event.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {event.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Container>
        </Box>
      )}
    </MotionBox>
  )
}

export default function Eventos() {
  return (
    <>
      <Box
        sx={{
          position: 'relative',
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 12, md: 18 },
          mb: { xs: 4, md: 6 },
          background: municipalGradients.principal,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("/bg-texture.svg")',
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_STANDARD, delay: 0.02 }}
          >
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
                color: '#FFFFFF',
                mb: 3,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
              }}
            >
              Eventos por Estación
            </Typography>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_STANDARD, delay: 0.04 }}
          >
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(248, 245, 243, 0.9)',
                maxWidth: 700,
                mx: 'auto',
                lineHeight: 1.7,
                fontSize: { xs: '1rem', sm: '1.1rem' },
              }}
            >
              {introText}
            </Typography>
          </motion.div>
        </Container>
      </Box>

      <section style={{ background: 'var(--color-background)' }}>
        <Box
          sx={{
            position: 'sticky',
            top: 120,
            zIndex: 50,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            py: 1,
            width: '100%',
            left: 0,
            right: 0,
            mb: 2,
          }}
        >
          <Breadcrumbs
            aria-label="breadcrumb"
            separator={<Icon style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />}
            sx={{ mb: 0, justifyContent: 'center' }}
          >
            <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>Inicio</Link>
            <Typography sx={{ color: '#FFFFFF', fontSize: '0.85rem', fontWeight: 600 }}>Eventos</Typography>
          </Breadcrumbs>
        </Box>
        {seasonOrder.map((season, index) => (
          <SeasonSection key={season} season={season} index={index} />
        ))}
      </section>

      <Footer />
    </>
  )
}
