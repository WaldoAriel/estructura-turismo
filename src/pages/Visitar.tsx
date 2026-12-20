import { Box, Typography, Container, Link, Chip } from '@mui/material'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { visitarCategories } from '../data/hacerData'
import { SPRING_STANDARD, STAGGER_FAST, FADE_UP_CHILD } from '../config/animations'
import BreadcrumbsBar from '../components/BreadcrumbsBar'
import Footer from '../components/Footer'

const introText =
  'Santa Rosa de Calamuchita combina la imponente belleza natural de las sierras y el río Santa Rosa con un rico legado histórico, arquitectura única y una vibrante oferta cultural. Desde aventuras en la montaña hasta experiencias artísticas y gastronómicas, descubrí por qué nuestra ciudad es uno de los destinos más atractivos de la provincia de Córdoba.'

const categoryImageMap: Record<string, string> = {
  naturaleza: 'https://municipiosantarosa.com.ar/assets/images/naturaleza-h.jpg',
  cultura: 'https://municipiosantarosa.com.ar/assets/images/calicanto-4.jpg',
  paseos: 'https://municipiosantarosa.com.ar/assets/images/centro-1.jpg',
}

export default function Visitar() {
  return (
    <>
      <Box
        sx={{
          position: 'relative',
          pt: { xs: 22, sm: 26, md: 30 },
          pb: { xs: 2, md: 3 },
          mb: 0,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("https://municipiosantarosa.com.ar/assets/images/rio-01.jpeg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.62))',
            zIndex: 0,
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_STANDARD}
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
              Qué Visitar
              <Box component="span" sx={{ display: 'block', color: '#E29578' }}>
                en Santa Rosa
              </Box>
            </Typography>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_STANDARD, delay: 0.02 }}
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

      <section
        style={{
          padding: '0 0',
          background: 'var(--color-background)',
        }}
      >
        <BreadcrumbsBar items={[{ label: 'Inicio', href: '/' }, { label: 'Qué Visitar' }]} />
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, pt: { xs: 3, sm: 4, md: 6 } }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_STANDARD}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 6 }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 'var(--border-radius-md)',
                  background: 'var(--bg-accent-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'rotate(-10deg)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
              </Box>
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--color-text-primary)',
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
                }}
              >
                Destinos
              </Typography>
            </Box>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER_FAST}
          >
            {visitarCategories.map((category, index) => {
              const categoryImage = categoryImageMap[category.name]
              const itemCount = category.subcategories?.length || category.items?.length || 0
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={category.name}
                  variants={FADE_UP_CHILD}
                  transition={SPRING_STANDARD}
                >
                  <Box
                    sx={{
                      mb: { xs: 4, md: 6 },
                      position: 'relative',
                      borderRadius: 'var(--border-radius-lg)',
                      boxShadow: 'var(--shadow-md)',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        background:
                          'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.12) 0%, transparent 70%)',
                      },
                    }}
                  >
                     <Box
                       sx={{
                         display: 'grid',
                         gridTemplateColumns: {
                           xs: '1fr',
                           md: isEven ? '3fr 2fr' : '2fr 3fr',
                         },
                         borderRadius: 'var(--border-radius-lg)',
                         minHeight: { xs: 260, md: 320 },
                         border: '1px solid var(--color-border)',
                         backgroundColor: 'var(--color-surface)',
                       }}
                     >
                      <Box
                        sx={{
                          position: 'relative',
                          minWidth: 0,
                          minHeight: { xs: 220, md: 320 },
                          overflow: 'hidden',
                          ...(!isEven
                            ? { order: { xs: 1, md: 2 } }
                            : {}),
                        }}
                      >
                        <Box
                          component="img"
                          src={categoryImage}
                          alt={category.label}
                          loading="lazy"
                          sx={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          p: { xs: 3, md: 4 },
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          backgroundColor: 'var(--color-surface)',
                          ...(isEven ? { order: { xs: 1, md: 2 } } : {}),
                        }}
                      >
                        <Typography
                          variant="h5"
                          component="h3"
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            mb: 2,
                            color: 'var(--color-text-primary)',
                            fontSize: { xs: '1.4rem', md: '1.75rem' },
                          }}
                        >
                          {category.label}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'var(--color-text-secondary)',
                            lineHeight: 1.7,
                            mb: 3,
                            maxWidth: { md: 420 },
                          }}
                        >
                          {category.description}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', alignItems: 'center' }}>
                          <Chip
                            label={`${itemCount} ${itemCount === 1 ? 'lugar' : 'lugares'}`}
                            size="small"
                            sx={{
                              backgroundColor: 'rgba(58, 171, 181, 0.1)',
                              color: 'var(--color-primary-dark)',
                              fontWeight: 600,
                              fontSize: '0.75rem',
                              border: '1px solid rgba(58, 171, 181, 0.3)',
                            }}
                          />
                          <Link
                            component={RouterLink}
                            to={`/visitar/${category.name}`}
                            underline="none"
                            sx={{
                              color: 'var(--color-secondary)',
                              fontWeight: 600,
                              fontSize: '0.85rem',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                            }}
                          >
                            Ver destinos →
                          </Link>
                        </Box>
                      </Box>
                    </Box>
                    </Box>
                  </motion.div>
                )
            })}
          </motion.div>
        </Container>
      </section>

      <Footer />
    </>
  )
}
